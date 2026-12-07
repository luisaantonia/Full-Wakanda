
# RECYCL.AI

> Tecnologia, inteligência artificial e sustentabilidade para uma Porto Alegre mais consciente.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white)

---

## Sobre o projeto

O RECYCL.AI é uma plataforma voltada à sustentabilidade e à gestão de resíduos sólidos em Porto Alegre, desenvolvida em colaboração com a equipe Full Wakanda, como parte do desafio final da trilha de IA & Dados do programa Geração Caldeira 2026.

O projeto tem como objetivo facilitar o acesso à informação ambiental, incentivar o descarte correto de resíduos e promover hábitos mais sustentáveis por meio da tecnologia, da análise de dados e da inteligência artificial.

A plataforma propõe centralizar informações sobre ecopontos, coleta de resíduos, educação ambiental e sustentabilidade, contando também com um assistente virtual chamado Recy.

A iniciativa busca contribuir para a construção de uma cidade mais inteligente, consciente, limpa e sustentável.

---

## Objetivos

- Facilitar o acesso às informações sobre descarte de resíduos.
- Auxiliar na localização de ecopontos em Porto Alegre.
- Disponibilizar informações sobre os tipos e horários de coleta.
- Incentivar a educação e a conscientização ambiental.
- Demonstrar indicadores relacionados à gestão de resíduos.
- Utilizar inteligência artificial como ferramenta de orientação ambiental.
- Contribuir para a redução do descarte irregular de resíduos.
- Conscientizar sobre a relação entre resíduos, drenagem urbana e enchentes.

---

## Tecnologias utilizadas

### Front-end

- React
- TypeScript
- Vite
- HTML5
- CSS3
- React Router DOM
- Lucide React

### Mapas e geolocalização

- Leaflet
- OpenStreetMap

### Design e prototipação

- Figma
- UI Design
- UX Design
- Prototipação de interfaces
- Identidade visual

### Ferramentas de desenvolvimento

- Visual Studio Code
- Node.js
- npm
- Git
- GitHub

---

## Interfaces desenvolvidas

O projeto conta com cinco páginas e seis interfaces desktop, considerando os dois estados do assistente virtual.

### 01 — Home

Página inicial da plataforma, responsável por apresentar o projeto, suas funcionalidades, objetivos e iniciativas relacionadas à sustentabilidade.

Principais elementos:

- Banner de apresentação.
- Apresentação do RECYCL.AI.
- Mascote Recy.
- Cards de funcionalidades.
- Incentivo à sustentabilidade.
- Newsletter.
- Navegação institucional.

### 02 — Ecopontos

Interface destinada à localização de pontos de descarte de resíduos em Porto Alegre.

Principais elementos:

- Filtro por bairro.
- Filtro por tipo de resíduo.
- Mapa interativo.
- Área de resultados.
- Categorias de resíduos.
- Orientações para descarte correto.

### 03 — Coleta de resíduos

Página destinada à consulta de informações relacionadas aos serviços de coleta de resíduos.

Principais elementos:

- Consulta por bairro.
- Filtro por tipo de coleta.
- Área de resultados.
- Informações sobre coleta seletiva, domiciliar e automatizada.
- Indicadores ambientais.
- Gráficos de análise de resíduos.
- Incentivo à reciclagem.

### 04 — Educação Ambiental

Página dedicada à conscientização e à disseminação de informações ambientais.

Principais elementos:

- Separação de resíduos.
- Reciclagem diária.
- Consumo consciente.
- Descarte de resíduos especiais.
- Relação entre descarte irregular e enchentes.
- Artigos e materiais educativos.
- Compostagem doméstica.
- Os 5 Rs da sustentabilidade.
- Newsletter ambiental.

### 05 — Assistente Recy: tela inicial

Interface inicial do assistente virtual da plataforma.

Principais elementos:

- Apresentação do mascote Recy.
- Sugestões de perguntas.
- Categorias de orientação ambiental.
- Campo de envio de mensagens.
- Botão de nova conversa.
- Aviso sobre o uso de inteligência artificial.

### 06 — Assistente Recy: conversa ativa

Interface destinada à interação entre o usuário e o assistente virtual.

Principais elementos:

- Exibição da pergunta do usuário.
- Exibição da resposta do assistente.
- Identificação visual do Recy.
- Botão para copiar respostas.
- Avaliação positiva e negativa.
- Opção de refazer perguntas.
- Rolagem interna da conversa.

Atualmente, as respostas são simuladas localmente para demonstração da interface. A integração com a inteligência artificial será realizada posteriormente.

---

## Identidade visual

A identidade visual do RECYCL.AI foi desenvolvida com o objetivo de transmitir sustentabilidade, confiança, acessibilidade e inovação.

### Paleta de cores

| Aplicação | Cor |
|---|---|
| Verde principal | `#14532D` |
| Verde complementar | `#345A26` |
| Verde claro | `#E7EFE3` |
| Verde suave | `#D5E5D0` |
| Bordas | `#D5DED0` |
| Fundo dos cards | `#F5F8F2` |
| Texto principal | `#374151` |
| Texto secundário | `#6B7280` |
| Branco | `#FFFFFF` |

### Tipografia

- **Playfair Display:** títulos, destaques e elementos institucionais.
- **DM Sans:** textos, menus, botões e componentes de interface.

### Mascote

O Recy é o mascote e assistente virtual da plataforma.

Sua identidade visual foi desenvolvida para aproximar os usuários das questões ambientais, tornando a experiência mais amigável, educativa e interativa.

---

## Estrutura do projeto

```text
recycl-ai-frontend/
├── public/
│   └── assets/
│       ├── brand/
│       ├── home/
│       ├── ecopontos/
│       ├── coleta/
│       └── educacao/
│
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Ecopontos.tsx
│   │   ├── Coleta.tsx
│   │   ├── EducacaoAmbiental.tsx
│   │   └── Assistente.tsx
│   │
│   ├── services/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

---

## Como executar o projeto

### Pré-requisitos

Antes de executar o projeto, certifique-se de possuir:

- Node.js compatível com a versão do Vite.
- npm.
- Visual Studio Code ou outro editor de código.

### 1. Acessar a pasta do projeto

Abra o terminal na pasta raiz do projeto:

```bash
cd recycl-ai-frontend
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Executar o servidor de desenvolvimento

```bash
npm run dev
```

### 4. Acessar a aplicação

Abra o endereço informado no terminal.

Normalmente:

```text
http://localhost:5173
```

### 5. Gerar o build de produção

```bash
npm run build
```

### 6. Visualizar o build

```bash
npm run preview
```

---

## Rotas disponíveis

| Página | Rota |
|---|---|
| Home | `/` |
| Ecopontos | `/ecopontos` |
| Coleta de resíduos | `/coleta` |
| Educação Ambiental | `/educacao-ambiental` |
| Assistente Recy | `/assistente` |

---

## Integração com o backend

O front-end foi estruturado para permitir a integração posterior com os serviços desenvolvidos pela equipe.

### Ecopontos

- Consulta de ecopontos.
- Localização geográfica.
- Coordenadas de latitude e longitude.
- Filtragem por bairro.
- Filtragem por tipo de resíduo.
- Exibição dinâmica dos resultados no mapa.

### Coleta de resíduos

- Consulta de horários.
- Consulta de dias de coleta.
- Filtragem por bairro.
- Filtragem por tipo de coleta.
- Exibição dinâmica dos resultados.

### Análise de dados

- Integração dos indicadores ambientais.
- Alimentação dos gráficos.
- Validação das informações.
- Atualização dos dados conforme as fontes disponíveis.

### Assistente Recy

- Integração com inteligência artificial.
- Processamento das perguntas dos usuários.
- Geração de respostas contextualizadas.
- Histórico de conversas.
- Registro de avaliações das respostas.
- Tratamento de erros e indisponibilidade.

### Newsletter

- Cadastro de e-mails.
- Validação das informações.
- Armazenamento dos inscritos.
- Integração com serviço de envio de conteúdos.

---

## Fontes de dados

O projeto considera informações e referências relacionadas à gestão de resíduos sólidos e à sustentabilidade urbana.

Entre as fontes de referência estão:

- Prefeitura Municipal de Porto Alegre.
- Departamento Municipal de Limpeza Urbana (DMLU).
- Sistema Nacional de Informações sobre Saneamento (SNIS).
- Sistema Nacional de Informações sobre a Gestão dos Resíduos Sólidos (SINIR).
- OpenStreetMap.
- Análise Exploratória de Dados (EDA) desenvolvida no contexto do projeto.

Os indicadores e informações apresentados na interface deverão ser validados antes da publicação definitiva da plataforma.

---

## Status do desenvolvimento

### Etapas concluídas

- [x] Definição da identidade visual.
- [x] Desenvolvimento do mascote e identidade do Recy.
- [x] Prototipação das interfaces no Figma.
- [x] Implementação das seis interfaces desktop.
- [x] Estruturação do projeto em React e TypeScript.
- [x] Implementação do cabeçalho.
- [x] Implementação do rodapé.
- [x] Navegação entre páginas.
- [x] Estrutura visual dos filtros.
- [x] Implementação do mapa com Leaflet.
- [x] Interface de indicadores e gráficos.
- [x] Interface do assistente virtual.
- [x] Simulação local de conversa.
- [x] Estrutura visual da newsletter.

### Próximas etapas

- [ ] Revisão completa da responsividade.
- [ ] Testes em dispositivos móveis e tablets.
- [ ] Revisão de acessibilidade.
- [ ] Integração com o backend.
- [ ] Integração dos dados de ecopontos.
- [ ] Implementação dos marcadores dinâmicos no mapa.
- [ ] Implementação dos filtros dinâmicos.
- [ ] Integração dos horários de coleta.
- [ ] Validação dos indicadores ambientais.
- [ ] Integração dos gráficos com os dados.
- [ ] Integração do assistente com inteligência artificial.
- [ ] Implementação do histórico de conversas.
- [ ] Integração da newsletter.
- [ ] Inclusão dos links dos materiais educativos.
- [ ] Implementação de animações e melhorias de interação.
- [ ] Testes e validação final.
- [ ] Publicação da plataforma.

---

## Observações para a equipe de desenvolvimento

O front-end encontra-se em fase de integração e evolução.

As interfaces desktop foram implementadas com base nos protótipos desenvolvidos no Figma, respeitando a identidade visual definida para o projeto.

Algumas funcionalidades possuem dados estáticos, estados iniciais ou respostas simuladas para fins de demonstração visual.

A comunicação com as APIs, a persistência de dados, os filtros dinâmicos e as respostas reais do assistente deverão ser implementados durante a integração com o backend.

Os indicadores ambientais deverão ser validados antes da publicação definitiva.

A responsividade possui uma estrutura inicial implementada, mas ainda necessita de revisão e testes em diferentes dispositivos.

A pasta `node_modules` não acompanha a entrega do código-fonte, pois as dependências podem ser instaladas por meio do comando:

```bash
npm install
```

---

## Protótipos e interfaces

As interfaces foram desenvolvidas e prototipadas no Figma antes da implementação do front-end.

O material visual contempla:

1. Home.
2. Ecopontos.
3. Coleta de resíduos.
4. Educação Ambiental.
5. Assistente Recy — Tela inicial.
6. Assistente Recy — Conversa ativa.

As interfaces exportadas acompanham a entrega do projeto como material de referência para a equipe de desenvolvimento e integração.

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

### Design e desenvolvimento front-end

**Rayssa Soares da Silva**

Contribuições para o projeto:

- Construção da identidade visual da plataforma.
- Definição da paleta de cores e tipografia.
- Design e prototipação das interfaces no Figma.
- Desenvolvimento de interfaces (UI Design).
- Planejamento da experiência do usuário (UX).
- Desenvolvimento front-end com React e TypeScript.
- Implementação das páginas e componentes visuais.
- Estruturação da navegação.
- Implementação visual de mapas e indicadores.
- Desenvolvimento da interface do assistente virtual Recy.
- Preparação do front-end para integração com o backend.
- Documentação técnica do front-end.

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
