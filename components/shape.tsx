import { useId } from "react";

type ShapeType = "clover" | "flower" | "blob" | "plus" | "knot";
type ShapeColor = "mint" | "pink" | "sky" | "lilac" | "amber";

type ShapeProps = {
  type: ShapeType;
  color: ShapeColor;
  className?: string;
};

const palettes: Record<ShapeColor, [string, string, string]> = {
  mint: ["#e3f2d9", "#9bd897", "#456c4a"],
  pink: ["#ffe1ed", "#e9a0c4", "#965575"],
  sky: ["#e4eaff", "#afbdeb", "#5c689c"],
  lilac: ["#f2edff", "#dccfff", "#81759f"],
  amber: ["#ffe4a3", "#edaf31", "#9a6416"],
};

export function Shape({ type, color, className }: ShapeProps) {
  const id = useId().replace(/:/g, "");
  const [light, base, dark] = palettes[color];
  const gradientId = `shape-gradient-${id}`;
  const shadowId = `shape-shadow-${id}`;

  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={gradientId} cx="28%" cy="20%" r="82%">
          <stop offset="0%" stopColor={light} />
          <stop offset="48%" stopColor={base} />
          <stop offset="100%" stopColor={dark} />
        </radialGradient>
        <filter id={shadowId} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodOpacity="0.28" />
        </filter>
      </defs>

      <g fill={`url(#${gradientId})`} filter={`url(#${shadowId})`}>
        {type === "clover" && (
          <>
            <ellipse cx="50" cy="28" rx="20" ry="28" />
            <ellipse cx="72" cy="50" rx="28" ry="20" />
            <ellipse cx="50" cy="72" rx="20" ry="28" />
            <ellipse cx="28" cy="50" rx="28" ry="20" />
            <circle cx="50" cy="50" r="14" fill={dark} fillOpacity="0.18" />
            <ellipse cx="43" cy="19" rx="7" ry="12" fill={light} fillOpacity="0.28" />
          </>
        )}

        {type === "flower" && (
          <>
            {Array.from({ length: 10 }, (_, index) => (
              <ellipse
                key={index}
                cx="50"
                cy="22"
                rx="12"
                ry="25"
                transform={`rotate(${index * 36} 50 50)`}
              />
            ))}
            <circle cx="50" cy="50" r="13" fill="#171717" />
          </>
        )}

        {type === "blob" && (
          <path d="M81 25C92 39 91 62 79 77C67 92 42 96 25 85C8 74 4 50 14 32C24 14 42 7 59 11C67 13 74 17 81 25Z" />
        )}

        {type === "plus" && (
          <path d="M38 8H62V38H92V62H62V92H38V62H8V38H38V8Z" />
        )}

        {type === "knot" && (
          <path
            d="M29 29C42 16 60 18 70 30C80 42 76 58 64 66C52 74 37 68 34 56C31 44 40 34 51 35C62 36 68 47 63 56M71 71C58 84 40 82 30 70C20 58 24 42 36 34C48 26 63 32 66 44"
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeLinecap="round"
            strokeWidth="17"
          />
        )}
      </g>
    </svg>
  );
}
