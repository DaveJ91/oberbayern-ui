"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

export type AlpineButtonVariant =
  | "ceramic"
  | "spruce"
  | "linen"
  | "gold"
  | "crimson";

export interface AlpineButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: AlpineButtonVariant;
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

const VARIANT_CLASSES: Record<AlpineButtonVariant, string> = {
  ceramic: "ob-ceramic-btn rounded-full",
  spruce:
    "rounded-xl bg-[#2C6B43] hover:bg-[#235736] text-[#FFFDF8] border border-[#1E4F30]/40 shadow-xs ob-btn-tactile",
  linen:
    "rounded-xl bg-[#F2EBD9] hover:bg-[#E8DEC5] text-[#153B5E] border border-[#C8B99D] ob-btn-tactile",
  gold:
    "rounded-xl bg-[#FFD86B] hover:bg-[#F5C53A] text-[#153B5E] border border-[#D4962A]/60 shadow-xs ob-btn-tactile",
  crimson:
    "rounded-xl bg-[#B83B3B] hover:bg-[#9C2F2F] text-[#FFFDF8] border border-[#7A2229]/40 shadow-xs ob-btn-tactile",
};

const SIZE_CLASSES: Record<"sm" | "md" | "lg", string> = {
  sm: "px-3.5 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export function AlpineButton({
  variant = "spruce",
  size = "md",
  className = "",
  children,
  ...rest
}: AlpineButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 ob-serif font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
