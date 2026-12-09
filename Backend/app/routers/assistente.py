import logging
from fastapi import APIRouter, Depends, HTTPException
from google.genai import errors
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..database import get_db
from ..ia import IASemChave, perguntar_ao_recy
from ..ratelimit import limitar

log = logging.getLogger("recycl")

router = APIRouter(prefix="/api/assistente", tags=["Assistente"])
limite = limitar(15, 60, "Muitas perguntas em pouco tempo. Aguarde um minuto. 🌱")


class ItemHistorico(BaseModel):
    papel: str
    texto: str


class Pergunta(BaseModel):
    mensagem: str
    historico: list[ItemHistorico] = []


@router.post("", dependencies=[Depends(limite)])
def perguntar(corpo: Pergunta, db: Session = Depends(get_db)):
    mensagem = corpo.mensagem.strip()

    if not mensagem:
        raise HTTPException(status_code=400, detail="Envie uma mensagem.")
    if len(mensagem) > 500:
        raise HTTPException(status_code=400, detail="A mensagem pode ter no máximo 500 caracteres.")

    try:
        resposta = perguntar_ao_recy(
            mensagem,
            [h.model_dump() for h in corpo.historico],
            db=db,
        )
    except IASemChave:
        raise HTTPException(status_code=503, detail="O assistente está indisponível no momento.")
    except errors.APIError as erro:
        log.error("Erro na API da IA: %s", erro)
        raise HTTPException(
            status_code=502,
            detail="O Recy está com dificuldade agora. Tente de novo em instantes.",
        )
    except Exception as erro:
        log.error("Erro inesperado ao consultar o Recy ou o banco: %s", erro)
        raise HTTPException(
            status_code=500,
            detail="Não foi possível processar sua pergunta agora. Tente novamente.",
        )

    return {"resposta": resposta}