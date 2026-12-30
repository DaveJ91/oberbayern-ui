"use client";

import type { ReactNode } from "react";
import { Mountain } from "lucide-react";
import { LueftlCorner } from "./LueftlCorner";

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

/**
 * Cohesive OberbayernUI Journey Stepper framed in cotton-rag parchment,
 * Bad Tölz Lüftlmalerei corners, cobalt-and-gold distance cartouche, and
 * ceramic Royal Bavarian Navy active medallion.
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
  const trackPct =
    totalSteps > 1
      ? Math.min(100, Math.max(0, (currentStep / (totalSteps - 1)) * 100))
      : 0;

  return (
    <section
      className={`relative rounded-2xl ob-heimat-paper border-2 border-[#C8B99D] shadow-[0_8px_26px_rgba(21,59,94,0.07)] overflow-hidden ${className}`}
    >
      <div className="pointer-events-none absolute top-0 left-0 z-10 opacity-85">
        <LueftlCorner size="sm" />
      </div>
      <div className="pointer-events-none absolute top-0 right-0 z-10 opacity-85">
        <LueftlCorner size="sm" flipX />
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 z-10 opacity-65">
        <LueftlCorner size="sm" flipY />
      </div>
      <div className="pointer-events-none absolute bottom-0 right-0 z-10 opacity-65">
        <LueftlCorner size="sm" flipX flipY />
      </div>

      <svg
        viewBox="0 0 900 72"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-16 opacity-[0.16] select-none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="obLibMistPeaks" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2B74A8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFDF8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 72 L0 48 L95 28 L190 42 L310 18 L430 36 L555 12 L680 30 L795 16 L900 34 L900 72 Z"
          fill="url(#obLibMistPeaks)"
        />
      </svg>

      <div className="relative z-20 px-7 sm:px-11 py-4 sm:py-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-b from-[#FFFEFB] to-[#FBF6EA] border border-[#C9A456] ring-2 ring-[#3B6F9F]/20 shadow-xs">
            <Mountain className="h-3.5 w-3.5 text-[#2C6B43]" />
            <span className="ob-mono text-base sm:text-lg font-bold text-[#153B5E] leading-none">
              {valueLabel}
            </span>
            {maxLabel && (
              <span className="ob-mono text-xs font-medium text-[#7C7160] leading-none">
                / {maxLabel}
              </span>
            )}
          </div>
          {rightPill}
        </div>

        <div className="relative pt-1 pb-0.5">
          <div
            className="absolute top-[22px] sm:top-[24px] left-[7%] right-[7%] h-[3px] rounded-full bg-[#E6DBC4] overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2C6B43] via-[#2B74A8] to-[#D4962A] transition-[width] duration-500 ease-[cubic-bezier(0.05,0.7,0.1,1)]"
              style={{ width: `${trackPct}%` }}
            />
          </div>

          <div
            className="relative z-10 grid items-start"
            style={{
              gridTemplateColumns: `repeat(${totalSteps}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: totalSteps }).map((_, idx) => {
              const done = idx < currentStep;
              const isCurrent = idx === currentStep;
              return (
                <div
                  key={idx}
                  className="flex flex-col items-center gap-1.5"
                >
                  <div
                    className={`h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center text-xs ob-serif font-bold transition-[transform,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                      done
                        ? "bg-[#EBF5ED] text-[#1D5432] border-2 border-[#C9A456] shadow-xs"
                        : isCurrent
                          ? "bg-gradient-to-b from-[#1D4E7A] to-[#153B5E] text-[#FFFDF8] border-2 border-[#C9A456] ring-4 ring-[#FFD86B]/45 scale-110 shadow-sm"
                          : "bg-[#FFFDF8] text-[#7A6F5E] border-[1.5px] border-[#C8B99D]"
                    }`}
                  >
                    {done ? "✓" : idx + 1}
                  </div>
                  <span
                    className={`ob-mono text-[10px] sm:text-[11px] leading-none ${
                      done
                        ? "font-bold text-[#2C6B43]"
                        : isCurrent
                          ? "font-bold text-[#153B5E]"
                          : "text-[#9A9080]"
                    }`}
                  >
                    St. {idx + 1}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1 border-t border-[#EAE1CE]/80 text-[11px]">
          <div className="flex items-center gap-2 text-[#5D6B78]">
            <span className="ob-mono font-semibold text-[#153B5E]">{pct}%</span>
            <div className="w-24 sm:w-36 h-1.5 rounded-full bg-[#EFE7D5] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2C6B43] via-[#2B74A8] to-[#D4962A] transition-[width] duration-500 ease-[cubic-bezier(0.05,0.7,0.1,1)]"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
          {footerLabel && (
            <span className="ob-serif italic text-[#7C6F5B] truncate">
              ✦ {footerLabel}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
