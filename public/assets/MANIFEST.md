# Manifesto de Assets Locais — Overwatchdle

O **Overwatchdle** já funciona 100% out-of-the-box combinando URLs oficiais de retratos do CDN de *Overwatch 2* com **fallbacks procedurais em SVG tático** (`HeroAvatar.tsx`, `RoleEmblem.tsx` e `AbilityEmblem.tsx`) caso o navegador esteja offline ou algum retrato externo não carregue.

Se desejar substituir qualquer arte por arquivos locais estáticos no futuro, basta soltar as imagens nas pastas abaixo mantendo o `id` do herói definido em `src/data/heroes.ts`:

## 1. Retratos de Heróis (`public/assets/heroes/`)
- Caminho esperado: `public/assets/heroes/<hero-id>.png` (ex.: `tracer.png`, `reinhardt.png`, `lucio.png`, `soldier-76.png`)
- Resolução recomendada: `256x256` ou `512x512` (WebP ou PNG com fundo escuro/transparente).
- Ordem de prioridade em `HeroAvatar.tsx`:
  1. Override local em `/assets/heroes/<id>.png` (caso configurado `useLocalAssets` ou URL primária)
  2. Retrato oficial CDN configurado em `hero.portraitUrl`
  3. Emblema tático vetorial SVG estilizado com as cores e insígnia de função do herói (zero imagens quebradas).

## 2. Ícones de Habilidades (`public/assets/abilities/`)
- Caminho esperado: `public/assets/abilities/<hero-id>-<ability-slot>.png`
- Fallback padrão: Emblema vetorial estruturado (`AbilityEmblem.tsx`) renderizado com geometria temática da habilidade sem revelar o nome do herói.
