import json
from pathlib import Path
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent / ".env")

from app.database import SessionLocal, engine, Base
from app.models import Ecoponto, Coleta, Artigo

DATA_DIR = Path(__file__).resolve().parent / "app" / "data"


def carregar_json(nome_arquivo: str):
    caminho = DATA_DIR / nome_arquivo
    if not caminho.exists():
        print(f"[AVISO] {caminho} não encontrado, pulando...")
        return []
    with caminho.open("r", encoding="utf-8") as f:
        return json.load(f)


def migrar_ecopontos(db) -> None:
    dados = carregar_json("ecopontos.json")
    itens = dados if isinstance(dados, list) else dados.get("ecopontos", [])
    inseridos = 0
    ids_vistos = set()

    try:
        for item in itens:
            ponto_id = str(item.get("id") or item.get("nome", "")).strip()
            if not ponto_id or ponto_id in ids_vistos or db.get(Ecoponto, ponto_id):
                continue

            ids_vistos.add(ponto_id)
            residuos = item.get("residuosAceitos") or item.get("residuos_aceitos") or []
            db.add(
                Ecoponto(
                    id=ponto_id,
                    nome=item.get("nome", "Ecoponto"),
                    tipo=item.get("tipo", "Ecoponto"),
                    endereco=item.get("endereco", ""),
                    bairro=item.get("bairro", ""),
                    horario=item.get("horario"),
                    observacao=item.get("observacao"),
                    residuos_aceitos=residuos,
                    latitude=item.get("latitude"),
                    longitude=item.get("longitude"),
                )
            )
            inseridos += 1

        db.commit()
        print(f"Ecopontos migrados: {inseridos} novos (total no JSON: {len(itens)})")
    except Exception as e:
        db.rollback()
        print(f"[ERRO] Falha ao migrar ecopontos: {e}")


def migrar_coletas(db) -> None:
    dados = carregar_json("coletas.json")
    if isinstance(dados, dict):
        itens = dados.get("coletas") or dados.get("bairros") or []
    elif isinstance(dados, list):
        itens = dados
    else:
        itens = []

    if db.query(Coleta).count() > 0:
        print("Coletas já possuem registros no banco, pulando para evitar duplicidade.")
        return

    inseridos = 0
    try:
        for item in itens:
            dias_raw = item.get("dias", "")
            dias_str = ", ".join(dias_raw) if isinstance(dias_raw, list) else str(dias_raw)

            db.add(
                Coleta(
                    bairro=item.get("bairro", ""),
                    tipo=item.get("tipo", ""),
                    dias=dias_str,
                    turno=item.get("turno"),
                    horario=item.get("horario"),
                    frequencia=item.get("frequencia"),
                    observacao=item.get("observacao"),
                )
            )
            inseridos += 1

        db.commit()
        print(f"Coletas migradas: {inseridos} (total no JSON: {len(itens)})")
    except Exception as e:
        db.rollback()
        print(f"[ERRO] Falha ao migrar coletas: {e}")


def migrar_artigos(db) -> None:
    dados = carregar_json("artigos.json")
    itens = dados if isinstance(dados, list) else dados.get("artigos", [])
    inseridos = 0

    try:
        for idx, item in enumerate(itens, start=1):
            titulo = item.get("titulo", f"Artigo {idx}")
            slug = str(item.get("slug") or titulo.lower().replace(" ", "-")[:150]).strip()
            if db.query(Artigo).filter(Artigo.slug == slug).first():
                continue

            conteudo = item.get("conteudo") or item.get("paragrafos") or []
            db.add(
                Artigo(
                    slug=slug,
                    titulo=titulo,
                    tema=item.get("tema", "Educação Ambiental"),
                    imagem=item.get("imagem"),
                    descricao=item.get("descricao"),
                    tempo_leitura=item.get("tempo_leitura") or item.get("tempoLeitura"),
                    conteudo=conteudo,
                )
            )
            inseridos += 1

        db.commit()
        print(f"Artigos migrados: {inseridos} novos (total no JSON: {len(itens)})")
    except Exception as e:
        db.rollback()
        print(f"[ERRO] Falha ao migrar artigos: {e}")


def main() -> None:
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        migrar_ecopontos(db)
        migrar_coletas(db)
        migrar_artigos(db)
    finally:
        db.close()


if __name__ == "__main__":
    main()