export interface ColorToken {
  id: string;
  name: string;
  bavarianRef: string;
  hex: string;
  cssVar: string;
  role: string;
  inkHex: string;
}

export const OBERBAYERN_COLORS: ColorToken[] = [
  {
    id: "navy",
    name: "Royal Alpine Navy",
    bavarianRef: "Königsblau",
    hex: "#153B5E",
    cssVar: "--ob-navy",
    role: "Primary headers, ceramic buttons, display headlines",
    inkHex: "#FFFDF8",
  },
  {
    id: "cobalt",
    name: "Bad Tölz Cobalt",
    bavarianRef: "Lüftlmalerei-Kobalt",
    hex: "#2B74A8",
    cssVar: "--ob-cobalt",
    role: "Cartouche frames, Rococo curls, gentian accents",
    inkHex: "#FFFDF8",
  },
  {
    id: "lake",
    name: "Oberbayern Lake Teal",
    bavarianRef: "Tegernsee-Türkis",
    hex: "#1F8FA6",
    cssVar: "--ob-lake",
    role: "Progress fills, alpine water glints, mid-tier accents",
    inkHex: "#FFFDF8",
  },
  {
    id: "spruce",
    name: "Bergwald Spruce",
    bavarianRef: "Fichtengrün",
    hex: "#2C6B43",
    cssVar: "--ob-spruce",
    role: "Primary CTAs, success states, botanical foliage",
    inkHex: "#FFFDF8",
  },
  {
    id: "gold",
    name: "Gipfelkreuz Antique Gold",
    bavarianRef: "Alpengold",
    hex: "#D4962A",
    cssVar: "--ob-gold",
    role: "Cartouche hairlines, brass cowbells, rare highlights",
    inkHex: "#162C42",
  },
  {
    id: "timber",
    name: "Bauernhof Larch Timber",
    bavarianRef: "Lärchenholz",
    hex: "#9A562E",
    cssVar: "--ob-timber",
    role: "Warm wood craft badges, subtle earthy secondary accents",
    inkHex: "#FFFDF8",
  },
  {
    id: "crimson",
    name: "Geranium Trail Crimson",
    bavarianRef: "Geranienrot",
    hex: "#B83B3B",
    cssVar: "--ob-crimson",
    role: "Active stage wayfinders, streaks, alpine trail markers",
    inkHex: "#FFFDF8",
  },
  {
    id: "paper",
    name: "Cotton Watercolor Paper",
    bavarianRef: "Büttenpapier",
    hex: "#FFFDF8",
    cssVar: "--ob-paper",
    role: "Primary Heimat card & modal surface with paper grain",
    inkHex: "#162C42",
  },
  {
    id: "linen",
    name: "Berann Warm Linen",
    bavarianRef: "Alpenleinen",
    hex: "#F5F0E6",
    cssVar: "--ob-linen",
    role: "Page canvas with subtle Bavarian Rauten lozenge weave",
    inkHex: "#162C42",
  },
  {
    id: "slab",
    name: "Aged Parchment Slab",
    bavarianRef: "Pergament",
    hex: "#F2EBD9",
    cssVar: "--ob-slab",
    role: "Quiet tonal containers, KPI slabs, map toolbars",
    inkHex: "#162C42",
  },
];

export interface CountrysideSceneToken {
  id: string;
  src: string;
  labelDe: string;
  labelEn: string;
  subject: string;
}

export const OBERBAYERN_SCENES: CountrysideSceneToken[] = [
  {
    id: "lakes",
    src: "/art/ui/scene-lakes.webp",
    labelDe: "Oberbayern-See & Bootshaus",
    labelEn: "Oberbayern Lake & Boathouse",
    subject: "Turquoise lake, timber boathouse, pier, sailboat & wildflowers",
  },
  {
    id: "dorf",
    src: "/art/ui/scene-dorf-maibaum.webp",
    labelDe: "Dorf & Maibaum",
    labelEn: "Bavarian Village & Maibaum",
    subject: "Onion-dome church, blue-white Maibaum, Wirtshaus & chestnut trees",
  },
  {
    id: "farm",
    src: "/art/ui/scene-allgaeu-farm.webp",
    labelDe: "Bauernhof & Heustadl",
    labelEn: "Allgäu Farmhouse & Cows",
    subject: "Shingled timber Bauernhof, hay barn, wooden Brunnen & grazing cows",
  },
  {
    id: "berghuette",
    src: "/art/ui/scene-berghuette.webp",
    labelDe: "Almhütte & Gipfel",
    labelEn: "Alpine Berghütte",
    subject: "Timber Berghütte with smoking chimney, grazing cow & snowy peaks",
  },
  {
    id: "woods",
    src: "/art/ui/scene-woods.webp",
    labelDe: "Bergwald & Stigl",
    labelEn: "Spruce Woods & Wooden Stigl",
    subject: "Mossy Bavarian spruce forest, wooden Stigl stile, red squirrel & ferns",
  },
  {
    id: "gipfel",
    src: "/art/ui/scene-gipfel-alpen.webp",
    labelDe: "Gipfelkreuz & Steinadler",
    labelEn: "Alpine Summit & Golden Eagle",
    subject: "Weathered summit cross, blue gentians, edelweiss & soaring eagle",
  },
  {
    id: "meadow",
    src: "/art/ui/card-meadow.webp",
    labelDe: "Almweide & Kühe",
    labelEn: "Alpine Pasture & Cows",
    subject: "Grazing Simmental cows, split-rail fence, geraniums & timber barn",
  },
];

export const OBERBAYERN_TYPOGRAPHY = {
  serif: {
    family: "Fraunces",
    role: "Headlines, modal titles, cartouche input text, alpine captions",
    weights: [600, 700],
  },
  display: {
    family: "DM Sans",
    role: "Section subheads, navigation controls, chips",
    weights: [500, 600, 700],
  },
  sans: {
    family: "Roboto",
    role: "Body copy, helper captions, metadata",
    weights: [400, 500, 700],
  },
  mono: {
    family: "Roboto Mono",
    role: "Tabular numerals, distances, countdown cowbell timers, code",
    weights: [500, 600, 700],
  },
} as const;
