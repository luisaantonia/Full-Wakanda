Entendi! Para o GitHub renderizar o `README.md` logo embaixo da lista de arquivos **quando alguém clicar na pasta do back-end** (assim como faz em `frontend/README.md`), basta colocar o arquivo **`README.md` dentro da pasta do back-end** (ex.: `Backend/README.md` ou `backend/README.md`, seguindo o padrão da pasta do front) — e sem as badges coloridas no topo.

Aqui está o código completo do `README.md` da pasta do back-end, já limpo, sem badges e no estilo da sua documentação:

```markdown
# RECYCL.AI — Back-end

> API, persistência em banco de dados e inteligência artificial para uma Porto Alegre mais consciente.

---

## Sobre o back-end

O back-end do **RECYCL.AI** é responsável por fornecer os dados da plataforma, gerenciar a persistência no banco de dados relacional e alimentar o assistente virtual **Recy** com informações atualizadas sobre descarte, ecopontos e coleta de resíduos em Porto Alegre.

Desenvolvido em colaboração com a equipe **Full Wakanda** como parte do desafio final da trilha de **IA & Dados** do programa **Geração Caldeira 2026**, o serviço substituiu o armazenamento local em arquivos JSON por uma arquitetura com **FastAPI**, **SQLAlchemy** e **MySQL**.

A API centraliza consultas de ecopontos, horários de coleta e artigos educativos, registra inscrições da newsletter e integra o modelo **Google Gemini** ao contexto do banco de dados.

---

## Objetivos técnicos

- Disponibilizar endpoints REST rápidos e estruturados para o front-end.
- Persistir e consultar dados de ecopontos, coletas, artigos e inscritos no MySQL.
- Padronizar filtros e buscas por bairro, tipo de resíduo e tipo de coleta.
- Alimentar o assistente Recy dinamicamente com os dados cadastrados no banco.
- Controlar limites de requisição (rate limit) e validação de dados de entrada.
- Preparar a integração de disparo automático da newsletter via webhook externo.

---

## Tecnologias utilizadas

### Framework e servidor

- Python
- FastAPI
- Pydantic
- Uvicorn

### Banco de dados e ORM

- MySQL (`recycl_ai`)
- SQLAlchemy
- PyMySQL
- cryptography

### Inteligência artificial e utilitários

- Google GenAI (`google-genai` / Gemini)
- python-dotenv
- httpx

### Ferramentas de desenvolvimento

- Visual Studio Code
- MySQL Workbench
- Git
- GitHub

---

## Módulos e responsabilidades

O back-end é organizado em módulos para separar conexão com banco, modelos ORM, lógica de IA e rotas da API.

### 01 — Banco de dados (`database.py` e `models.py`)

Camada de persistência responsável por conectar a aplicação ao banco MySQL `recycl_ai` e mapear as tabelas via SQLAlchemy.

Principais modelos:

- `Ecoponto` (`ecopontos`).
- `Coleta` (`coletas`).
- `Artigo` (`artigos`).
- `NewsletterInscrito` (`newsletter_inscritos`).

### 02 — Rotas da API (`routers/`)

Conjunto de endpoints que expõem os recursos do sistema para o front-end e aplicam validações.

Principais domínios:

- Ecopontos (`/api/ecopontos`).
- Coletas (`/api/coletas`).
- Artigos (`/api/artigos`).
- Assistente Recy (`/api/assistente`).
- Newsletter (`/api/newsletter`).

### 03 — Assistente virtual Recy (`ia.py`)

Módulo responsável por consultar ecopontos e coletas no banco de dados, montar as instruções do sistema e enviar o histórico da conversa para o Google Gemini.

Principais características:

- Consulta dinâmica ao MySQL a cada pergunta.
- Regras de formatação em texto simples para exibição no chat.
- Limitação de contexto e prevenção de respostas fora do tema ambiental.
- Tratamento de ausência de chave ou falhas na API de IA.

### 04 — Limite de requisições e configuração (`ratelimit.py` e `config.py`)

Camada de suporte para leitura de variáveis de ambiente e controle de fluxo nas rotas.

Principais responsabilidades:

- Carregamento de variáveis a partir do `.env`.
- Controle de taxa de requisições para proteger o endpoint do assistente.
- Padronização e normalização de textos para filtros.

---

## Banco de dados (`recycl_ai`)

A base relacional centraliza os dados operacionais e educativos da plataforma.

### Tabelas principais

| Tabela | Descrição |
|---|---|
| `ecopontos` | Pontos de coleta com endereço, bairro, horários, observações, resíduos aceitos (JSON) e coordenadas |
| `coletas` | Dias, turnos, horários, frequência e tipos de coleta por bairro |
| `artigos` | Conteúdos educativos com `slug`, título, tema, tempo de leitura e corpo estruturado (JSON) |
| `newsletter_inscritos` | Cadastro de inscritos com nome, e-mail único, consentimento, status ativo e data de criação |

---

## Estrutura do projeto

```text
Backend/
├── app/
│   ├── routers/
│   │   ├── artigos.py
│   │   ├── assistente.py
│   │   ├── coletas.py
│   │   ├── ecopontos.py
│   │   └── newsletter.py
│   ├── config.py
│   ├── database.py
│   ├── ia.py
│   ├── main.py
│   ├── models.py
│   ├── ratelimit.py
│   └── textos.py
│
├── .env
├── .env.example
├── README.md
└── requirements.txt

```

---

## Como executar o projeto

### Pré-requisitos

Antes de executar o back-end, certifique-se de possuir:

* Python 3.10 ou superior.
* Ambiente virtual (`venv` / `.venv`) e `pip`.
* Servidor MySQL ativo com o banco `recycl_ai` configurado.

### 1. Acessar a pasta do back-end

Abra o terminal na pasta do back-end:

```bash
cd Backend

```

### 2. Ativar o ambiente virtual e instalar dependências

```bash
pip install -r requirements.txt

```

### 3. Configurar as variáveis de ambiente

Crie o arquivo `.env` a partir do `.env.example` e preencha as credenciais do MySQL e a chave da API do Gemini (`GEMINI_API_KEY`).

### 4. Executar o servidor

```bash
uvicorn app.main:app --reload

```

### 5. Acessar a API e a documentação interativa

A aplicação roda localmente em:

```text
[http://127.0.0.1:8000](http://127.0.0.1:8000)

```

A documentação interativa do FastAPI fica disponível em:

```text
[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

```

---

## Endpoints principais

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/api/ecopontos` | Lista ecopontos com filtros opcionais por `bairro` e `residuo` |
| `GET` | `/api/coletas` | Consulta coletas por `bairro` (obrigatório) e `tipo` (opcional) |
| `GET` | `/api/artigos` | Lista artigos publicados sem o conteúdo completo |
| `GET` | `/api/artigos/{slug}` | Retorna os detalhes e o conteúdo completo de um artigo |
| `POST` | `/api/assistente` | Envia mensagem e histórico para o Recy responder via Gemini |
| `POST` | `/api/newsletter` | Cadastra novos inscritos na tabela `newsletter_inscritos` |

---

## Status do desenvolvimento

### Etapas concluídas

* [x] Estruturação da API com FastAPI e Uvicorn.
* [x] Configuração de CORS e comunicação com o front-end.
* [x] Modelagem das tabelas no MySQL com SQLAlchemy.
* [x] Migração dos endpoints de ecopontos, coletas e artigos para o MySQL.
* [x] Persistência de inscrições da newsletter na tabela `newsletter_inscritos`.
* [x] Integração do assistente Recy com Google Gemini e dados do banco.
* [x] Implementação de rate limit no endpoint do assistente.

### Próximas etapas

* [ ] Limpeza de registros de teste na tabela `newsletter_inscritos`.
* [ ] Conexão do disparo de newsletter com o webhook do n8n.
* [ ] Revisão de variáveis de ambiente para produção.
* [ ] Testes completos de carga e validação de respostas.
* [ ] Deploy da API.

---

## Observações para a equipe de desenvolvimento

O back-end já opera conectado ao MySQL via SQLAlchemy, substituindo a leitura anterior por arquivos JSON.

O arquivo `.env` não deve ser versionado no Git por conter credenciais de banco de dados e chaves de API.

A automação externa de disparo de e-mails da newsletter será conectada assim que o webhook estiver configurado.

---

## Equipe e desenvolvimento

| Informação | Descrição |
| --- | --- |
| Projeto | RECYCL.AI |
| Equipe | Full Wakanda |
| Programa | Geração Caldeira 2026 |
| Trilha | IA & Dados |
| Etapa | Desafio Final |
| Área de atuação | Tecnologia, dados, inteligência artificial e sustentabilidade |

### Desenvolvimento back-end

**Luísa Antônia Soares Marques**

Contribuições para o projeto:

* Estruturação da API em FastAPI.
* Modelagem e migração do banco de dados para MySQL com SQLAlchemy.
* Adaptação dos endpoints de ecopontos, coletas e artigos para o banco relacional.
* Persistência de cadastros da newsletter no MySQL.
* Integração do assistente virtual Recy ao banco de dados e ao Google Gemini.
* Documentação técnica do back-end.

O RECYCL.AI é um projeto desenvolvido em colaboração com a equipe Full Wakanda, unindo conhecimentos em tecnologia, análise de dados, inteligência artificial e sustentabilidade para a construção de soluções de impacto socioambiental.

---

## Propósito

Acreditamos que a tecnologia pode transformar a maneira como as pessoas se relacionam com o meio ambiente.

Por meio da informação, da educação ambiental, dos dados e da inteligência artificial, o RECYCL.AI busca incentivar atitudes conscientes e contribuir para um futuro mais sustentável.

---

### Pequenas atitudes, grandes transformações.

**RECYCL.AI**

**Full Wakanda | Geração Caldeira 2026**

**Desafio Final — IA & Dados**

Desenvolvido em colaboração, com propósito e inovação.

### Onde salvar para aparecer igual ao front-end

* Salve esse arquivo como **`README.md` dentro da pasta do back-end** no repositório (ex.: `backend/README.md` ou `Backend/README.md`).
