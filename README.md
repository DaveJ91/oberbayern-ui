<p align="center">
  <img src="public/art/ui/oberbayern-ui-crest.webp" alt="OberbayernUI — Bad Tölz Lüftlmalerei Floral Crest" width="320" />
</p>

<h1 align="center">OberbayernUI</h1>

<p align="center">
  <strong>Heinrich Berann Alpine Panorama &amp; Bad Tölz <em>Lüftlmalerei</em> Design Language &amp; React Component Library</strong>
</p>

<p align="center">
  <a href="https://davej91.github.io/oberbayern-ui/"><strong>Live Interactive Showcase &amp; Docs ↗</strong></a>
  &nbsp;·&nbsp;
  <a href="https://davej91.github.io/stigl/"><strong>See It In Production (Stigl) ↗</strong></a>
</p>

---

## Philosophy

**OberbayernUI** captures the sunlit warmth, craft, and calm airiness of Upper Bavaria (*Oberbayern*) and the Bavarian Alps — pairing **Heinrich Berann** hand-painted alpine panoramas with **Bad Tölz *Lüftlmalerei*** Rococo scrollwork, heavyweight cotton-rag parchment (`#FFFDF8`), warm editorial serifs (`Fraunces`), organic 4-sided watercolor edge fades (zero hard rectangular borders), and authentic Web Audio brass cowbell (*Kuhglocke*) micro-interactions.

## Installation

Install directly from GitHub:

```bash
npm install github:DaveJ91/oberbayern-ui
```

Import the design tokens stylesheet once in your global CSS or app entry:

```ts
import "oberbayern-ui/tokens.css";
```

Load the companion Google Fonts (`Fraunces`, `DM Sans`, `Roboto`, `Roboto Mono`):

```html
<link
  href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,700;1,9..144,500&family=Roboto+Mono:wght@500;600;700&family=Roboto:wght@400;500;700&display=swap"
  rel="stylesheet"
/>
```

## Quick Start

```tsx
"use client";

import { useState } from "react";
import "oberbayern-ui/tokens.css";
import {
  HeimatCard,
  LueftlCartoucheInput,
  CowbellTimer,
  playCowbellSound,
} from "oberbayern-ui";

export function AlpinePrompt() {
  const [answer, setAnswer] = useState("");

  return (
    <HeimatCard
      maibaumSrc="/art/ui/maibaum.webp"
      cowSrc="/art/ui/peeking-cow.webp"
      flowersSrc="/art/ui/flowers-cluster.webp"
      sceneSrc="/art/ui/scene-lakes.webp"
      sceneCaption="Oberbayern-See & Bootshaus"
      onCowClick={() => playCowbellSound()}
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="ob-serif text-2xl font-bold text-[#153B5E]">
          Name a lake in Oberbayern
        </h2>
        <CowbellTimer seconds={25} />
      </div>

      <LueftlCartoucheInput
        value={answer}
        onChange={setAnswer}
        onSubmit={() => playCowbellSound()}
        placeholder="Type an Alpine lake…"
        submitLabel="Prüfen"
      />
    </HeimatCard>
  );
}
```

## Color & Surface Tokens

| Token | CSS Variable | Hex | Role |
|---|---|---|---|
| **Royal Alpine Navy** | `--ob-navy` | `#153B5E` | Primary headers, ceramic buttons, display headlines |
| **Bad Tölz Cobalt** | `--ob-cobalt` | `#2B74A8` | Cartouche frames, Rococo curls, gentian accents |
| **Oberbayern Lake Teal** | `--ob-lake` | `#1F8FA6` | Progress fills, alpine lake glints |
| **Bergwald Spruce** | `--ob-spruce` | `#2C6B43` | Primary CTAs, success states, botanical accents |
| **Gipfelkreuz Antique Gold** | `--ob-gold` | `#D4962A` | Cartouche hairlines, brass cowbells, rare highlights |
| **Bauernhof Larch Timber** | `--ob-timber` | `#9A562E` | Warm earthy accents & metadata pills |
| **Geranium Trail Crimson** | `--ob-crimson` | `#B83B3B` | Active stage wayfinders, streaks, trail markers |
| **Cotton Watercolor Paper** | `--ob-paper` | `#FFFDF8` | Primary card & modal surface (`.ob-heimat-paper`) |
| **Berann Warm Linen** | `--ob-linen` | `#F5F0E6` | Page canvas with subtle *Rauten* weave (`.ob-rauten-canvas`) |
| **Aged Parchment Slab** | `--ob-slab` | `#F2EBD9` | Quiet tonal slabs, KPI tiles, toolbars |

## Included Components & Utilities

| Export | Description |
|---|---|
| `HeimatCard` | Flagship cotton-paper card with 4 Bad Tölz *Lüftlmalerei* corners, optional desktop *Maibaum*, clickable peeking cow, 4-side-faded countryside vignette, and blooming alpine flowers |
| `LueftlCartoucheInput` | Bad Tölz *Lüftlmalerei* cobalt-and-gold double-hairline pill input with symmetrical edelweiss end-flourishes and ceramic Royal Bavarian Navy `"Prüfen →"` Submit button |
| `CountrysideVignette` | Organic 4-sided watercolor edge-faded scenery display with `.ob-animate-scene-bloom` entrance and optional italic postcard caption |
| `CowbellTimer` | Swinging hammered-brass *Kuhglocke* countdown timer (normal, urgent, and *Gemütlich* modes) — click to ring |
| `AlpineHorizonProgress` | Miniature Heinrich Berann layered mountain range progress tracker with summit ridge medallions |
| `HeimatModal` | Warm cotton-parchment dialog with Berann Alpine Navy panoramic header, *Lüftlmalerei* corners, and countryside footer vignette |
| `AlpineButton` | 5 tactile Bavarian button variants (`ceramic`, `spruce`, `linen`, `gold`, `crimson`) |
| `HeimatBadge` | 5 tonal Bavarian pill badges (`navy`, `spruce`, `linen`, `gold`, `crimson`) |
| `LueftlCorner` | Standalone scalable Bad Tölz floral scrollwork SVG (`sm`, `md`, `lg`) |
| `playCowbellSound` / `playAlpineChime` / `playWoodenKnock` | Zero-dependency Web Audio API synthesized brass cowbell, alpine pentatonic chimes, and soft timber feedback |

## Bundled Bavarian Countryside Artwork (`public/art/ui/`)

All 7 watercolor vignettes are pre-feathered on all four edges so they dissolve organically into `#FFFDF8` cotton paper with zero hard borders:

- `scene-lakes.webp` — *Oberbayern-See & Bootshaus*
- `scene-dorf-maibaum.webp` — *Dorf & Maibaum*
- `scene-allgaeu-farm.webp` — *Bauernhof & Heustadl*
- `scene-berghuette.webp` — *Almhütte & Gipfel*
- `scene-woods.webp` — *Bergwald & Stigl*
- `scene-gipfel-alpen.webp` — *Gipfelkreuz & Steinadler*
- `card-meadow.webp` — *Almweide & Kühe*

Plus `maibaum.webp`, `peeking-cow.webp`, `flowers-cluster.webp`, `oberbayern-ui-crest.webp`, and `hero-berann-panorama.jpg`.

## Accessibility & Motion

- All animations (`ob-animate-cowbell`, `ob-animate-maibaum`, `ob-animate-scene-bloom`, `ob-animate-cloud`, `ob-animate-eagle`) automatically disable under `prefers-reduced-motion: reduce`.
- Sentence-case typography throughout, tabular numerals (`font-variant-numeric: tabular-nums`) on all counters/timers, and clean keyboard focus halos.

## Local Development

```bash
npm install
npm test          # Validate design tokens & bundled scenes
npm run build:lib # Compile ESM/CJS + TypeScript declarations into dist/
npm run dev       # Launch interactive showcase on http://localhost:3001
npm run build     # Build library + static showcase export into out/
```

## License

MIT
