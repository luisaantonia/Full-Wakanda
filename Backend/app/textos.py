import unicodedata

def normalizar(valor) -> str:
    """Tira acentos e deixa minúsculo: 'Eletrônicos' vira 'eletronicos'."""
    texto = unicodedata.normalize("NFD", str(valor or ""))
    texto = "".join(c for c in texto if unicodedata.category(c) != "Mn")
    return texto.lower().strip()