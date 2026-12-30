"use client";

import type { ReactNode } from "react";
import { LueftlCorner } from "./LueftlCorner";
import { CountrysideVignette } from "./CountrysideVignette";

export interface HeimatCardProps {
  children: ReactNode;
  highlighted?: boolean;
  showCorners?: boolean;
  flowersSrc?: string;
  sceneSrc?: string;
  sceneAlt?: string;
  sceneCaption?: string;
  accentBorderColor?: string;
  className?: string;
}

/**
 * Flagship OberbayernUI cotton-rag parchment card with four Bad Tölz
 * Lüftlmalerei corners, 4-side-faded Bavarian countryside watercolor,
 * and blooming alpine flower cluster.
 */
export function HeimatCard({
  children,
  highlighted = false,
  showCorners = true,
  flowersSrc,
  sceneSrc,
  sceneAlt = "",
  sceneCaption,
  accentBorderColor,
  className = "",
}: HeimatCardProps) {
  return (
    <div className={`relative ${className}`}>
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

        <div className="relative z-20 px-7 sm:px-12 pt-7 sm:pt-9 pb-4 sm:pb-5">
          {children}
        </div>

        {sceneSrc && (
          <CountrysideVignette
            src={sceneSrc}
            alt={sceneAlt}
            caption={sceneCaption}
            className="-mt-1 sm:-mt-3 pb-6 sm:pb-8"
            maxHeightClass="max-h-[215px] sm:max-h-[275px]"
          />
        )}

        {flowersSrc && (
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-5 left-1/2 -translate-x-1/2 z-30 w-40 sm:w-52"
          >
            <img
              src={flowersSrc}
              alt=""
              className="w-full h-auto drop-shadow-md ob-animate-flower-breeze"
            />
          </div>
        )}
      </section>
    </div>
  );
}
