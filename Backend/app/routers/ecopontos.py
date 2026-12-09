from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import Ecoponto
from ..textos import normalizar

router = APIRouter(prefix="/api/ecopontos", tags=["Ecopontos"])


def _serializar_ecoponto(e: Ecoponto) -> dict:
    return {
        "id": e.id,
        "nome": e.nome,
        "tipo": e.tipo,
        "endereco": e.endereco,
        "bairro": e.bairro,
        "horario": e.horario,
        "observacao": e.observacao,
        "residuosAceitos": e.residuos_aceitos or [],
        "latitude": float(e.latitude) if e.latitude is not None else None,
        "longitude": float(e.longitude) if e.longitude is not None else None,
    }


@router.get("")
def listar_ecopontos(
    bairro: str = "",
    residuo: str = "",
    db: Session = Depends(get_db),
):
    bairro_n = normalizar(bairro)
    residuo_n = normalizar(residuo)

    ecopontos = db.query(Ecoponto).all()

    return [
        _serializar_ecoponto(e)
        for e in ecopontos
        if (not bairro_n or (e.bairro and normalizar(e.bairro) == bairro_n))
        and (
            not residuo_n
            or any(
                normalizar(str(r)) == residuo_n
                for r in (e.residuos_aceitos or [])
            )
        )
    ]