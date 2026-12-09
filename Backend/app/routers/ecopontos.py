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


@router.get("/bairros")
def listar_bairros_ecopontos(db: Session = Depends(get_db)):
    bairros = (
        db.query(Ecoponto.bairro)
        .filter(Ecoponto.bairro.isnot(None))
        .distinct()
        .all()
    )
    return sorted({b[0].strip() for b in bairros if b[0] and b[0].strip()})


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
                residuo_n in normalizar(str(r)) or normalizar(str(r)) in residuo_n
                for r in (e.residuos_aceitos or [])
            )
        )
    ]