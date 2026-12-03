<img width="1024" height="1024" alt="GameByte Banner" src="https://github.com/user-attachments/assets/46c3c493-7174-47a0-b843-de76d0b230eb" />

# GameByte

**Aprenda tecnologia jogando.**

O **GameByte** é um aplicativo mobile multiplataforma de gamificação acadêmica desenvolvido em **React Native + Expo + TypeScript** para os estudantes e docentes do curso de Análise e Desenvolvimento de Sistemas (ADS) da **Faculdade CCI**.

## O que é

Uma plataforma que transforma o estudo de tecnologia em uma jornada gamificada. Os alunos avançam por trilhas e fases, estudam guias técnicos, resolvem desafios práticos, acumulam XP, evoluem avatares e competem no ranking, enquanto os professores acompanham as turmas de ADS e monitoram a frequência dos estudantes.

## Perfis de Acesso

- **Aluno (`@faculdadecci.com.br`):** acesso às abas **Início**, **Trilhas**, **Ranking** e **Perfil**.
- **Professor (`@portalcci.com.br`):** acesso exclusivo às abas **Docente**, **Ranking** e **Perfil Institucional**.

## Funcionalidades Principais

- **Trilhas Fundamentais e Profissionalizantes:** conteúdo organizado em fases sequenciais, com pré-requisitos para especializações.
- **Guias de Estudo e Desafios Práticos:** cada fase reúne resumo técnico, conceitos-chave e três modos práticos (Montar Código, Caça ao Bug e Quiz Tático).
- **Sistema de Vidas e Recarga de 4 Horas:** erros consomem meio coração (-0,5 vida); ao zerar as vidas, as atividades são bloqueadas automaticamente e inicia uma contagem regressiva em tempo real de 4 horas para restauração completa.
- **XP, Níveis, Badges e Avatares 3D:** progressão automática por faixas de pontuação com desbloqueio de avatares e medalhas.
- **Ranking da Turma:** pódio de destaque, classificação semanal/mensal e inspeção de avatares.
- **Painel do Professor:** acompanhamento das turmas **ADS 1 a ADS 5**, busca por nome ou e-mail e filtros de frequência destacando alunos em risco (mais de 7 dias sem acesso).

## Tecnologias Utilizadas

- **React Native (`0.86.3`)** e **React (`19.2.3`)**
- **Expo (SDK 57)** com **Expo Router** (`Stack` e `(tabs)`)
- **TypeScript (`6.0.3`)**
- **React Context API** e Hooks (`useState`, `useEffect`, `useRef`, `useContext`, `usePathname` e hook customizado `useApp`)
- **Lucide React Native**, **Expo Vector Icons**, **Expo Linear Gradient** e **React Native SVG**

## Estrutura do Projeto

```text
GameByte/
└── GameByteMobile/
    ├── app/                          # Rotas do Expo Router
    │   ├── _layout.tsx               # Layout raiz (Stack + AppProvider + Modal de Vidas)
    │   ├── index.tsx                 # Redirecionamento inicial
    │   ├── LoginScreen.tsx           # Rota da tela de login
    │   └── (tabs)/                   # Navegacao por abas
    │       ├── _layout.tsx           # Layout das abas com Cabecalho e MenuNavegacao
    │       ├── HomeScreen.tsx
    │       ├── TrilhasScreen.tsx
    │       ├── RankingScreen.tsx
    │       ├── PerfilScreen.tsx
    │       └── PainelProfessorScreen.tsx
    ├── assets/                       # Logo, mascote, icones e avatares
    └── src/
        ├── components/               # Componentes reutilizaveis (index.tsx + styles.ts)
        │   ├── ButtonCustom/
        │   ├── Cabecalho/
        │   ├── HeartDisplay/
        │   ├── InputCustom/
        │   ├── MenuNavegacao/
        │   └── OutOfLivesModal/
        ├── context/                  # Estado global (AppContext.tsx)
        ├── data/                     # Dados de trilhas, fases, quizzes e turmas
        ├── hooks/                    # Hook customizado (useApp.ts)
        ├── screens/                  # Telas modularizadas (index.tsx + styles.ts)
        │   ├── TelaCarregamento/
        │   ├── TelaInicio/
        │   ├── TelaLogin/
        │   ├── TelaPainelProfessor/
        │   ├── TelaPerfil/
        │   ├── TelaRanking/
        │   └── TelaTrilhas/
        └── types/                    # Interfaces TypeScript (index.ts)
```

## Como Rodar o Projeto

1. Acesse o diretório do aplicativo mobile:

```bash
cd GameByte/GameByteMobile
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie o servidor Expo:

```bash
npx expo start
```

4. Abra o aplicativo **Expo Go** no smartphone (Android ou iOS) e escaneie o QR Code exibido no terminal, ou pressione `w` para abrir no navegador.

## Equipe

Projeto Integrador desenvolvido no curso de Análise e Desenvolvimento de Sistemas da **Faculdade CCI**:

- Gabriel Henrique
- João Vitor Lima
- Marcos Yuri Dantas
