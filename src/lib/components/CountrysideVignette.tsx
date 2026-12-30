"use client";

export interface CountrysideVignetteProps {
  src: string;
  alt?: string;
  caption?: string;
  className?: string;
  maxHeightClass?: string;
}

/**
 * Seamless 4-sided watercolor vignette that melts organically into #FFFDF8
 * cotton parchment with zero hard borders and a gentle bloom transition.
 */
export function CountrysideVignette({
  src,
  alt = "",
  caption,
  className = "",
  maxHeightClass = "max-h-[205px] sm:max-h-[250px]",
}: CountrysideVignetteProps) {
  return (
    <div
      key={src}
      className={`relative z-10 w-full px-4 sm:px-7 pb-4 sm:pb-5 pointer-events-none select-none ob-animate-scene-bloom ${className}`}
    >
      <div className="relative w-full overflow-hidden">
        <img
          src={src}
          alt={alt}
          aria-hidden={!alt}
          className={`w-full h-auto ${maxHeightClass} object-contain object-bottom block mx-auto ob-watercolor-mask ob-animate-meadow-breeze`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #FFFDF8 0%, rgba(255,253,248,0) 8%, rgba(255,253,248,0) 92%, #FFFDF8 100%), linear-gradient(to bottom, rgba(255,253,248,0.5) 0%, rgba(255,253,248,0) 10%, rgba(255,253,248,0) 84%, #FFFDF8 100%)",
          }}
        />
      </div>
      {caption && (
        <div className="text-right pr-2 sm:pr-4 -mt-1">
          <span className="ob-serif italic text-[11px] tracking-wide text-[#8C7E68]/90">
            ✦ {caption}
          </span>
        </div>
      )}
    </div>
  );
}
