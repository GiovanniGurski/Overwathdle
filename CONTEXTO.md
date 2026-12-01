# CONTEXTO.md — Documentação Técnica Local (Overwatchdle)

Este arquivo reúne o contexto técnico, arquitetural e de regras de negócio do projeto **Overwatchdle** para facilitar manutenção local, evolução de recursos e retomada por desenvolvedores ou assistentes de código.

---

## 1. Visão Geral

- **Nome**: Overwatchdle (Edição Especial de Natal — *Paraíso Congelado*)
- **Objetivo**: Jogo web 100% *client-side* inspirado no **LoLdle**, com desafios diários determinísticos (reset à meia-noite local) e modo infinito sem impacto na sequência diária.
- **Idioma da Interface**: Português do Brasil (`PT-BR`), mantendo identificadores de código, tipos TypeScript e nomes de arquivos em inglês.
- **Stack**:
  - **React 18.3** + **TypeScript 5.6** (tipagem estrita via `tsc --noEmit`)
  - **Vite 6** (`host: true`, porta padrão `5173`)
  - **lucide-react** (ícones de UI)
  - **canvas-confetti** (confete de vitória)
  - **Web Audio API** nativa (motor de áudio procedural em `src/utils/audio.ts`, sem arquivos `.mp3`/`.ogg` externos)

---

## 2. Estrutura de Arquivos

```text
overdle/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── iniciar-jogo.bat
├── README.md
├── CONTEXTO.md
├── public/
│   └── assets/
│       ├── MANIFEST.md
│       └── backgrounds/
│           ├── winter-classic.jpg
│           ├── winter-quote.jpg
│           ├── winter-ability.jpg
│           ├── winter-splash.jpg
│           └── winter-map.png
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── types.ts
    ├── components/
    │   ├── AbilityEmblem.tsx
    │   ├── AbilityMode.tsx
    │   ├── ChristmasDecor.tsx
    │   ├── ClassicMode.tsx
    │   ├── HeroAvatar.tsx
    │   ├── HeroSearchInput.tsx
    │   ├── MapMode.tsx
    │   ├── MapSearchInput.tsx
    │   ├── Navbar.tsx
    │   ├── QuoteMode.tsx
    │   ├── ResultShareModal.tsx
    │   ├── RoleEmblem.tsx
    │   ├── RulesModal.tsx
    │   ├── SkinSearchInput.tsx
    │   ├── SplashMode.tsx
    │   └── TrophyRoomModal.tsx
    ├── data/
    │   ├── achievements.ts
    │   ├── heroes.ts
    │   ├── infiniteGenerator.ts
    │   ├── maps.ts
    │   ├── quotes.ts
    │   └── skins.ts
    └── utils/
        ├── audio.ts
        ├── comparison.ts
        ├── dailySeed.ts
        ├── skinResolver.ts
        └── storage.ts
```

---

## 3. Os 5 Modos de Jogo e Regras Atuais

| Modo | Identificador | Mecânica | Dicas / Regras Específicas |
| :--- | :--- | :--- | :--- |
| **Clássico** | `classic` | Compara 8 colunas (`Gênero`, `Função`, `Arma`, `Vida Base`, `Espécie`, `Afiliação`, `Origem`, `Ano`) com status exato, parcial ou incorreto e setas `↑`/`↓`. | Dica 1 após 4 erros; Dica 2 após 7 erros. |
| **Citação** | `quote` | Exibe falas em PT-BR (`src/data/quotes.ts` — 226 falas em 43 heróis) com filtro por categoria no Modo Infinito. | Dica 1 após 2 erros; Dica 2 após 4 erros. **Sem dublagem IA/TTS** (apenas texto oficial). |
| **Habilidade** | `ability` | Exibe ícone de habilidade rotacionado/monocromático que se endireita e ganha cor ao errar ou acertar. | Inclui Desafio Bônus (nome exato da habilidade + tecla padrão) após descobrir o herói. |
| **Skins** | `splash` | Fluxo obrigatório em 2 passos: (1) descobrir o herói pela imagem aproximada; (2) abrir a imagem em `1.0x` e digitar o **nome exato da Skin** (`src/data/skins.ts` — 576 skins reais de 32 heróis). | **Sem dicas desbloqueáveis**; comparação de Raridade e Origem exibida a cada palpite de skin. |
| **Mapa** | `map` | Mostra recorte aproximado de um dos 46 mapas oficiais (`src/data/maps.ts`) com zoom regressivo a cada erro. | **Sem dicas e sem colunas de atributos** — feedback puro `CORRETO` / `INCORRETO`. |

---

## 4. Diretrizes Visuais, Tema de Natal e Áudio

- **Estética**: Base escura fosca (*Matte Solid*), alta densidade acima da dobra, bordas `1px`, sem brilhos neon (`box-shadow`/`text-shadow` luminosos) nos cards.
- **Tema Natalino Uniforme**:
  - Paleta padrão cinza-grafite (`#0f1419`, `#161d24`, `#1f2933`) combinada com vermelho natalino fixo (`#b83c3c`) nos botões principais e dourado suave (`#d9a441`) em destaques. **As cores dos botões não mudam ao trocar de modo.**
  - Elementos decorativos em `src/components/ChristmasDecor.tsx`: luzinhas fixas no topo da navbar, gorros de Papai Noel, folhas de azevinho e neve caindo em linha reta (respeitando `prefers-reduced-motion`).
  - **Fundos por modo**: 5 imagens locais em `public/assets/backgrounds/` aplicadas em `.ow-mode-bg` com `filter: blur(7px)` + camada `.ow-mode-scrim` escura.
- **Áudio ("Chalé na Neve")**:
  - Implementado em `src/utils/audio.ts` (`ChaletAcousticAudioEngine`).
  - Timbres graves/médio-graves (`130 Hz`–`293 Hz`) com filtro *low-pass* e ataque suave, padronizados em todos os 5 modos, buscadores e modais.
- **Animações**: Simplificadas para fade-in rápido (`0.14s`–`0.16s`), sem giro 3D nos cards do modo Clássico e sem rotação nos flocos de neve.

---

## 5. Persistência e Seed Diária

- **Chaves no `localStorage`** (`src/utils/storage.ts`):
  - `overwatchdle:v3:daily` — progresso do dia (`YYYY-MM-DD`), validando `QUOTE_BY_ID` e `SKIN_BY_ID` ao carregar.
  - `overwatchdle:v3:infinite` — rodada atual e histórico recente por modo.
  - `overwatchdle:v1:stats` — sequência diária, distribuição de palpites e conquistas (`src/data/achievements.ts`).
  - `overwatchdle:v1:muted` — estado do som.
- **Seed Diária**: Determinística por data local + modo em `src/utils/dailySeed.ts`.

---

## 6. Comandos e Notas de Ambiente (Windows)

> Caso a política de execução do PowerShell bloqueie `npm.ps1`, utilize `npm.cmd` e `npx.cmd` após carregar o `fnm`.

```powershell
fnm env --use-on-cd --shell power-shell | Out-String | Invoke-Expression
npm.cmd run dev        # Servidor local em http://localhost:5173
npm.cmd run typecheck  # tsc --noEmit
npm.cmd run build      # tsc -b && vite build -> dist/
npm.cmd run preview    # Pré-visualização do build de produção
```

- **Atenção a CDNs externos**: Nunca utilizar URLs de `static.wikia.nocookie.net` (bloqueadas por desafio Cloudflare). Retratos e habilidades usam CDN oficial da Blizzard (`cloudfront.net`), mapas usam `overfast-api.tekrop.fr` e skins usam `overwatchitemtracker.com`.
