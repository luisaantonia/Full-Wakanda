import json
import os
from threading import Lock

from .config import PASTA_DADOS

# Essa coisa evita duas gravações ao msm tempo
trava_arquivos = Lock()

def ler_json(nome: str):
    try:
        with open(PASTA_DADOS / nome, encoding="utf-8") as arquivo:
            return json.load(arquivo)
    except FileNotFoundError:
        return []

def salvar_json(nome: str, dados) -> None:
    PASTA_DADOS.mkdir(parents=True, exist_ok=True)
    destino = PASTA_DADOS / nome
    temporario = destino.with_name(destino.name + ".tmp")
    with open(temporario, "w", encoding="utf-8") as arquivo:
        json.dump(dados, arquivo, ensure_ascii=False, indent=2)
    os.replace(temporario, destino)