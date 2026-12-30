"use client";

import { useState } from "react";
import { playCowbellSound } from "../sound";

export interface CowbellTimerProps {
  seconds: number;
  urgent?: boolean;
  relaxed?: boolean;
  relaxedLabel?: string;
  muted?: boolean;
  onRing?: () => void;
  className?: string;
}

/**
 * Interactive swinging hammered-brass Alpine cowbell (Kuhglocke) timer.
 * Click to swing and ring an authentic synthesized Web Audio brass cowbell.
 */
export function CowbellTimer({
  seconds,
  urgent = false,
  relaxed = false,
  relaxedLabel = "Gemütlich",
  muted = false,
  onRing,
  className = "",
}: CowbellTimerProps) {
  const [isRinging, setIsRinging] = useState(false);

  const handleClick = () => {
    setIsRinging(false);
    window.requestAnimationFrame(() => setIsRinging(true));
    playCowbellSound(muted, false);
    onRing?.();
  };

  if (relaxed) {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EBF5ED] border border-[#2C6B43]/35 text-[#1D5432] text-xs font-bold shadow-xs shrink-0 hover:bg-[#DFF0E3] transition-colors cursor-pointer ${className}`}
        title="🔔 Kling-Klang!"
      >
        <span>🌿</span>
        <span>{relaxedLabel}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      onAnimationEnd={() => setIsRinging(false)}
      className={`relative w-16 h-18 shrink-0 flex flex-col items-center justify-start select-none cursor-pointer focus:outline-none hover:scale-105 transition-transform ${
        urgent
          ? "ob-animate-cowbell-urgent"
          : isRinging
            ? "ob-animate-cowbell-ring"
            : "ob-animate-cowbell"
      } ${className}`}
      title={`${seconds}s · 🔔`}
      aria-label={`Cowbell timer ${seconds} seconds — click to ring`}
    >
      <svg viewBox="0 0 64 74" className="w-full h-full drop-shadow-sm">
        <defs>
          <linearGradient id="obBrassBell" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={urgent ? "#FFD37A" : "#FFF1B8"} />
            <stop offset="48%" stopColor={urgent ? "#E06D3B" : "#D4962A"} />
            <stop offset="100%" stopColor={urgent ? "#9E2A2B" : "#8A5912"} />
          </linearGradient>
        </defs>
        <rect
          x="24"
          y="0"
          width="16"
          height="17"
          rx="3"
          fill="#8C4F26"
          stroke="#532B10"
          strokeWidth="1.6"
        />
        <line
          x1="27"
          y1="3"
          x2="27"
          y2="14"
          stroke="#F6DEC0"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <line
          x1="37"
          y1="3"
          x2="37"
          y2="14"
          stroke="#F6DEC0"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <rect
          x="22"
          y="13"
          width="20"
          height="7"
          rx="3"
          fill="#D4962A"
          stroke="#6E440C"
          strokeWidth="1.4"
        />
        <path
          d="M17 22 Q32 17 47 22 L54 55 Q32 63 10 55 Z"
          fill="url(#obBrassBell)"
          stroke={urgent ? "#7A1C1C" : "#6E440C"}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <ellipse
          cx="32"
          cy="56"
          rx="20"
          ry="5"
          fill="#5A390E"
          fillOpacity="0.45"
        />
        <circle
          cx="32"
          cy="63"
          r="4.8"
          fill="#8A5912"
          stroke="#4D2E06"
          strokeWidth="1.4"
        />
        <path
          d="M21 26 L17 49"
          stroke="#FFFDF8"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />
      </svg>
      <span
        className={`absolute top-[29px] ob-mono text-sm font-extrabold tracking-tight ${
          urgent ? "text-white drop-shadow-xs" : "text-[#2D1A06]"
        }`}
      >
        {seconds}s
      </span>
    </button>
  );
}
