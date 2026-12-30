"use client";

import { useState } from "react";
import {
  ArrowRight,
  Bell,
  Check,
  Compass,
  Copy,
  Github,
  Mountain,
  Palette,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  AlpineButton,
  AlpineHorizonProgress,
  CowbellTimer,
  HeimatBadge,
  HeimatCard,
  HeimatModal,
  LueftlCartoucheInput,
  LueftlCorner,
  OBERBAYERN_COLORS,
  OBERBAYERN_SCENES,
  OBERBAYERN_TYPOGRAPHY,
  playAlpineChime,
  playCowbellSound,
} from "@/lib";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const asset = (p: string) =>
  `${BASE}${p.startsWith("/") ? p : `/${p}`}`;

const INSTALL_CMD = "npm install github:DaveJ91/oberbayern-ui";

const CODE_SNIPPET = `import "oberbayern-ui/tokens.css";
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
}`;

const WILDLIFE_PLATES = [
  { name: "Spatz", km: "+5 km", src: "/art/badges/spatz.webp", bg: "#EDF4F8", ink: "#153B5E", level: 1 as const },
  { name: "Oachkatzl", km: "+12 km", src: "/art/badges/oachkatzl.webp", bg: "#EBF5ED", ink: "#1D5432", level: 2 as const },
  { name: "Rotfuchs", km: "+20 km", src: "/art/badges/rotfuchs.webp", bg: "#FCF1E8", ink: "#7C3616", level: 3 as const },
  { name: "Mankei", km: "+28 km", src: "/art/badges/mankei.webp", bg: "#E8F4F5", ink: "#125463", level: 4 as const },
  { name: "Gams", km: "+38 km", src: "/art/badges/gams.webp", bg: "#EAEFF5", ink: "#153B5E", level: 5 as const },
  { name: "Steinadler", km: "+50 km", src: "/art/badges/steinadler.webp", bg: "#FFF7E2", ink: "#7C500A", level: 6 as const },
];

export default function ShowcaseApp() {
  const [muted, setMuted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Interactive Playground States
  const [cartoucheValue, setCartoucheValue] = useState("Tegernsee");
  const [selectedSceneIdx, setSelectedSceneIdx] = useState(0);
  const [bellMode, setBellMode] = useState<"normal" | "urgent" | "relaxed">("normal");
  const [cowBounced, setCowBounced] = useState(false);
  const [horizonStep, setHorizonStep] = useState(3);
  const [modalOpen, setModalOpen] = useState(false);
  const [bouncedBadge, setBouncedBadge] = useState<string | null>(null);

  const activeScene = OBERBAYERN_SCENES[selectedSceneIdx];

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((c) => (c === msg ? null : c));
    }, 2800);
  };

  const copyText = async (key: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* ignore */
    }
    setCopiedKey(key);
    notify(`Copied ${label}`);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleCowClick = () => {
    setCowBounced(false);
    window.requestAnimationFrame(() => setCowBounced(true));
    playCowbellSound(muted, false);
    notify("🔔 Kling-Klang! Greetings from Oberbayern! 🐄");
  };

  return (
    <div className="min-h-screen flex flex-col ob-rauten-canvas relative overflow-x-clip">
      {/* Sunlit Heinrich Berann Alpine Horizon Backdrop */}
      <div
        className="pointer-events-none fixed inset-x-0 top-16 h-[500px] z-0 overflow-hidden opacity-32"
        aria-hidden="true"
      >
        <img
          src={asset("/art/hero-berann-panorama.jpg")}
          alt=""
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F5F0E6]/10 via-[#F5F0E6]/58 to-[#F5F0E6]" />
      </div>

      {/* Floating Alpine Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[1400] px-4 py-2.5 rounded-full bg-[#153B5E] text-[#FFFDF8] text-xs font-bold shadow-lg border border-[#FFD86B]/70 ob-animate-card-enter">
          {toast}
        </div>
      )}

      {/* Sticky Cotton-Paper Header with Bad Tölz Lüftlmalerei Crest */}
      <header className="sticky top-0 z-40 bg-[#FFFDF8]/95 backdrop-blur-md border-b border-[#D8CCB6]">
        <div className="max-w-4xl mx-auto px-4 h-[72px] sm:h-[78px] flex items-center justify-between gap-3">
          <a
            href="#top"
            className="flex items-center gap-2.5 group min-w-0 py-1"
            aria-label="OberbayernUI Home"
          >
            <img
              src={asset("/art/ui/oberbayern-ui-crest.webp")}
              alt="OberbayernUI"
              className="h-[54px] sm:h-[62px] w-auto object-contain drop-shadow-[0_1px_1px_rgba(21,59,94,0.12)] group-hover:scale-[1.03] transition-transform"
            />
            <div className="hidden md:flex flex-col justify-center">
              <span className="ob-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#F2EBD9] text-[#9A562E] border border-[#C8B99D] w-fit">
                v1.0 · Design System
              </span>
              <span className="ob-serif text-[11px] text-[#5D6B78] mt-0.5">
                Berann Panorama & Lüftlmalerei
              </span>
            </div>
          </a>

          <nav className="hidden sm:flex items-center gap-1 text-xs font-semibold text-[#153B5E]">
            {[
              ["#palette", "Palette"],
              ["#typography", "Typography"],
              ["#components", "Components"],
              ["#install", "Usage"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="px-3 py-1.5 rounded-lg hover:bg-[#F2EBD9] transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                playCowbellSound(muted, false);
                notify("🔔 Synthesized Alpine Brass Kuhglocke!");
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#D8CCB6] bg-[#FFFDF8] hover:bg-[#F2EBD9] text-xs font-semibold text-[#7C500A] cursor-pointer transition-colors"
              title="Ring Alpine Cowbell"
            >
              <Bell className="h-3.5 w-3.5 text-[#D4962A]" />
              <span className="hidden md:inline">Ring Bell</span>
            </button>

            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="h-8 w-8 rounded-lg border border-[#D8CCB6] bg-[#FFFDF8] hover:bg-[#F2EBD9] text-[#153B5E] inline-flex items-center justify-center cursor-pointer transition-colors"
              aria-label={muted ? "Unmute sound" : "Mute sound"}
            >
              {muted ? (
                <VolumeX className="h-4 w-4 text-[#9A9488]" />
              ) : (
                <Volume2 className="h-4 w-4 text-[#2C6B43]" />
              )}
            </button>

            <a
              href="https://github.com/DaveJ91/oberbayern-ui"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#153B5E] hover:bg-[#1E507D] text-[#FFFDF8] text-xs font-semibold transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </header>

      <main
        id="top"
        className="relative z-10 flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12 sm:space-y-14"
      >
        {/* ============================================================
            HERO — HEINRICH BERANN ALPINE PANORAMA SHOWCASE
           ============================================================ */}
        <div className="relative ob-animate-card-enter">
          <div
            className="hidden lg:block pointer-events-none absolute -left-[96px] top-6 z-20 w-[106px]"
            aria-hidden="true"
          >
            <img
              src={asset("/art/ui/maibaum.webp")}
              alt=""
              className="w-full h-auto max-h-[385px] object-contain drop-shadow-md ob-animate-maibaum"
            />
          </div>

          <section className="rounded-2xl overflow-visible border-2 border-[#C8B99D] ob-heimat-paper shadow-[0_14px_38px_rgba(21,59,94,0.1)] relative">
            <div className="relative aspect-[16/8.6] sm:aspect-[16/7.4] w-full overflow-hidden rounded-t-[14px] bg-[#153B5E]">
              <img
                src={asset("/art/hero-berann-panorama.jpg")}
                alt="Heinrich Berann-style Oberbayern Alpine Panorama"
                className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-[1.02]"
              />
              <svg
                viewBox="0 0 800 180"
                className="pointer-events-none absolute top-0 left-0 right-0 w-full h-32"
                aria-hidden="true"
              >
                <g className="ob-animate-cloud" fill="#FFFDF8" fillOpacity="0.38">
                  <path d="M120 34 C120 26 132 22 141 27 C148 16 168 17 175 27 C185 26 193 33 190 40 L120 40 Z" />
                </g>
                <g className="ob-animate-eagle" fill="#2A1A10" fillOpacity="0.72">
                  <path d="M510 52 Q518 44 526 51 Q534 44 542 52 Q534 49 526 54 Q518 49 510 52 Z" />
                </g>
              </svg>
              <div className="absolute inset-0 bg-gradient-to-t from-[#10283E]/85 via-[#10283E]/18 to-transparent" />

              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <HeimatBadge tone="linen" className="bg-[#FFFDF8]/95 shadow-xs">
                  🏔️ OberbayernUI v1.0
                </HeimatBadge>
                <HeimatBadge tone="navy" className="bg-[#153B5E]/85 border-white/20">
                  React · Tailwind CSS · Zero-Dep Audio
                </HeimatBadge>
              </div>

              <div className="absolute bottom-6 left-5 right-36 sm:right-52 text-[#FFFDF8] space-y-1.5">
                <h1 className="ob-serif text-3xl sm:text-4xl font-bold tracking-tight drop-shadow-xs">
                  Crafted in the spirit of the Bavarian Alps
                </h1>
                <p className="text-xs sm:text-sm text-[#EFE8D8] max-w-xl leading-relaxed">
                  A tactile design language uniting Heinrich Berann alpine panoramas, Bad Tölz
                  Lüftlmalerei scrollwork, cotton-rag parchment, feathered watercolors, and brass
                  cowbell motion.
                </p>
              </div>

              <img
                src={asset("/art/ui/flowers-cluster.webp")}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-3 right-3 sm:right-5 w-32 sm:w-44 h-auto drop-shadow-md z-20"
              />
            </div>

            <button
              type="button"
              onClick={handleCowClick}
              className={`hidden sm:block absolute -right-7 top-[46%] z-30 w-22 h-22 cursor-pointer transition-transform hover:scale-110 hover:-rotate-3 focus:outline-none ${
                cowBounced ? "ob-animate-badge-reveal" : ""
              }`}
              title="🔔 Kling-Klang! Click me!"
              aria-label="Interactive Bavarian cow mascot"
            >
              <img
                src={asset("/art/ui/peeking-cow.webp")}
                alt=""
                className="w-full h-full object-contain drop-shadow-md scale-x-[-1]"
              />
            </button>

            <div className="relative p-5 sm:p-6 overflow-hidden rounded-b-[14px] space-y-5">
              <div className="pointer-events-none absolute bottom-0 left-0 opacity-60">
                <LueftlCorner size="sm" flipY />
              </div>
              <div className="pointer-events-none absolute bottom-0 right-0 opacity-60">
                <LueftlCorner size="sm" flipX flipY />
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => copyText("install", INSTALL_CMD, "install command")}
                  className="flex-1 flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#F2EBD9] border border-[#C8B99D] hover:border-[#2B74A8] text-left cursor-pointer transition-colors"
                >
                  <code className="ob-mono text-xs sm:text-sm font-semibold text-[#153B5E] truncate">
                    {INSTALL_CMD}
                  </code>
                  {copiedKey === "install" ? (
                    <Check className="h-4 w-4 text-[#2C6B43] shrink-0" />
                  ) : (
                    <Copy className="h-4 w-4 text-[#9A562E] shrink-0" />
                  )}
                </button>

                <div className="flex items-center gap-2">
                  <a href="#components">
                    <AlpineButton variant="spruce">
                      Explore Components
                      <ArrowRight className="h-4 w-4" />
                    </AlpineButton>
                  </a>
                  <a
                    href="https://davej91.github.io/stigl/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <AlpineButton variant="linen">Live in Stigl ↗</AlpineButton>
                  </a>
                </div>
              </div>

              {/* Musical Wildlife Plate Preview */}
              <div className="relative z-10 pt-4 border-t border-[#E6DEC8]">
                <div className="flex items-center justify-between text-xs font-semibold text-[#5D6B78] mb-3">
                  <span>Collectible Alpine Wildlife Plates & Pentatonic Chimes</span>
                  <span className="text-[#9A562E]">Tap any animal to preview sound</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  {WILDLIFE_PLATES.map((w) => (
                    <button
                      key={w.name}
                      type="button"
                      onClick={() => {
                        setBouncedBadge(null);
                        window.requestAnimationFrame(() => setBouncedBadge(w.name));
                        playAlpineChime(w.level, muted);
                      }}
                      className={`flex flex-col items-center rounded-xl p-2.5 border border-[#D8CCB6] hover:-translate-y-1.5 hover:shadow-sm transition-all cursor-pointer ${
                        bouncedBadge === w.name ? "ob-animate-badge-reveal" : ""
                      }`}
                      style={{ backgroundColor: w.bg }}
                    >
                      <img
                        src={asset(w.src)}
                        alt={w.name}
                        className="w-12 h-12 object-contain"
                      />
                      <span
                        className="ob-serif text-[11px] font-bold mt-1"
                        style={{ color: w.ink }}
                      >
                        {w.name}
                      </span>
                      <span className="ob-mono text-[10px] text-[#5D6B78]">{w.km}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ============================================================
            SECTION 1 — COLOR & COTTON-PAPER TEXTURE TOKENS
           ============================================================ */}
        <section id="palette" className="scroll-mt-24 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <HeimatBadge tone="gold" className="mb-2">
                <Palette className="h-3.5 w-3.5" />
                Color & Surface System
              </HeimatBadge>
              <h2 className="ob-serif text-2xl sm:text-3xl font-bold text-[#153B5E]">
                Alpine Mineral & Parchment Tokens
              </h2>
            </div>
            <span className="text-xs text-[#5D6B78]">
              Click any swatch to copy its hex value
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {OBERBAYERN_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => copyText(c.id, c.hex, `${c.name} (${c.hex})`)}
                className="group text-left rounded-2xl ob-heimat-paper border border-[#C8B99D] overflow-hidden shadow-xs hover:-translate-y-1 transition-transform cursor-pointer"
              >
                <div
                  className="h-20 w-full p-2.5 flex items-end justify-between border-b border-[#D8CCB6]/50"
                  style={{ backgroundColor: c.hex, color: c.inkHex }}
                >
                  <span className="ob-mono text-xs font-bold">{c.hex}</span>
                  {copiedKey === c.id ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 opacity-0 group-hover:opacity-80 transition-opacity" />
                  )}
                </div>
                <div className="p-3 space-y-0.5">
                  <div className="ob-serif text-xs font-bold text-[#153B5E] leading-tight">
                    {c.name}
                  </div>
                  <div className="ob-mono text-[10px] text-[#9A562E]">
                    {c.cssVar}
                  </div>
                  <div className="text-[11px] text-[#5D6B78] leading-snug pt-0.5">
                    {c.bavarianRef}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ============================================================
            SECTION 2 — TYPOGRAPHY SPECIMEN
           ============================================================ */}
        <section id="typography" className="scroll-mt-24 space-y-5">
          <div>
            <HeimatBadge tone="linen" className="mb-2">
              Typography
            </HeimatBadge>
            <h2 className="ob-serif text-2xl sm:text-3xl font-bold text-[#153B5E]">
              Warm Bavarian Editorial Serif + Tabular Numerals
            </h2>
          </div>

          <div className="rounded-2xl ob-heimat-paper border-2 border-[#C8B99D] p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#9A562E] ob-mono">
                {OBERBAYERN_TYPOGRAPHY.serif.family} · Display & Answers
              </div>
              <div className="ob-serif text-3xl sm:text-4xl font-bold text-[#153B5E] leading-tight">
                Servus aus Oberbayern!
              </div>
              <div className="ob-serif italic text-base text-[#7C6F5B]">
                ✦ Oberbayern-See, Zugspitze & Tegernsee
              </div>
              <p className="text-xs text-[#5D6B78] leading-relaxed">
                {OBERBAYERN_TYPOGRAPHY.serif.role}. Sentence case throughout — never shouty
                ALL-CAPS.
              </p>
            </div>

            <div className="space-y-4 border-t md:border-t-0 md:border-l border-[#E6DEC8] pt-5 md:pt-0 md:pl-6">
              <div>
                <div className="text-xs font-semibold text-[#2C6B43] ob-mono mb-1">
                  {OBERBAYERN_TYPOGRAPHY.sans.family} · Body Copy
                </div>
                <p className="text-sm text-[#162C42] leading-relaxed">
                  Clean, breathable UI prose with warm Prussian ink (#162C42) on heavyweight
                  cotton-rag parchment (#FFFDF8).
                </p>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#2B74A8] ob-mono mb-1">
                  {OBERBAYERN_TYPOGRAPHY.mono.family} · Tabular Metrics
                </div>
                <div className="ob-mono text-2xl font-bold text-[#153B5E] tracking-tight">
                  25s · 350 km · 2.962 m
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 3 — INTERACTIVE FLAGSHIP HEIMAT CARD, CARTOUCHE & 7 SCENES
           ============================================================ */}
        <section id="components" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <HeimatBadge tone="spruce" className="mb-2">
                <Sparkles className="h-3.5 w-3.5" />
                Live Interactive Playground
              </HeimatBadge>
              <h2 className="ob-serif text-2xl sm:text-3xl font-bold text-[#153B5E]">
                HeimatCard, Lüftlmalerei Cartouche & 7 Watercolor Scenes
              </h2>
            </div>

            {/* Timer Mode Switcher */}
            <div className="inline-flex rounded-xl border border-[#C8B99D] bg-[#F2EBD9] p-1 text-xs font-semibold">
              {(
                [
                  ["normal", "25s Bell"],
                  ["urgent", "4s Urgent"],
                  ["relaxed", "Gemütlich"],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setBellMode(mode)}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${
                    bellMode === mode
                      ? "bg-[#153B5E] text-[#FFFDF8]"
                      : "text-[#153B5E] hover:bg-[#FFFDF8]/70"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* 7-Scene Selector Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {OBERBAYERN_SCENES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedSceneIdx(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-all ${
                  selectedSceneIdx === idx
                    ? "bg-[#153B5E] text-[#FFFDF8] border-[#153B5E] shadow-xs"
                    : "bg-[#FFFDF8] text-[#153B5E] border-[#C8B99D] hover:bg-[#F2EBD9]"
                }`}
              >
                {s.labelDe}
              </button>
            ))}
          </div>

          {/* Live Flagship HeimatCard */}
          <div className="pb-6">
            <HeimatCard
              maibaumSrc={asset("/art/ui/maibaum.webp")}
              cowSrc={asset("/art/ui/peeking-cow.webp")}
              flowersSrc={asset("/art/ui/flowers-cluster.webp")}
              sceneSrc={asset(activeScene.src)}
              sceneAlt={activeScene.labelEn}
              sceneCaption={activeScene.labelDe}
              onCowClick={handleCowClick}
              cowBounced={cowBounced}
            >
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <HeimatBadge tone="navy">HeimatCard</HeimatBadge>
                      <HeimatBadge tone="spruce">{activeScene.labelEn}</HeimatBadge>
                    </div>
                    <h3 className="ob-serif text-2xl sm:text-[26px] font-bold text-[#153B5E] leading-snug">
                      Every illustration melts organically into cotton-rag paper
                    </h3>
                  </div>

                  <CowbellTimer
                    seconds={bellMode === "urgent" ? 4 : 25}
                    urgent={bellMode === "urgent"}
                    relaxed={bellMode === "relaxed"}
                    muted={muted}
                    onRing={() => notify("🔔 Kling-Klang! Brass Kuhglocke rung!")}
                  />
                </div>

                <LueftlCartoucheInput
                  value={cartoucheValue}
                  onChange={setCartoucheValue}
                  onSubmit={() => {
                    playAlpineChime(6, muted);
                    notify(`🦅 Submitted "${cartoucheValue || "Tegernsee"}" via Lüftlmalerei Cartouche!`);
                  }}
                  placeholder="Type a Bavarian lake or peak…"
                  submitLabel="Prüfen"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5D6B78] px-1 sm:px-3">
                  <span>{activeScene.subject}</span>
                  <span className="text-[#9A562E] font-medium">
                    Try clicking the cowbell or peeking cow!
                  </span>
                </div>
              </div>
            </HeimatCard>
          </div>
        </section>

        {/* ============================================================
            SECTION 4 — BUTTONS, BADGES, HORIZON PROGRESS & MODAL
           ============================================================ */}
        <section className="space-y-6">
          <h2 className="ob-serif text-2xl sm:text-3xl font-bold text-[#153B5E]">
            Controls, Alpine Horizon Progress & Modals
          </h2>

          {/* Interactive AlpineHorizonProgress */}
          <div className="space-y-3">
            <AlpineHorizonProgress
              currentStep={horizonStep}
              totalSteps={7}
              valueLabel={`${horizonStep * 50} km`}
              maxLabel="350 km"
              rightPill={
                <HeimatBadge tone={horizonStep >= 5 ? "spruce" : "linen"}>
                  <Mountain className="h-3.5 w-3.5" />
                  {horizonStep >= 7 ? "Zugspitze Reached!" : `Stage ${horizonStep + 1} of 7`}
                </HeimatBadge>
              }
              footerLabel={`Next milestone in ${Math.max(0, 350 - horizonStep * 50)} km`}
            />
            <div className="flex items-center justify-end gap-2">
              <AlpineButton
                variant="linen"
                size="sm"
                disabled={horizonStep <= 0}
                onClick={() => setHorizonStep((s) => Math.max(0, s - 1))}
              >
                − Prev Stage
              </AlpineButton>
              <AlpineButton
                variant="spruce"
                size="sm"
                disabled={horizonStep >= 7}
                onClick={() => {
                  setHorizonStep((s) => Math.min(7, s + 1));
                  playAlpineChime(4, muted);
                }}
              >
                + Next Stage
              </AlpineButton>
            </div>
          </div>

          {/* Buttons + Badges + Modal Launcher Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl ob-heimat-paper border-2 border-[#C8B99D] p-6 space-y-4">
              <div className="ob-serif font-bold text-base text-[#153B5E]">
                AlpineButton Variants
              </div>
              <div className="flex flex-wrap gap-2.5">
                <AlpineButton variant="ceramic" onClick={() => playAlpineChime(5, muted)}>
                  Ceramic Navy
                  <ArrowRight className="h-4 w-4 text-[#F3D283]" />
                </AlpineButton>
                <AlpineButton variant="spruce" onClick={() => playAlpineChime(3, muted)}>
                  Bergwald Spruce
                </AlpineButton>
                <AlpineButton variant="linen" onClick={() => playAlpineChime(2, muted)}>
                  Aged Linen
                </AlpineButton>
                <AlpineButton variant="gold" onClick={() => playCowbellSound(muted, true)}>
                  Gipfel Gold
                </AlpineButton>
                <AlpineButton variant="crimson" onClick={() => playAlpineChime(1, muted)}>
                  Trail Crimson
                </AlpineButton>
              </div>
            </div>

            <div className="rounded-2xl ob-heimat-paper border-2 border-[#C8B99D] p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="ob-serif font-bold text-base text-[#153B5E]">
                  HeimatBadge & HeimatModal
                </div>
                <div className="flex flex-wrap gap-2">
                  <HeimatBadge tone="navy">Royal Navy</HeimatBadge>
                  <HeimatBadge tone="spruce">Bergwald Spruce</HeimatBadge>
                  <HeimatBadge tone="linen">Warm Parchment</HeimatBadge>
                  <HeimatBadge tone="gold">Gipfel Gold</HeimatBadge>
                  <HeimatBadge tone="crimson">Geranium Trail</HeimatBadge>
                </div>
              </div>
              <div>
                <AlpineButton
                  variant="ceramic"
                  onClick={() => {
                    playAlpineChime(5, muted);
                    setModalOpen(true);
                  }}
                >
                  <Compass className="h-4 w-4 text-[#FFD86B]" />
                  Preview HeimatModal
                </AlpineButton>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 5 — QUICK START CODE
           ============================================================ */}
        <section id="install" className="scroll-mt-24 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="ob-serif text-2xl sm:text-3xl font-bold text-[#153B5E]">
              Quick Start
            </h2>
            <AlpineButton
              variant="linen"
              size="sm"
              onClick={() => copyText("code", CODE_SNIPPET, "React snippet")}
            >
              {copiedKey === "code" ? (
                <Check className="h-3.5 w-3.5 text-[#2C6B43]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              Copy TSX
            </AlpineButton>
          </div>

          <pre className="rounded-2xl bg-[#153B5E] text-[#FFFDF8] border-2 border-[#C8B99D] p-5 sm:p-6 overflow-x-auto ob-mono text-xs sm:text-[13px] leading-relaxed shadow-md">
            <code>{CODE_SNIPPET}</code>
          </pre>
        </section>

        {/* Footer */}
        <footer className="pt-4 pb-8 text-center text-xs text-[#5D6B78] space-y-1">
          <div className="ob-serif font-semibold text-[#153B5E]">
            OberbayernUI · Handcrafted Alpine Design Language
          </div>
          <div>
            Born from{" "}
            <a
              href="https://davej91.github.io/stigl/"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-[#C8B99D] hover:text-[#153B5E]"
            >
              Stigl
            </a>{" "}
            · Open Source (MIT)
          </div>
        </footer>
      </main>

      {/* Live HeimatModal Demo */}
      <HeimatModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Gipfelbuch — HeimatModal"
        icon={<Mountain className="h-4 w-4 text-[#FFD86B]" />}
        headerBackdropSrc={asset("/art/hero-berann-panorama.jpg")}
        footerSceneSrc={asset("/art/ui/scene-gipfel-alpen.webp")}
        footerCaption="Gipfelkreuz & Steinadler"
      >
        <div className="space-y-4 text-sm text-[#162C42]">
          <p className="leading-relaxed text-[#4E5F6E]">
            Every <code className="ob-mono text-xs bg-[#F2EBD9] px-1.5 py-0.5 rounded">HeimatModal</code>{" "}
            pairs a Heinrich Berann Alpine Navy panoramic header with Bad Tölz Lüftlmalerei
            corners, cotton-rag parchment texture, and a 4-side-faded countryside watercolor footer.
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-xl bg-[#F6F1E4] border border-[#D8CCB6] p-3 text-center">
              <div className="ob-mono text-lg font-bold text-[#153B5E]">10</div>
              <div className="text-[11px] text-[#5D6B78]">Color Tokens</div>
            </div>
            <div className="rounded-xl bg-[#EBF5ED] border border-[#2C6B43]/25 p-3 text-center">
              <div className="ob-mono text-lg font-bold text-[#2C6B43]">7</div>
              <div className="text-[11px] text-[#1D5432]">Painted Scenes</div>
            </div>
            <div className="rounded-xl bg-[#FFF7E2] border border-[#D4962A]/35 p-3 text-center">
              <div className="ob-mono text-lg font-bold text-[#7C500A]">0</div>
              <div className="text-[11px] text-[#7C500A]">Hard Borders</div>
            </div>
          </div>
          <AlpineButton
            variant="spruce"
            className="w-full"
            onClick={() => setModalOpen(false)}
          >
            Schließen
          </AlpineButton>
        </div>
      </HeimatModal>
    </div>
  );
}
