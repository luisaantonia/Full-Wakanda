from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    Integer,
    JSON,
    Numeric,
    String,
    Text,
    func,
)
from app.database import Base


class Ecoponto(Base):
    __tablename__ = "ecopontos"

    id = Column(String(120), primary_key=True, index=True)
    nome = Column(String(200), nullable=False)
    tipo = Column(String(80), nullable=False)
    endereco = Column(String(255), nullable=False)
    bairro = Column(String(120), nullable=False, index=True)
    horario = Column(String(255), nullable=True)
    observacao = Column(Text, nullable=True)
    residuos_aceitos = Column(JSON, nullable=False)
    latitude = Column(Numeric(10, 7), nullable=True)
    longitude = Column(Numeric(10, 7), nullable=True)
    criado_em = Column(DateTime(timezone=True), server_default=func.now())


class Coleta(Base):
    __tablename__ = "coletas"

    id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    bairro = Column(String(120), nullable=False, index=True)
    tipo = Column(String(100), nullable=False, index=True)
    dias = Column(String(150), nullable=False)
    turno = Column(String(100), nullable=True)
    horario = Column(String(100), nullable=True)
    frequencia = Column(String(100), nullable=True)
    observacao = Column(Text, nullable=True)
    criado_em = Column(DateTime(timezone=True), server_default=func.now())


class Artigo(Base):
    __tablename__ = "artigos"

    id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    slug = Column(String(160), unique=True, nullable=False)
    titulo = Column(String(255), nullable=False)
    tema = Column(String(100), nullable=False)
    imagem = Column(String(255), nullable=True)
    descricao = Column(Text, nullable=True)
    tempo_leitura = Column(String(50), nullable=True)
    conteudo = Column(JSON, nullable=False)
    publicado_em = Column(DateTime(timezone=True), server_default=func.now())


class NewsletterInscrito(Base):
    __tablename__ = "newsletter_inscritos"

    id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    nome = Column(String(100), nullable=False)
    email = Column(String(180), unique=True, nullable=False, index=True)
    consentimento = Column(Boolean, nullable=False, default=True)
    ativo = Column(Boolean, nullable=False, default=True)
    criado_em = Column(DateTime(timezone=True), server_default=func.now())