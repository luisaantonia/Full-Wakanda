# RECYCL.AI

> Tecnologia, inteligência artificial e sustentabilidade para uma Porto Alegre mais consciente.

---

## Sobre o projeto

O RECYCL.AI é uma plataforma voltada à sustentabilidade e à gestão de resíduos sólidos em Porto Alegre, desenvolvida pela equipe Full Wakanda como parte do desafio final da trilha de IA & Dados do programa Geração Caldeira 2026.

O projeto busca integrar tecnologia, análise de dados e inteligência artificial para facilitar o acesso à informação ambiental, incentivar o descarte correto de resíduos e promover hábitos mais sustentáveis.

## Objetivos

- Facilitar a localização de ecopontos.
- Centralizar informações sobre a coleta de resíduos.
- Incentivar a educação ambiental.
- Disponibilizar indicadores e análises de dados ambientais.
- Utilizar inteligência artificial para orientação ambiental.
- Conscientizar sobre os impactos do descarte irregular de resíduos.
- Contribuir para uma Porto Alegre mais sustentável.

## Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| Home | Apresentação da plataforma e suas funcionalidades. |
| Ecopontos | Localização de pontos de descarte de resíduos. |
| Coleta | Consulta de informações sobre coleta de resíduos. |
| Educação Ambiental | Conteúdos educativos sobre sustentabilidade. |
| Indicadores | Visualização e análise de dados ambientais. |
| Assistente Recy | Assistente virtual de orientação ambiental. |

## Estrutura do repositório

| Diretório | Descrição | Status |
|---|---|---|
| frontend/ | Interfaces e aplicação web | Em desenvolvimento |
| Backend/ | APIs e serviços | Em desenvolvimento |
| EDA/ | Bases de dados e Análise Exploratória de Dados | Concluído |
| docs/ | Documentação complementar | Planejado |

## Tecnologias

### Front-end

- React
- TypeScript
- Vite
- CSS3
- React Router DOM
- Lucide React
- Leaflet
- OpenStreetMap

### Design e prototipação

- Figma
- UI Design
- UX Design

### Back-end

- Python
- FastAPI
- SQLAlchemy
- PostgreSQL (Supabase)
- Psycopg
- Google GenAI (Gemini)
- n8n (Webhook de automação)
- Uvicorn
- python-dotenv
- Render (Deploy em produção)

### Ferramentas e Análise de Dados

- Jupyter Notebook (Análise Exploratória de Dados — EDA)
- Visual Studio Code
- Supabase (Banco de dados PostgreSQL)
- Render (Hospedagem em nuvem)
- Git e GitHub

## Documentação

- [Documentação técnica do front-end](./frontend/README.md)
- [Documentação técnica do back-end](./Backend/README.md)
- [Documentação da Análise Exploratória de Dados (EDA)](./EDA/README.md)

## Status do projeto

O projeto encontra-se em desenvolvimento colaborativo.

As interfaces desktop do front-end foram implementadas, o back-end FastAPI foi estruturado e a Análise Exploratória de Dados (EDA) foi concluída. A integração completa entre as frentes e os testes de responsividade fazem parte das próximas etapas.

## Equipe

| Informação | Descrição |
|---|---|
| Projeto | RECYCL.AI |
| Equipe | Full Wakanda |
| Programa | Geração Caldeira 2026 |
| Trilha | IA & Dados |
| Etapa | Desafio Final |

Projeto desenvolvido coletivamente, unindo conhecimentos em tecnologia, análise de dados, inteligência artificial e sustentabilidade.

---

# RECYCL.AI | Análise Exploratória de Dados (EDA)

## 1. Sobre a etapa de Dados

Este diretório concentra a etapa de Análise Exploratória de Dados (EDA), contemplando a investigação, o tratamento, a transformação e a documentação das bases utilizadas no projeto.

## 2. Objetivos da Análise

- Investigar a qualidade e a estrutura das bases de dados.
- Identificar valores ausentes, duplicidades e inconsistências.
- Padronizar informações para utilização na aplicação.
- Analisar a distribuição das programações de coleta.
- Identificar a distribuição territorial dos ecopontos.
- Investigar os registros de infrações relacionadas à limpeza urbana.
- Disponibilizar bases tratadas para integração com o back-end.
- Apoiar decisões orientadas por dados.

## 3. Estrutura do diretório EDA

```text
EDA/
├── Coleta Seletiva/
│   ├── 01_EDA_RECYCLAI_Coleta_Seletiva.ipynb
│   ├── coleta_seletiva.csv
│   ├── coleta_seletiva_tratada.csv
│   └── dd-coleta_seletiva.pdf
│
├── Coleta Domiciliar/
│   ├── 02_EDA_RECYCLAI_Coleta_Domiciliar.ipynb
│   ├── coleta_domiciliar.csv
│   ├── coleta_domiciliar_tratada.csv
│   └── dd-coleta_domiciliar.pdf
│
├── Ecopontos/
│   ├── 03_EDA_RECYCLAI_Ecopontos.ipynb
│   ├── ecopontos_tratados.csv
│   ├── ecopontos_materiais.csv
│   └── ecopontos_indicadores_regionais.csv
│
├── Autos de Infração/
│   ├── 04_EDA_RECYCLAI_Autos_Infracao.ipynb
│   ├── autos_infracao.csv
│   ├── autos_infracao_tratados.csv
│   └── dd-autos-infracao.pdf
│
├── RECYCLAI_Relatorio_Consolidado_EDA.docx
└── README.md
```

## 4. Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| Python | Linguagem de programação |
| Pandas | Manipulação e tratamento de dados |
| NumPy | Operações numéricas |
| Matplotlib | Visualização de dados |
| Seaborn | Visualização estatística |
| Google Colab | Desenvolvimento e execução dos notebooks |
| Jupyter Notebook | Documentação das análises |
| Git e GitHub | Versionamento e compartilhamento |

## 5. Bases de dados

| Base | Registros originais | Registros tratados | Variáveis finais |
|---|---:|---:|---:|
| Coleta seletiva | 24.970 | 24.899 | 24 |
| Coleta domiciliar | 30.994 | 30.952 | 28 |
| Autos de infração | 4.480 | 4.480 | 21 |
| Ecopontos | 9 | 9 | 22 |
| Materiais aceitos | 6 | 6 | 7 |
| Indicadores regionais | — | 17 | 4 |

## 6. Metodologia

As análises foram desenvolvidas seguindo uma estrutura padronizada:

1. Contextualização e definição dos objetivos.
2. Identificação das fontes de dados.
3. Configuração do ambiente de análise.
4. Carregamento ou estruturação das bases.
5. Diagnóstico inicial dos dados.
6. Análise dos dicionários de dados.
7. Investigação de inconsistências.
8. Limpeza e padronização.
9. Engenharia de atributos (Feature Engineering).
10. Validação dos dados tratados.
11. Visualização e interpretação dos resultados.
12. Documentação das conclusões e limitações.
13. Exportação das bases tratadas.

As bases originais foram preservadas, permitindo rastreabilidade e comparação com os dados processados.

## 7. Análises desenvolvidas

### 7.1. Coleta Seletiva

Análise das programações de coleta seletiva disponibilizadas pelo município de Porto Alegre.

Principais resultados:

- 24.899 registros após o tratamento.
- 71 registros duplicados removidos.
- 9.930 códigos distintos de logradouros.
- 11 setores de coleta identificados.
- Predominância de programações com frequência de dois dias por semana.
- Sexta-feira apresenta a maior quantidade de registros com coleta programada.

Foram desenvolvidos indicadores relacionados aos dias da semana, horários, turnos, frequência semanal e setores de coleta.

### 7.2. Coleta Domiciliar

Análise das programações de coleta domiciliar convencional e automatizada.

Principais resultados:

- 30.952 registros após o tratamento.
- 42 registros duplicados removidos.
- 10.096 códigos distintos de logradouros.
- 28.604 registros de coleta convencional.
- 2.348 registros de coleta automatizada.
- 7 setores após a padronização.
- Predominância de programações convencionais com frequência de três dias por semana.

Os registros de coleta automatizada sem informações explícitas de dias e horários foram mantidos com valores ausentes nesses atributos.

### 7.3. Ecopontos

Estruturação e análise das informações disponibilizadas pelo Departamento Municipal de Limpeza Urbana (DMLU).

Principais resultados:

- 9 ecopontos identificados na fonte consultada.
- 6 categorias de materiais aceitos.
- 6 unidades identificadas como receptoras de gesso.
- 1 unidade com fechamento temporário informado.
- 17 regiões do Orçamento Participativo consideradas.
- 7 regiões com ecopontos identificados na base.
- 10 regiões sem ecopontos identificados na base.

Foram desenvolvidas três bases relacionadas à localização das unidades, aos materiais aceitos e aos indicadores regionais.

### 7.4. Autos de Infração

Análise dos registros de infrações relacionadas ao Código Municipal de Limpeza Urbana.

Principais resultados:

- 4.480 registros analisados.
- 92 categorias distintas de bairros.
- 219 repetições adicionais identificadas.
- Registros compreendidos entre fevereiro de 2019 e dezembro de 2026.
- Penalidades expressas em Unidade Financeira Municipal (UFM).
- Identificação dos principais enquadramentos legais.

As repetições foram preservadas devido à ausência de um identificador único de infração, evitando a exclusão indevida de registros potencialmente legítimos.

## 8. Indicadores consolidados

| Indicador | Resultado |
|---|---:|
| Notebooks desenvolvidos | 4 |
| Bases tratadas e indicadores exportados | 6 |
| Visualizações desenvolvidas | 31 |
| Duplicidades removidas nas bases de coleta | 113 |
| Registros tratados de coleta seletiva | 24.899 |
| Registros tratados de coleta domiciliar | 30.952 |
| Registros analisados de autos de infração | 4.480 |
| Ecopontos identificados | 9 |

## 9. Integração com a aplicação

As bases tratadas foram estruturadas para apoiar o desenvolvimento das funcionalidades do RECYCL.AI, incluindo:

- Consulta de programações de coleta por logradouro.
- Identificação dos dias e horários de coleta.
- Consulta de ecopontos e respectivos endereços.
- Orientações sobre materiais aceitos e limites de descarte.
- Visualização de indicadores ambientais.
- Análise territorial da distribuição dos ecopontos.
- Indicadores relacionados às infrações de limpeza urbana.

A implementação dessas funcionalidades depende da integração e das validações realizadas pela equipe de desenvolvimento.

### 9.1. Arquivos para integração

| Arquivo | Finalidade |
|---|---|
| `coleta_seletiva_tratada.csv` | Programações de coleta seletiva |
| `coleta_domiciliar_tratada.csv` | Programações de coleta domiciliar |
| `ecopontos_tratados.csv` | Localização e informações das unidades |
| `ecopontos_materiais.csv` | Materiais aceitos e limites de descarte |
| `ecopontos_indicadores_regionais.csv` | Indicadores territoriais |

| autos_infracao_tratados.csv | Indicadores de fiscalização |

9.2. Especificações dos arquivos tratados

• Formato: CSV.
• Separador: ponto e vírgula (;).
• Codificação: UTF-8 com BOM (utf-8-sig).
• Cabeçalhos presentes na primeira linha.
• Índice do DataFrame não exportado.
• Valores ausentes preservados quando necessário.
Exemplo de carregamento utilizando Python:
```python
import pandas as pd
df = pd.read_csv(
"coleta_seletiva_tratada.csv",
sep=";",
encoding="utf-8-sig"
)
df.head()
```

10. Como executar os notebooks


10.1. Google Colab

1. Acesse https://colab.research.google.com/.
2. Abra ou importe o notebook desejado.
3. Execute as células de importação das bibliotecas.
4. Faça o upload da base original correspondente, quando solicitado.
5. Execute as células sequencialmente.
6. Analise os resultados e as visualizações.
7. Exporte os arquivos tratados.
O notebook de ecopontos utiliza informações estruturadas manualmente a partir da fonte municipal consultada.

10.2. Ambiente local

Instale as dependências:
bash pip install pandas numpy matplotlib seaborn jupyter 
Inicie o Jupyter Notebook:
bash jupyter notebook 
Para execução local, adapte as células específicas de upload e download do Google Colab e os caminhos dos arquivos.

11. Fontes de dados

As informações utilizadas foram obtidas de fontes públicas da Prefeitura Municipal de Porto Alegre.

Fonte	Disponibilidade
Coleta seletiva	Portal de Dados Abertos
Coleta domiciliar	Portal de Dados Abertos
Autos de infração	Portal de Dados Abertos
Ecopontos	DMLU — Destino Certo
Regiões municipais	Orçamento Participativo


11.1. Licenciamento e atribuição

As bases de coleta seletiva, coleta domiciliar e autos de infração são atribuídas à Prefeitura Municipal de Porto Alegre e ao Departamento Municipal de Limpeza Urbana (DMLU).
As condições de licenciamento e suas versões devem ser verificadas nas páginas oficiais dos respectivos conjuntos de dados antes de sua redistribuição pública.
A licença específica das informações estruturadas a partir da página dos ecopontos permanece pendente de confirmação.
Os dados tratados representam adaptações realizadas para fins acadêmicos no projeto RECYCL.AI, não constituindo uma publicação oficial da Prefeitura.

12. Limitações e considerações

• As bases de coleta representam programações, não a confirmação de coletas efetivamente realizadas.
• Os arquivos de coleta apresentam data de extração de 13/06/2023, sendo necessária a validação da vigência das informações.
• A ausência de informações sobre o lado do logradouro não implica ausência de atendimento.
• Os setores de coleta não correspondem necessariamente aos bairros ou regiões administrativas.
• Os registros de coleta automatizada não apresentam dias e horários explícitos na base analisada.
• As informações dos ecopontos foram estruturadas a partir de uma consulta realizada em dezembro de 2026.
• A classificação territorial dos ecopontos deve ser validada antes da utilização em produção.
• A ausência de ecopontos identificados em uma região não comprova ausência de outros serviços de descarte.
• Os autos de infração representam registros de fiscalização, não a totalidade das irregularidades existentes.
• As penalidades são expressas em UFM, não em reais.
• As repetições dos autos de infração não foram excluídas devido à ausência de identificador único.
• A análise não estabelece relações causais entre descarte irregular e enchentes.
• A reexecução integral dos notebooks em um ambiente independente permanece como etapa recomendada de validação.

13. Documentação complementar

O arquivo RECYCLAI_Relatorio_Consolidado_EDA.docx reúne a metodologia, os principais resultados, as interpretações, as limitações e as recomendações das quatro análises desenvolvidas.
Os notebooks apresentam os códigos, gráficos, testes de validação e interpretações detalhadas de cada etapa.

14. Responsável pelas análises

Rayssa Soares da Silva
• Trilha: Inteligência Artificial e Dados
• Programa: Geração Caldeira 2026
• Equipe: Full-Wakanda
• Projeto: RECYCL.AI
• GitHub: @coded-by-ray

15. Considerações finais

A etapa de Análise Exploratória de Dados estabelece uma base técnica para o desenvolvimento do RECYCL.AI, transformando informações públicas em dados estruturados, documentados e preparados para integração.
O projeto busca aproximar tecnologia, sustentabilidade e cidadania, incentivando decisões orientadas por dados e práticas ambientalmente responsáveis.

Pequenas atitudes, grandes transformações.

RECYCL.AI | Full Wakanda
Geração Caldeira 2026 — IA & Dados
