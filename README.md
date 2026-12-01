# OVERWATCHDLE ❄️

Jogo web diário e infinito de adivinhação de **Overwatch 2** inspirado no **LoLdle**, construído 100% no navegador com **React 18**, **TypeScript** e **Vite** — atualmente na **Edição Especial de Natal (Paraíso Congelado)**.

---

## ✨ Funcionalidades

- **5 Modos de Jogo Completos**:
  1. **Clássico**: Compare 8 atributos a cada tentativa (*Gênero, Função, Arma, Vida Base, Espécie, Afiliação, Origem e Ano de Lançamento*) com indicação de acerto exato, parcial e setas direcionais (`↑` / `↓`), além de dicas progressivas.
  2. **Citação (PT-BR)**: Mais de **220 falas oficiais em Português** (Supremas, Galeria de Heróis, Eventos Comemorativos e Passe/Loja), com filtro por categoria no Modo Infinito e dicas progressivas.
  3. **Habilidade**: Identifique o herói pelo ícone rotacionado e monocromático da habilidade e desbloqueie um **Desafio Bônus** (nome da habilidade + tecla padrão).
  4. **Skins**: Mais de **570 visuais oficiais** em desafio em 2 etapas — primeiro descubra o herói pela imagem aproximada, depois digite o **nome exato da Skin** com comparação de Raridade e Origem.
  5. **Mapa**: Reconheça qual dos **46 mapas oficiais** de Overwatch 2 aparece no recorte aproximado da imagem (sem dicas, apenas zoom progressivo).
- **Modo Diário & Modo Infinito**:
  - Desafio diário determinístico compartilhado por data local com contagem regressiva até a meia-noite e botão para copiar o resultado em emojis (`🟩🟧🟥`).
  - Alternância instantânea para o **Modo Infinito** para jogar quantas rodadas quiser sem afetar sua sequência diária.
- **Sala de Troféus & Estatísticas**:
  - Acompanhamento de sequência diária, distribuição de palpites e **9 conquistas** desbloqueáveis salvos automaticamente no `localStorage`.
- **Áudio Aconchegante & Tema Natalino**:
  - Efeitos sonoros graves e suaves gerados via Web Audio API (*estilo chalé na neve*), padronizados em todos os modos e com botão de silenciar.
  - Fundos natalinos desfocados exclusivos para cada modo, neve caindo, luzinhas e decorações festivas sobre uma interface escura fosca de alta legibilidade.

---

## 🛠️ Tecnologias Utilizadas

- **React 18** & **TypeScript**
- **Vite 6**
- **Lucide React** (ícones)
- **Canvas Confetti** (celebração de vitória)
- **CSS3 customizado** + **Web Audio API**

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- **Node.js** 18+ (ou superior) e **npm**

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/GiovanniGurski/Overwathdle.git
cd overwatchdle

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse **http://localhost:5173/** no navegador.

> **Dica para Windows**: você também pode iniciar o servidor diretamente executando o arquivo [`iniciar-jogo.bat`](./iniciar-jogo.bat) ou, caso use PowerShell com `fnm` e políticas restritas, utilizar `npm.cmd run dev`.

### Scripts Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor local de desenvolvimento (Vite) |
| `npm run typecheck` | Executa a verificação estrita de tipos (`tsc --noEmit`) |
| `npm run build` | Gera o build de produção otimizado na pasta `dist/` |
| `npm run preview` | Sobe um servidor local para testar o build de produção |

---

## 📁 Estrutura do Projeto

```text
overdle/
├── public/assets/backgrounds/   # Artes natalinas de fundo por modo
├── src/
│   ├── components/              # Modos de jogo, buscadores, modais e decoração
│   ├── data/                    # Datasets de heróis, skins, falas, mapas e conquistas
│   ├── utils/                   # Comparação, seed diária, áudio e localStorage
│   ├── App.tsx                  # Orquestração principal
│   ├── index.css                # Estilização fosca e responsiva
│   └── types.ts                 # Tipagens TypeScript estritas
├── CONTEXTO.md                  # Documentação técnica local de arquitetura
├── iniciar-jogo.bat             # Atalho rápido para Windows
└── package.json
```

---

## ⚖️ Aviso Legal

**Overwatchdle** é um projeto de fã sem fins lucrativos inspirado no [LoLdle](https://loldle.net/).  
*Overwatch*, *Overwatch 2*, heróis, habilidades, skins, falas e mapas são marcas registradas e propriedade da **Blizzard Entertainment**.
