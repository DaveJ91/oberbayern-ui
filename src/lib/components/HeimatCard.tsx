"use client";

import type { ReactNode } from "react";
import { LueftlCorner } from "./LueftlCorner";
import { CountrysideVignette } from "./CountrysideVignette";

export interface HeimatCardProps {
  children: ReactNode;
  highlighted?: boolean;
  showCorners?: boolean;
  maibaumSrc?: string;
  cowSrc?: string;
  flowersSrc?: string;
  sceneSrc?: string;
  sceneAlt?: string;
  sceneCaption?: string;
  accentBorderColor?: string;
  onCowClick?: () => void;
  cowBounced?: boolean;
  className?: string;
}

/**
 * Flagship OberbayernUI cotton-rag parchment card with four Bad Tölz
 * Lüftlmalerei corners, optional Maibaum pole, clickable Simmental cow,
 * 4-side-faded Bavarian countryside watercolor, and alpine flower cluster.
 */
export function HeimatCard({
  children,
  highlighted = false,
  showCorners = true,
  maibaumSrc,
  cowSrc,
  flowersSrc,
  sceneSrc,
  sceneAlt = "",
  sceneCaption,
  accentBorderColor,
  onCowClick,
  cowBounced = false,
  className = "",
}: HeimatCardProps) {
  return (
    <div className={`relative ${className}`}>
      {maibaumSrc && (
        <div
          className="hidden lg:block pointer-events-none absolute -left-[96px] -top-5 bottom-0 z-20 w-[108px] flex items-end"
          aria-hidden="true"
        >
          <img
            src={maibaumSrc}
            alt=""
            className="w-full h-auto max-h-[385px] object-contain drop-shadow-md ob-animate-maibaum"
          />
        </div>
      )}

      <section
        className={`relative rounded-2xl ob-heimat-paper border-2 shadow-[0_10px_30px_rgba(21,59,94,0.08)] transition-all duration-300 overflow-visible ${
          highlighted
            ? "border-[#D4962A] ring-4 ring-[#FFD86B]/40"
            : "border-[#C8B99D]"
        }`}
        style={
          !highlighted && accentBorderColor
            ? { borderColor: accentBorderColor }
            : undefined
        }
      >
        {showCorners && (
          <>
            <div className="pointer-events-none absolute top-0 left-0 z-10">
              <LueftlCorner />
            </div>
            <div className="pointer-events-none absolute top-0 right-0 z-10">
              <LueftlCorner flipX />
            </div>
            <div className="pointer-events-none absolute bottom-0 left-0 z-10 opacity-85">
              <LueftlCorner flipY />
            </div>
            <div className="pointer-events-none absolute bottom-0 right-0 z-10 opacity-85">
              <LueftlCorner flipX flipY />
            </div>
          </>
        )}

        {cowSrc && (
          <button
            type="button"
            onClick={onCowClick}
            className={`hidden lg:block absolute -right-[82px] top-[118px] z-30 w-24 h-24 cursor-pointer transition-transform hover:scale-110 hover:-rotate-3 focus:outline-none ${
              cowBounced ? "ob-animate-badge-reveal" : ""
            }`}
            title="🔔 Muh! Kling-Klang! 🐄"
            aria-label="Bavarian cow mascot — click to ring cowbell"
          >
            <img
              src={cowSrc}
              alt=""
              className="w-full h-full object-contain drop-shadow-md scale-x-[-1]"
            />
          </button>
        )}

        <div className="relative z-20 px-7 sm:px-11 pt-7 sm:pt-9 pb-4 sm:pb-5">
          {children}
        </div>

        {sceneSrc && (
          <CountrysideVignette
            src={sceneSrc}
            alt={sceneAlt}
            caption={sceneCaption}
            className="-mt-1 sm:-mt-3 pb-6 sm:pb-8"
          />
        )}

        {flowersSrc && (
          <img
            src={flowersSrc}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-5 left-1/2 -translate-x-1/2 z-30 w-40 sm:w-52 h-auto drop-shadow-md"
          />
        )}
      </section>
    </div>
  );
}
