"use client";

export interface LueftlCornerProps {
  flipX?: boolean;
  flipY?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Ornate Bad Tölz / Oberammergau Lüftlmalerei corner scrollwork SVG
 * (Cobalt blue, ochre gold, spruce green, geranium red + white edelweiss).
 */
export function LueftlCorner({
  flipX = false,
  flipY = false,
  size = "md",
  className = "",
}: LueftlCornerProps) {
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  const sizeClass =
    size === "sm"
      ? "w-10 h-10 sm:w-12 sm:h-12"
      : size === "lg"
        ? "w-18 h-18 sm:w-22 sm:h-22"
        : "w-14 h-14 sm:w-18 sm:h-18";

  return (
    <svg
      viewBox="0 0 92 92"
      className={`pointer-events-none ${sizeClass} select-none ${className}`}
      style={{ transform: `scale(${sx}, ${sy})` }}
      aria-hidden="true"
    >
      <path
        d="M12 88 V20 Q12 12 20 12 H88"
        fill="none"
        stroke="#C89B3C"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M17 84 V23 Q17 17 23 17 H84"
        fill="none"
        stroke="#2B74A8"
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      <path
        d="M14 44 C6 34 8 18 22 14 C32 11 42 18 36 26 C32 31 24 28 26 22"
        fill="none"
        stroke="#1F5F99"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M42 13 C52 7 64 10 68 18 C61 18 56 22 50 19"
        fill="#D4962A"
        stroke="#7C500A"
        strokeWidth="0.9"
      />
      <path
        d="M13 42 C7 52 10 64 18 68 C18 61 22 56 19 50"
        fill="#C9464E"
        stroke="#7A2229"
        strokeWidth="0.9"
      />
      <path d="M26 26 Q38 30 43 41 Q31 38 26 26 Z" fill="#2C6B43" />
      <path d="M28 24 Q42 20 50 26 Q38 29 28 24 Z" fill="#4E8A44" />
      <g className="ob-animate-edelweiss-breathe">
        <g transform="translate(26 26)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-6.5"
              rx="2.3"
              ry="5.2"
              fill="#FFFDF8"
              stroke="#9E9480"
              strokeWidth="0.7"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle
            cx="0"
            cy="0"
            r="3.1"
            fill="#E6B234"
            stroke="#9A6814"
            strokeWidth="0.8"
          />
        </g>
      </g>
      <path
        d="M44 21 L51 17 L48 25 Z"
        fill="#1E62B0"
        stroke="#103866"
        strokeWidth="0.6"
      />
    </svg>
  );
}
