# RECYCL.AI — Automações n8n

## 1. Contexto e objetivo

O RECYCL.AI é um projeto de sustentabilidade, educação ambiental e prevenção de riscos relacionados às enchentes em Porto Alegre, desenvolvido no Desafio Final da trilha IA & Dados do Geração Caldeira 2026. As automações buscam facilitar a comunicação com os inscritos na newsletter, distribuir informações ambientais e demonstrar o monitoramento de alertas meteorológicos.

O n8n atua como camada de integração entre o backend, os serviços meteorológicos, a inteligência artificial e o envio de e-mails. O chatbot do site possui integração própria com Gemini e não depende destes workflows.

## 2. Tecnologias

| Tecnologia | Finalidade |
| --- | --- |
| n8n | Orquestração, agendamento e validação dos fluxos |
| REST API / Render | Integração com o backend e consulta de inscritos |
| Google Gemini | Geração de conteúdo informativo |
| WeatherAPI | Consulta meteorológica de Porto Alegre |
| Gmail SMTP | Envio de e-mails em HTML |
| JSON | Intercâmbio de dados e exportação dos workflows |
| GitHub | Versionamento e documentação |

## 3. Estrutura

```text
n8n/
├── README.md
└── workflows/
    ├── 01-boas-vindas.json
    ├── 02-newsletter-semanal.json
    └── 03-alertas-urgentes.json
```

## 4. Automações

| Workflow | Gatilho | Situação na instância original |
| --- | --- | --- |
| [Boas-vindas](workflows/01-boas-vindas.json) | Webhook POST | Publicado; integração com o site testada |
| [Newsletter semanal](workflows/02-newsletter-semanal.json) | Segunda-feira, 08h | Publicado; envio manual testado |
| [Alertas urgentes](workflows/03-alertas-urgentes.json) | A cada três horas | Homologação; desativado |

Todos os horários utilizam `America/Sao_Paulo`. Os arquivos distribuídos são cópias desativadas para importação segura.

### 4.1. Boas-vindas

Recebe os dados da inscrição pelo webhook autenticado, extrai os campos `id`, `nome`, `email` e `ativo`, valida nome não vazio, formato básico de e-mail e inscrição ativa. Somente registros aprovados seguem para o envio de uma mensagem personalizada.

```mermaid
flowchart LR
    A[Webhook POST] --> B[Edit Fields]
    B --> C{Inscrição válida?}
    C -->|Sim| D[Enviar e-mail]
    C -->|Não| E[Encerrar]
```

O webhook responde imediatamente; a resposta HTTP não comprova a entrega do e-mail.

### 4.2. Newsletter semanal

O agente Gemini recebe instruções para consultar a WeatherAPI e produzir conteúdo em português, incluindo previsão dos próximos três dias, orientações preventivas e dicas de sustentabilidade e coleta seletiva. O backend fornece a lista de inscritos, que é separada em registros individuais e validada antes do envio personalizado. O conteúdo é gerado uma vez e reutilizado para os destinatários aprovados.

```mermaid
flowchart TD
    A[Schedule Trigger] --> B[Edit Fields]
    B --> C[AI Agent]
    G[Gemini] -.-> C
    W[WeatherAPI] -.-> C
    C --> D[Consultar inscritos]
    D --> E[Split Out]
    E --> F{Inscrição válida?}
    F -->|Sim| H[Enviar newsletter]
    F -->|Não| I[Encerrar]
```

O modelo explicitamente configurado no JSON da newsletter é `models/gemini-3.1-flash-lite`. A consulta meteorológica é uma ferramenta do agente, não uma etapa obrigatória independente; o prompt solicita seu uso, mas não garante a execução em todas as ocasiões. O nó Edit Fields contém um campo legado de previsão de cinco horas que não é utilizado pelo prompt atual.

### 4.3. Alertas urgentes — homologação

Consulta a previsão de dois dias com `alerts=yes`. Quando existem alertas na resposta, separa os registros, constrói um identificador a partir de título, evento, região, início e expiração e filtra identificadores já processados. O Gemini gera uma mensagem preventiva a partir dos dados recebidos. O Merge combina as mensagens com os inscritos válidos.

```mermaid
flowchart TD
    A[Schedule Trigger] --> B[Consultar WeatherAPI]
    B --> C{Existem alertas?}
    C -->|Não| Z[Encerrar]
    C -->|Sim| D[Separar alertas]
    D --> E[Identificar alerta]
    E --> F[Remove Duplicates]
    F --> G[Gerar mensagem preventiva]
    M[Gemini] -.-> G
    G --> H[Consultar inscritos]
    H --> I[Separar inscritos]
    I --> J{Inscrição válida?}
    J -->|Sim| K[Merge]
    G --> K
    J -->|Não| L[Encerrar ramo]
    K --> N[Enviar e-mail interno de teste]
```

O destinatário permanece fixo no e-mail institucional do projeto, com identificação de teste. A combinação pode produzir vários e-mails internos quando existem vários inscritos. O fluxo não constitui um sistema oficial de alerta e não deve ser ativado para distribuição pública sem validação adicional. O JSON não fixa explicitamente o modelo Gemini neste workflow; selecione um modelo disponível na credencial durante a importação.

## 5. Integração com o backend

### Recebimento de inscrições

- Método: `POST`
- Caminho do webhook: `/webhook/recycl-ai/newsletter`
- Autenticação: cabeçalho `x-api-key`
- Content-Type: `application/json`

Exemplo fictício de payload:

```json
{
  "id": 999,
  "nome": "Pessoa de Teste",
  "email": "teste@example.com",
  "ativo": true
}
```

### Consulta de inscritos

- Método: `GET`
- Endpoint: `https://full-wakanda.onrender.com/api/newsletter/inscritos`
- Autenticação: `x-api-key`

Exemplo fictício de resposta:

```json
{
  "total": 1,
  "inscritos": [
    {
      "id": 999,
      "nome": "Pessoa de Teste",
      "email": "teste@example.com",
      "ativo": true,
      "criado_em": "2026-12-09T10:00:00"
    }
  ]
}
```

O backend também disponibiliza `POST /api/newsletter/cancelar`, com o e-mail no corpo da requisição. O cancelamento automático não está integrado aos workflows; os e-mails informam um contato para solicitação manual.

## 6. Configuração e execução

### Pré-requisitos

- Instância n8n compatível com os nós exportados.
- Backend acessível e chave compartilhada configurada com a equipe responsável.
- Credenciais válidas do Gemini, WeatherAPI e Gmail SMTP.

### Credenciais

| Nome sugerido | Tipo no n8n | Configuração |
| --- | --- | --- |
| RECYCL.AI - Backend Auth | Header Auth | Nome `x-api-key`; valor igual ao segredo configurado no backend |
| RECYCL.AI - WeatherAPI | Query Auth | Nome `key`; valor da chave WeatherAPI |
| RECYCL.AI - Gemini | Google Gemini API | Chave de API do projeto |
| RECYCL.AI - SMTP Gmail | SMTP | `smtp.gmail.com`, porta 465, SSL/TLS, conta do projeto e senha de aplicativo |

As credenciais devem ser criadas no gerenciador do n8n. A senha de aplicativo Gmail requer verificação em duas etapas. Não incluir segredos no código, nos prints ou no GitHub.

### Importação

1. Importar cada JSON pelo menu de importação de arquivos do n8n.
2. Associar as credenciais aos respectivos nós e verificar a disponibilidade do modelo Gemini.
3. Conferir endpoints, remetente, destinatários, fuso horário e agendamentos.
4. Testar com dados fictícios e destinatário controlado pela equipe. Não usar inscritos reais em testes.
5. Remover os dados fixados após a validação.
6. Publicar boas-vindas e newsletter somente após autorização e validação do ambiente. Configurar a URL de produção do webhook no backend.
7. Manter alertas urgentes desativados até a conclusão da homologação.

## 7. Testes realizados

Resultados relatados durante o desenvolvimento; não representam uma nova execução automatizada dos arquivos exportados.

| Cenário | Resultado observado |
| --- | --- |
| Cadastro pelo site e envio de boas-vindas | E-mail recebido |
| Consulta autenticada ao backend | Retorno de inscritos obtido |
| Gemini e consulta WeatherAPI na newsletter | Geração de conteúdo testada |
| Newsletter com destinatário de teste | E-mail personalizado recebido |
| Inscritos válidos, inativos e com e-mail inválido | Filtragem validada com dados simulados |
| Ausência de alertas meteorológicos | Ramo de envio não acionado |
| Alerta meteorológico simulado | Processamento e geração de mensagem testados |
| Mesmo identificador em execuções sucessivas | Segunda ocorrência bloqueada no teste |
| Dois alertas simulados e um inscrito de teste | Dois e-mails internos recebidos |

A execução semanal automática e a cobertura de alertas reais não foram confirmadas. Os testes foram realizados por etapas e não equivalem a uma validação integral em produção.

## 8. Segurança e privacidade

- Autenticação do webhook e da consulta de inscritos por credenciais Header Auth.
- Chaves de API e senha SMTP armazenadas separadamente dos workflows.
- Validação dos destinatários antes do envio e escape HTML do nome do inscrito.
- Exportações sem dados fixados de teste e sem valores secretos.
- Armazenamento de execuções bem-sucedidas, com erro e manuais desativado, reduzindo a retenção de dados pessoais, mas limitando o diagnóstico de falhas.
- Uso de serviços externos dentro das cotas disponíveis, sem contratação de planos pagos prevista para esta entrega.

## 9. Limitações e melhorias futuras

- Confirmar cobertura, atualidade e origem dos alertas meteorológicos para Porto Alegre e integrar fontes oficiais quando disponíveis.
- Implementar cancelamento seguro e automatizado da newsletter.
- Integrar fontes verificadas de artigos e horários de coleta seletiva; as dicas atuais são conteúdo educativo gerado pelo agente.
- Implementar consulta meteorológica determinística antes da geração da newsletter e validar o HTML gerado pela IA.
- Implementar retentativas, monitoramento de erros com minimização de dados e controle de envio por destinatário.
- Registrar alertas como entregues somente após envio bem-sucedido. Atualmente a deduplicação ocorre antes do SMTP e pode impedir nova tentativa após uma falha; também não identifica todas as alterações de severidade de um alerta existente.
- Considerar limites de envio SMTP, cotas das APIs e indisponibilidade temporária do backend hospedado no Render.

As mensagens meteorológicas são informativas e não substituem comunicados oficiais da Defesa Civil.

## 10. Projeto

RECYCL.AI — Equipe Full-Wakanda | Geração Caldeira 2026 — IA & Dados.

Contato do projeto: contato.recyclai@gmail.com.
