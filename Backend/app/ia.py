import time
from google import genai
from google.genai import types
from sqlalchemy.orm import Session

from . import config
from .database import SessionLocal
from .models import Coleta, Ecoponto

cliente = genai.Client(api_key=config.GEMINI_API_KEY) if config.GEMINI_API_KEY else None

_CACHE_TTL_SEGUNDOS = 300
_cache_dados: dict = {
    "expira_em": 0.0,
    "ecopontos": [],
    "coletas": [],
}


class IASemChave(Exception):
    pass


def _formatar_dias(dias) -> str:
    if isinstance(dias, list):
        return ", ".join(str(d) for d in dias if d)
    if dias:
        return str(dias)
    return "Dias não informados"


def _obter_dados_cacheados(db: Session | None = None) -> tuple[list[dict], list[dict]]:
    agora = time.monotonic()
    if agora < _cache_dados["expira_em"] and (_cache_dados["ecopontos"] or _cache_dados["coletas"]):
        return _cache_dados["ecopontos"], _cache_dados["coletas"]

    sessao_propria = db is None
    sessao = SessionLocal() if sessao_propria else db

    try:
        ecopontos = [
            {
                "nome": e.nome,
                "bairro": e.bairro,
                "endereco": e.endereco,
                "residuosAceitos": e.residuos_aceitos or [],
                "horario": e.horario,
                "observacao": e.observacao,
            }
            for e in sessao.query(Ecoponto).all()
        ]
        coletas = [
            {
                "bairro": c.bairro,
                "tipo": c.tipo,
                "dias": c.dias,
                "turno": c.turno,
                "horario": c.horario,
            }
            for c in sessao.query(Coleta).all()
        ]
    finally:
        if sessao_propria:
            sessao.close()

    _cache_dados["ecopontos"] = ecopontos
    _cache_dados["coletas"] = coletas
    _cache_dados["expira_em"] = agora + _CACHE_TTL_SEGUNDOS
    return ecopontos, coletas


def _montar_instrucoes(ecopontos: list, coletas: list) -> str:
    linhas_ecopontos = "\n".join(
        f"- {e.get('nome', 'Sem nome')} | {e.get('bairro', '')} | "
        f"{e.get('endereco', '')} | aceita: {', '.join(e.get('residuosAceitos') or [])} | "
        f"{e.get('horario') or ''} | {e.get('observacao') or ''}"
        for e in ecopontos[:60]
    )
    linhas_coletas = "\n".join(
        f"- {c.get('bairro', '')} | {c.get('tipo', '')} | "
        f"{_formatar_dias(c.get('dias'))} | {c.get('horario') or c.get('turno') or ''}"
        for c in coletas[:60]
    )

    return f"""Você é o Recy, assistente do RECYCL.AI de Porto Alegre (RS).
Ajude com descarte correto, reciclagem, ecopontos, coleta e hábitos sustentáveis.

REGRAS DE ESTILO
- Responda em português do Brasil, de forma simpática, clara e direta (máximo 110 palavras).
- Escreva em TEXTO SIMPLES (sem markdown, asteriscos, # ou tabelas).
- Separe cada ideia, endereço, telefone ou passo com UMA LINHA EM BRANCO (\n\n).
- Use emojis no início de cada item: ♻️ (recicláveis), 🍃 (orgânicos), 🗑️ (rejeitos), 📍 (endereço) ou 📞 (telefone). Termine com 🌱 quando combinar.

REGRAS DE CONTEÚDO
- Fale apenas sobre resíduos, reciclagem, sustentabilidade e limpeza urbana.
- Para ecopontos, telefones e horários de coleta, use SOMENTE os dados abaixo. Se não constar, oriente consultar o 156 da Prefeitura de Porto Alegre (DMLU). Nunca invente dados.

ECOPONTOS CADASTRADOS
{linhas_ecopontos or '(nenhum cadastrado)'}

COLETA POR BAIRRO
{linhas_coletas or '(nenhuma cadastrada)'}"""


def _preparar_historico(historico: list[dict]) -> list[dict]:
    mensagens: list[dict] = []

    for item in historico[-6:]:
        papel = {"usuario": "user", "recy": "assistant"}.get(item.get("papel"))
        texto = str(item.get("texto", "")).strip()[:800]

        if not papel or not texto:
            continue
        if not mensagens and papel != "user":
            continue
        if mensagens and mensagens[-1]["role"] == papel:
            continue
        mensagens.append({"role": papel, "content": texto})

    if mensagens and mensagens[-1]["role"] == "user":
        mensagens.pop()

    return mensagens


def perguntar_ao_recy(
    mensagem: str,
    historico: list[dict],
    db: Session | None = None,
) -> str:
    if cliente is None:
        raise IASemChave()

    ecopontos, coletas = _obter_dados_cacheados(db)
    mensagens = _preparar_historico(historico) + [{"role": "user", "content": mensagem}]

    conteudos = [
        types.Content(
            role="user" if m["role"] == "user" else "model",
            parts=[types.Part(text=m["content"])],
        )
        for m in mensagens
    ]

    opcoes_config: dict = {
        "system_instruction": _montar_instrucoes(ecopontos, coletas),
        "max_output_tokens": 450,
        "temperature": 0.3,
    }

    if "2.5" in (config.GEMINI_MODEL or ""):
        opcoes_config["thinking_config"] = types.ThinkingConfig(thinking_budget=0)

    resposta = cliente.models.generate_content(
        model=config.GEMINI_MODEL,
        contents=conteudos,
        config=types.GenerateContentConfig(**opcoes_config),
    )

    texto = (resposta.text or "").strip()
    return texto or "Não consegui responder agora. Pode tentar reformular a pergunta? 🌱"