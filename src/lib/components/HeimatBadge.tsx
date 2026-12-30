"use client";

import type { ReactNode } from "react";

export type HeimatBadgeTone = "navy" | "spruce" | "linen" | "gold" | "crimson";

export interface HeimatBadgeProps {
  tone?: HeimatBadgeTone;
  children: ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<HeimatBadgeTone, string> = {
  navy: "bg-[#153B5E] text-[#FFFDF8] border-[#153B5E]",
  spruce: "bg-[#EBF5ED] text-[#1D5432] border-[#2C6B43]/35",
  linen: "bg-[#F2EBD9] text-[#153B5E] border-[#C8B99D]",
  gold: "bg-[#FFF7E2] text-[#7C500A] border-[#D4962A]/45",
  crimson: "bg-[#FDF0EE] text-[#B83B3B] border-[#B83B3B]/25",
};

export function HeimatBadge({
  tone = "linen",
  children,
  className = "",
}: HeimatBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border text-xs font-semibold ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
