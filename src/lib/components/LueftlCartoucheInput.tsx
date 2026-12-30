"use client";

import type { FormEvent, RefObject } from "react";
import { ArrowRight } from "lucide-react";

export interface LueftlCartoucheInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  submitLabel?: string;
  inputRef?: RefObject<HTMLInputElement | null>;
  disabled?: boolean;
  className?: string;
}

function CartoucheEndFlourish({ flipX = false }: { flipX?: boolean }) {
  return (
    <svg
      viewBox="0 0 46 84"
      className="hidden sm:block w-8 h-15 shrink-0 pointer-events-none select-none transition-transform duration-300 group-focus-within/cartouche:scale-105"
      style={flipX ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      <path
        d="M42 22 C37 9 27 4 23 11 C20 15 25 19 29 15"
        fill="none"
        stroke="#C89B3C"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M41 28 C33 17 24 19 21 26"
        fill="none"
        stroke="#3B6F9F"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M42 62 C37 75 27 80 23 73 C20 69 25 65 29 69"
        fill="none"
        stroke="#C89B3C"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M41 56 C33 67 24 65 21 58"
        fill="none"
        stroke="#3B6F9F"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M27 32 Q19 25 14 27 Q18 33 27 32 Z" fill="#6F8C63" />
      <path d="M27 52 Q19 59 14 57 Q18 51 27 52 Z" fill="#6F8C63" />
      <ellipse
        cx="14"
        cy="24"
        rx="2.8"
        ry="4.5"
        fill="#FFFDF8"
        stroke="#9B917E"
        strokeWidth="0.7"
        transform="rotate(-24 14 24)"
      />
      <ellipse
        cx="14"
        cy="60"
        rx="2.8"
        ry="4.5"
        fill="#FFFDF8"
        stroke="#9B917E"
        strokeWidth="0.7"
        transform="rotate(24 14 60)"
      />
      <g className="ob-animate-edelweiss-breathe" style={{ transformOrigin: "15px 42px" }}>
        <g transform="translate(15 42)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-6.2"
              rx="2.1"
              ry="5"
              fill="#FFFDF8"
              stroke="#9B917E"
              strokeWidth="0.7"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle
            cx="0"
            cy="0"
            r="2.9"
            fill="#E6B234"
            stroke="#9A6814"
            strokeWidth="0.7"
          />
        </g>
      </g>
    </svg>
  );
}

/**
 * Bad Tölz Lüftlmalerei Painted Cartouche Input & Ceramic Royal Bavarian Navy Submit Pill.
 */
export function LueftlCartoucheInput({
  value,
  onChange,
  onSubmit,
  placeholder = "Seltene Antwort eintippen…",
  submitLabel = "Prüfen",
  inputRef,
  disabled = false,
  className = "",
}: LueftlCartoucheInputProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!disabled) onSubmit?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`group/cartouche flex items-center justify-center gap-0.5 sm:gap-1 py-1 ${className}`}
    >
      <CartoucheEndFlourish />

      <div className="ob-cartouche-bar flex-1 min-w-0">
        <div className="ob-cartouche-inner flex items-center gap-2 pl-4 sm:pl-6 pr-1.5 py-1.5">
          <input
            ref={inputRef}
            type="text"
            value={value}
            disabled={disabled}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            className="flex-1 min-w-0 bg-transparent py-2 sm:py-2.5 ob-serif text-lg sm:text-xl font-semibold text-[#153B5E] placeholder:text-[#988F80] placeholder:font-normal focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={disabled}
            className="group/btn ob-ceramic-btn px-4 sm:px-6 py-2.5 sm:py-3 rounded-full ob-serif font-bold text-sm sm:text-base inline-flex items-center gap-1.5 cursor-pointer shrink-0 disabled:opacity-50"
          >
            <span>{submitLabel}</span>
            <ArrowRight className="h-4 w-4 text-[#F3D283] transition-transform duration-200 group-hover/btn:translate-x-0.5" />
          </button>
        </div>
      </div>

      <CartoucheEndFlourish flipX />
    </form>
  );
}
