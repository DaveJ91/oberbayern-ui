"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";
import { LueftlCorner } from "./LueftlCorner";
import { CountrysideVignette } from "./CountrysideVignette";

export interface HeimatModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  icon?: ReactNode;
  headerBackdropSrc?: string;
  footerSceneSrc?: string;
  footerCaption?: string;
  maxWidthClass?: string;
  children: ReactNode;
}

/**
 * Warm cotton-parchment modal with a Heinrich Berann Alpine Navy header,
 * Bad Tölz Lüftlmalerei corners, and a 4-side-faded countryside vignette footer.
 */
export function HeimatModal({
  open,
  onClose,
  title,
  icon,
  headerBackdropSrc,
  footerSceneSrc,
  footerCaption,
  maxWidthClass = "max-w-lg",
  children,
}: HeimatModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1200] flex items-center justify-center bg-[#10283E]/60 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className={`relative w-full ${maxWidthClass} rounded-2xl ob-heimat-paper border-2 border-[#C8B99D] overflow-hidden shadow-2xl ob-animate-card-enter`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex items-center justify-between px-5 py-4 bg-[#153B5E] text-[#FFFDF8] border-b border-[#C8B99D]/50 overflow-hidden">
          {headerBackdropSrc && (
            <img
              src={headerBackdropSrc}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-22 mix-blend-luminosity"
            />
          )}
          <div className="relative z-10 flex items-center gap-2">
            {icon}
            <h2 className="ob-serif font-bold text-lg tracking-tight">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="relative z-10 h-8 w-8 rounded-lg hover:bg-white/15 inline-flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative max-h-[80vh] overflow-y-auto">
          <div className="pointer-events-none absolute top-0 left-0 z-10 opacity-75">
            <LueftlCorner size="sm" />
          </div>
          <div className="pointer-events-none absolute top-0 right-0 z-10 opacity-75">
            <LueftlCorner size="sm" flipX />
          </div>

          <div className="relative z-20 p-5 sm:p-6">{children}</div>

          {footerSceneSrc && (
            <CountrysideVignette
              src={footerSceneSrc}
              caption={footerCaption}
              className="-mt-2 pb-4"
              maxHeightClass="max-h-[135px]"
            />
          )}
        </div>
      </div>
    </div>
  );
}
