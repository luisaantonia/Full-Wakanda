# RECYCL.AI — Back-end

> API, persistência em banco de dados em nuvem e inteligência artificial para uma Porto Alegre mais consciente.

---

## Sobre o back-end

O back-end do **RECYCL.AI** é responsável por fornecer os dados da plataforma, gerenciar a persistência no banco de dados relacional em nuvem e alimentar o assistente virtual **Recy** com informações atualizadas sobre descarte, ecopontos e coleta de resíduos em Porto Alegre.

Desenvolvido em colaboração com a equipe **Full Wakanda** como parte do desafio final da trilha de **IA & Dados** do programa **Geração Caldeira 2026**, o serviço utiliza **FastAPI**, **SQLAlchemy** e **PostgreSQL (Supabase)** hospedado em produção no **Render**.

A API centraliza consultas de ecopontos, horários de coleta e leituras rápidas educativas, registra inscrições da newsletter com disparo automático via **n8n** e integra o modelo **Google Gemini** ao contexto em tempo real do banco de dados.

---

## Objetivos técnicos

- Disponibilizar endpoints REST rápidos e estruturados para o front-end.
- Persistir e consultar dados de ecopontos, coletas, leituras rápidas e inscritos no PostgreSQL (Supabase).
- Padronizar filtros e buscas por bairro, tipo de resíduo e tipo de coleta.
- Alimentar o assistente Recy dinamicamente com os dados cadastrados no banco.
- Controlar limites de requisição (rate limit) e validação de dados de entrada.
- Disparar automaticamente o webhook do n8n para envio de e-mails da newsletter.

---

## Tecnologias utilizadas

### Framework e servidor

- Python
- FastAPI
- Pydantic
- Uvicorn

### Banco de dados e ORM

- PostgreSQL (Supabase)
- SQLAlchemy
- Psycopg (`psycopg[binary]`)

### Inteligência artificial, automação e utilitários

- Google GenAI (`google-genai` / Gemini)
- n8n (Webhook para disparo de e-mails da newsletter)
- python-dotenv

### Infraestrutura e ferramentas de desenvolvimento

- Render (Deploy em produção)
- Supabase (Banco de dados PostgreSQL gerenciado)
- Visual Studio Code
- Git e GitHub

---

## Módulos e responsabilidades

O back-end é organizado em módulos para separar conexão com banco, modelos ORM, lógica de IA e rotas da API.

### 01 — Banco de dados (`database.py` e `models.py`)

Camada de persistência responsável por conectar a aplicação ao banco PostgreSQL no Supabase via `DATABASE_URL` e mapear as tabelas com SQLAlchemy.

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
- Leituras rápidas / Artigos (`/api/artigos`).
- Assistente Recy (`/api/assistente`).
- Newsletter (`/api/newsletter`).

### 03 — Assistente virtual Recy (`ia.py`)

Módulo responsável por consultar ecopontos e coletas no Supabase, montar as instruções do sistema e enviar o histórico da conversa para o Google Gemini.

Principais características:

- Consulta dinâmica ao PostgreSQL (Supabase) a cada pergunta.
- Regras de formatação em texto simples e espaçado para exibição no chat.
- Limitação de contexto e prevenção de respostas fora do tema ambiental.
- Tratamento de ausência de chave ou falhas na API de IA.

### 04 — Limite de requisições e configuração (`ratelimit.py` e `config.py`)

Camada de suporte para leitura de variáveis de ambiente e controle de fluxo nas rotas.

Principais responsabilidades:

- Carregamento de variáveis a partir do `.env` (local) e das variáveis de ambiente do Render (produção).
- Controle de taxa de requisições para proteger o endpoint do assistente.
- Padronização e normalização de textos para filtros.

---

## Banco de dados (PostgreSQL — Supabase)

A base relacional em nuvem centraliza os dados operacionais e educativos da plataforma.

### Tabelas principais

| Tabela | Descrição |
|---|---|
| `ecopontos` | Pontos de coleta (incluindo medicamentos, seringas, óleo de cozinha, eletrônicos e volumosos) com endereço, bairro, horários, observações/telefones, resíduos aceitos (`JSONB`) e coordenadas |
| `coletas` | Dias, turnos, horários, frequência e tipos de coleta por bairro |
| `artigos` | Leituras rápidas educativas com `slug`, título, categoria, tempo de leitura e conteúdo estruturado (`JSONB`) |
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

## Como executar o projeto localmente

### Pré-requisitos

Antes de executar o back-end, certifique-se de possuir:

- Python 3.10 ou superior.
- Ambiente virtual (`venv` / `.venv`) e `pip`.
- Projeto PostgreSQL configurado no **Supabase** com as tabelas criadas.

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

Crie o arquivo `.env` a partir do `.env.example` e preencha:

- `DATABASE_URL` (string de conexão PostgreSQL do Supabase).
- `GEMINI_API_KEY` (chave da API do Google Gemini).
- `N8N_WEBHOOK_URL` e `N8N_API_KEY` (credenciais de integração com o n8n).
- `FRONTEND_ORIGINS` (URLs permitidas pelo CORS).

### 4. Executar o servidor local

```bash
uvicorn app.main:app --reload
```

### 5. Acessar a API e a documentação interativa

- **API em produção (Render):** `https://onrender.com`
- **Documentação interativa (Swagger):** `https://onrender.com`
- **API local:** `http://127.0.0.1:8000`

---

## Endpoints principais

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/ecopontos` | Lista ecopontos com filtros opcionais por `bairro` e `residuo` |
| `GET` | `/api/coletas` | Consulta coletas por `bairro` (obrigatório) e `tipo` (opcional) |
| `GET` | `/api/artigos` | Lista leituras rápidas publicadas |
| `GET` | `/api/artigos/{slug}` | Retorna os detalhes e o conteúdo completo de uma leitura rápida |
| `POST` | `/api/assistente` | Envia mensagem e histórico para o Recy responder via Google Gemini |
| `POST` | `/api/newsletter` | Cadastra novos inscritos no Supabase e dispara o webhook do n8n |
| `GET` | `/api/newsletter/inscritos` | Lista inscritos ativos (protegida por `x-api-key` para o n8n) |
| `POST` | `/api/newsletter/cancelar` | Cancela a inscrição de um e-mail na newsletter |

---

## Status do desenvolvimento

### Etapas concluídas

- [x] Estruturação da API com FastAPI e Uvicorn.
- [x] Configuração de CORS e comunicação com o front-end hospedado no Render.
- [x] Modelagem e migração das tabelas para PostgreSQL (Supabase) com SQLAlchemy.
- [x] Integração dos endpoints de ecopontos, coletas e leituras rápidas com o Supabase.
- [x] Persistência de inscrições da newsletter e disparo automático para o webhook do n8n.
- [x] Integração do assistente Recy com Google Gemini e dados atualizados do banco.
- [x] Implementação de rate limit no endpoint do assistente.
- [x] Deploy em produção no Render.

---

## Observações para a equipe de desenvolvimento

O back-end opera conectado ao **PostgreSQL no Supabase** via SQLAlchemy e está publicado em produção no **Render**.

O arquivo `.env` não deve ser versionado no Git por conter credenciais de banco de dados, chaves da API do Gemini e tokens do n8n.

---

## Equipe e desenvolvimento

| Informação | Descrição |
|---|---|
| Projeto | RECYCL.AI |
| Equipe | Full Wakanda |
| Programa | Geração Caldeira 2026 |
| Trilha | IA & Dados |
| Etapa | Desafio Final |
| Área de atuação | Tecnologia, dados, inteligência artificial e sustentabilidade |

### Desenvolvimento back-end

**Luísa Antônia Soares Marques**

Contribuições para o projeto:

- Estruturação da API em FastAPI.
- Modelagem e migração do banco de dados para PostgreSQL (Supabase) com SQLAlchemy.
- Adaptação dos endpoints de ecopontos, coletas e leituras rápidas para o banco em nuvem.
- Persistência de cadastros da newsletter e integração com o webhook do n8n.
- Integração do assistente virtual Recy com Google Gemini e controle de rate limit.
- Deploy em produção no Render e documentação técnica do back-end.

O RECYCL.AI é um projeto desenvolvido em colaboração com a equipe Full Wakanda, unindo conhecimentos em tecnologia, análise de dados, inteligência artificial e sustentabilidade para a construção de soluções de impacto socioambiental.

---

## Propósito

Acreditamos que a tecnologia pode transformar a maneira como as pessoas se relacionam com o meio ambiente.

Por meio da informação, da educação ambiental, dos dados e da inteligência artificial, o RECYCL.AI busca incentivar atitudes conscientes e contribuir para um futuro mais sustentável.

---

<div align="center">

### Pequenas atitudes, grandes transformações.

**RECYCL.AI**

**Full Wakanda | Geração Caldeira 2026**

**Desafio Final — IA & Dados**

Desenvolvido em colaboração, com propósito e inovação.

</div>