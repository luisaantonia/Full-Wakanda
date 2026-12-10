import json
import logging
import urllib.request
from fastapi import APIRouter, BackgroundTasks, Depends, Header, HTTPException, status
from pydantic import BaseModel, EmailStr
from sqlalchemy.orm import Session

from app.config import N8N_API_KEY, N8N_WEBHOOK_URL
from app.database import get_db
from app.models import NewsletterInscrito

log = logging.getLogger("recycl")

router = APIRouter(prefix="/api/newsletter", tags=["Newsletter"])


class NewsletterCreate(BaseModel):
    nome: str
    email: EmailStr
    consentimento: bool = True


class NewsletterCancelar(BaseModel):
    email: EmailStr


def verificar_chave_n8n(x_api_key: str = Header(default="")):
    chave_esperada = (N8N_API_KEY or "").strip()
    chave_recebida = (x_api_key or "").strip()
    if not chave_esperada or chave_recebida != chave_esperada:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Chave de API inválida ou ausente.",
        )


def notificar_n8n(inscrito_id: int, nome: str, email: str):
    url = (N8N_WEBHOOK_URL or "").strip()
    if not url:
        print("AVISO N8N: N8N_WEBHOOK_URL esta vazia no ambiente!", flush=True)
        return
    try:
        payload = json.dumps({
            "id": inscrito_id,
            "nome": nome,
            "email": email,
            "ativo": True,
        }).encode("utf-8")
        headers = {
            "Content-Type": "application/json",
            "User-Agent": "RECYCL-AI-Backend/1.0",
        }
        if N8N_API_KEY:
            headers["x-api-key"] = N8N_API_KEY.strip()
        print(f"ENVIANDO N8N: POST para {url} | payload={payload.decode('utf-8')}", flush=True)
        req = urllib.request.Request(url, data=payload, headers=headers, method="POST")
        with urllib.request.urlopen(req, timeout=15) as resp:
            corpo = resp.read().decode("utf-8", errors="ignore")
            print(f"SUCESSO N8N: status={resp.status} | resposta={corpo}", flush=True)
    except Exception as erro:
        print(f"ERRO N8N: falha ao chamar {url} -> {erro}", flush=True)


@router.post("", status_code=status.HTTP_201_CREATED)
def inscrever_newsletter(
    dados: NewsletterCreate,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    if not dados.consentimento:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="É necessário aceitar o recebimento da newsletter.",
        )

    email_normalizado = dados.email.strip().lower()
    nome_limpo = dados.nome.strip()

    existente = (
        db.query(NewsletterInscrito)
        .filter(NewsletterInscrito.email == email_normalizado)
        .first()
    )

    if existente:
        if not existente.ativo:
            existente.ativo = True
            existente.nome = nome_limpo
            existente.consentimento = True
            db.commit()
            db.refresh(existente)
            background_tasks.add_task(notificar_n8n, existente.id, existente.nome, existente.email)
            return {
                "mensagem": "Inscrição reativada com sucesso!",
                "inscrito": {
                    "id": existente.id,
                    "nome": existente.nome,
                    "email": existente.email,
                    "ativo": existente.ativo,
                },
            }

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Este e-mail já está cadastrado na newsletter.",
        )

    novo = NewsletterInscrito(
        nome=nome_limpo,
        email=email_normalizado,
        consentimento=True,
        ativo=True,
    )
    db.add(novo)
    db.commit()
    db.refresh(novo)

    background_tasks.add_task(notificar_n8n, novo.id, novo.nome, novo.email)

    return {
        "mensagem": "Inscrição realizada com sucesso!",
        "inscrito": {
            "id": novo.id,
            "nome": novo.nome,
            "email": novo.email,
            "ativo": novo.ativo,
        },
    }


@router.get("/inscritos", dependencies=[Depends(verificar_chave_n8n)])
def listar_inscritos_ativos(db: Session = Depends(get_db)):
    inscritos = (
        db.query(NewsletterInscrito)
        .filter(NewsletterInscrito.ativo.is_(True))
        .order_by(NewsletterInscrito.id.asc())
        .all()
    )

    lista = [
        {
            "id": item.id,
            "nome": item.nome,
            "email": item.email,
            "ativo": item.ativo,
            "criado_em": item.criado_em.isoformat() if getattr(item, "criado_em", None) else None,
        }
        for item in inscritos
    ]

    return {
        "total": len(lista),
        "inscritos": lista,
    }


@router.post("/cancelar")
def cancelar_inscricao(dados: NewsletterCancelar, db: Session = Depends(get_db)):
    email_normalizado = dados.email.strip().lower()
    inscrito = (
        db.query(NewsletterInscrito)
        .filter(NewsletterInscrito.email == email_normalizado)
        .first()
    )

    if not inscrito:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="E-mail não encontrado na lista de inscritos.",
        )

    inscrito.ativo = False
    db.commit()

    return {
        "mensagem": "Inscrição cancelada com sucesso.",
        "email": inscrito.email,
        "ativo": inscrito.ativo,
    }