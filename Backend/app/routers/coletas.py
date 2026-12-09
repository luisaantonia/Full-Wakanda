from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import Coleta
from ..textos import normalizar

router = APIRouter(prefix="/api/coletas", tags=["Coleta"])


def _serializar_coleta(c: Coleta) -> dict:
    return {
        "id": c.id,
        "bairro": c.bairro,
        "tipo": c.tipo,
        "dias": c.dias,
        "turno": c.turno,
        "horario": c.horario,
        "frequencia": c.frequencia,
        "observacao": c.observacao,
    }


@router.get("")
def consultar_coleta(
    bairro: str = "",
    tipo: str = "",
    db: Session = Depends(get_db),
):
    bairro_n = normalizar(bairro)
    tipo_n = normalizar(tipo)

    if not bairro_n:
        raise HTTPException(status_code=400, detail="Informe o bairro.")

    coletas = db.query(Coleta).all()

    return [
        _serializar_coleta(c)
        for c in coletas
        if c.bairro
        and normalizar(c.bairro) == bairro_n
        and (not tipo_n or (c.tipo and normalizar(c.tipo) == tipo_n))
    ]