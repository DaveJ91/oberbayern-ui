"use client";

import type { ReactNode } from "react";

export interface AlpineHorizonProgressProps {
  currentStep: number;
  totalSteps?: number;
  valueLabel: string;
  maxLabel?: string;
  rightPill?: ReactNode;
  footerLabel?: string;
  progressPct?: number;
  className?: string;
}

const PEAK_OFFSETS = [20, 15, 18, 11, 14, 7, 2];

/**
 * Miniature Heinrich Berann layered Alpine horizon progress bar with
 * summit ridge medallions perched along the peaks.
 */
export function AlpineHorizonProgress({
  currentStep,
  totalSteps = 7,
  valueLabel,
  maxLabel,
  rightPill,
  footerLabel,
  progressPct,
  className = "",
}: AlpineHorizonProgressProps) {
  const pct =
    progressPct ??
    Math.min(100, Math.max(0, Math.round((currentStep / totalSteps) * 100)));

  return (
    <div
      className={`rounded-2xl ob-heimat-paper border-2 border-[#C8B99D] px-5 pt-3.5 pb-4 shadow-[0_6px_22px_rgba(21,59,94,0.06)] space-y-3 overflow-hidden ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="ob-mono text-lg sm:text-xl font-bold text-[#153B5E] leading-none">
          {valueLabel}{" "}
          {maxLabel && (
            <span className="text-xs font-medium text-[#6C665A]">
              / {maxLabel}
            </span>
          )}
        </div>
        {rightPill}
      </div>

      <div className="relative pt-1 rounded-xl overflow-hidden bg-gradient-to-b from-[#DCEBF4] via-[#F2F6F4] to-[#E9EFE1] border border-[#D8CCB6]/70">
        <svg
          viewBox="0 0 700 58"
          className="w-full h-14 block select-none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="obFarPeak" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8AA8BE" />
              <stop offset="60%" stopColor="#5D829E" />
              <stop offset="100%" stopColor="#3B6180" />
            </linearGradient>
            <linearGradient id="obSpruceHill" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6CA146" />
              <stop offset="55%" stopColor="#3D7B47" />
              <stop offset="100%" stopColor="#265B3A" />
            </linearGradient>
          </defs>
          <path
            d="M0 58 L0 38 L88 26 L185 33 L292 17 L405 26 L515 11 L615 18 L700 5 L700 58 Z"
            fill="url(#obFarPeak)"
            fillOpacity="0.45"
          />
          <polygon
            points="515,11 495,18 525,16 540,19"
            fill="#FFFDF8"
            fillOpacity="0.9"
          />
          <polygon
            points="700,5 660,12 680,15 700,14"
            fill="#FFFDF8"
            fillOpacity="0.92"
          />
          <path
            d="M0 58 L0 44 L110 34 L215 41 L325 29 L435 37 L545 25 L640 31 L700 22 L700 58 Z"
            fill="url(#obSpruceHill)"
            fillOpacity="0.55"
          />
          <path
            d="M0 40 L95 28 L195 36 L300 20 L405 28 L515 13 L615 19 L700 6"
            fill="none"
            stroke="#D4962A"
            strokeWidth="2.2"
            strokeDasharray="5 4"
            strokeOpacity="0.7"
          />
        </svg>

        <div
          className="absolute inset-0 grid items-center px-1 sm:px-2"
          style={{
            gridTemplateColumns: `repeat(${totalSteps}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: totalSteps }).map((_, idx) => {
            const done = idx < currentStep;
            const isCurrent = idx === currentStep;
            const offset = PEAK_OFFSETS[idx % PEAK_OFFSETS.length];
            return (
              <div
                key={idx}
                className="flex flex-col items-center justify-center"
                style={{ paddingTop: `${offset}px` }}
              >
                <div
                  className={`h-8 w-8 sm:h-9 sm:w-9 rounded-full flex items-center justify-center text-xs ob-mono font-bold transition-all duration-300 shadow-xs ${
                    done
                      ? "bg-[#2C6B43] text-[#FFFDF8] border-2 border-[#FFFDF8]"
                      : isCurrent
                        ? "bg-[#B83B3B] text-white ring-4 ring-[#FFD86B]/60 scale-110"
                        : "bg-[#FFFDF8]/95 text-[#5D564A] border border-[#C8B99D]"
                  }`}
                >
                  {done ? "✓" : idx + 1}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-3 text-[11px] text-[#4E5F6E]">
        <div className="flex-1 h-2 rounded-full bg-[#EFE7D5] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2C6B43] via-[#1F8FA6] to-[#D4962A] transition-all duration-500 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
        {footerLabel && <span className="shrink-0 font-medium">{footerLabel}</span>}
      </div>
    </div>
  );
}
