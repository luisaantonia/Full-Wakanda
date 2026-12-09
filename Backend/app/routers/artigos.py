from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import Artigo

router = APIRouter(prefix="/api/artigos", tags=["Artigos"])


def _serializar_artigo(a: Artigo, incluir_conteudo: bool = False) -> dict:
    dados = {
        "id": a.id,
        "slug": a.slug,
        "titulo": a.titulo,
        "tema": a.tema,
        "imagem": a.imagem,
        "descricao": a.descricao,
        "tempoLeitura": a.tempo_leitura,
        "publicadoEm": a.publicado_em.isoformat() if a.publicado_em else "",
    }
    if incluir_conteudo:
        dados["conteudo"] = a.conteudo or []
    return dados


@router.get("")
def listar_artigos(db: Session = Depends(get_db)):
    artigos = (
        db.query(Artigo)
        .order_by(Artigo.publicado_em.desc(), Artigo.id.desc())
        .all()
    )
    return [_serializar_artigo(a, incluir_conteudo=False) for a in artigos]


@router.get("/{slug}")
def ler_artigo(slug: str, db: Session = Depends(get_db)):
    slug_limpo = slug.strip()
    artigo = db.query(Artigo).filter(Artigo.slug == slug_limpo).first()
    if not artigo:
        raise HTTPException(status_code=404, detail="Artigo não encontrado.")
    return _serializar_artigo(artigo, incluir_conteudo=True)