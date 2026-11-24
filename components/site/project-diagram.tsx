import { useId } from "react";

export type DiagramAccent = "emerald" | "indigo" | "cyan" | "amber";

const PALETTE: Record<
  DiagramAccent,
  { stroke: string; glow: string; pill: string; text: string }
> = {
  emerald: {
    stroke: "var(--theme-dark-accent)",
    glow: "color-mix(in srgb, var(--theme-dark-accent) 22%, transparent)",
    pill: "color-mix(in srgb, var(--theme-dark-accent) 18%, var(--theme-dark-bg))",
    text: "var(--theme-dark-accent)",
  },
  indigo: {
    stroke: "var(--theme-primary)",
    glow: "color-mix(in srgb, var(--theme-primary) 24%, transparent)",
    pill: "color-mix(in srgb, var(--theme-primary) 20%, var(--theme-dark-bg))",
    text: "var(--theme-dark-accent)",
  },
  cyan: {
    stroke: "var(--theme-dark-accent)",
    glow: "color-mix(in srgb, var(--theme-dark-accent) 18%, transparent)",
    pill: "var(--theme-dark-surface)",
    text: "var(--theme-dark-accent)",
  },
  amber: {
    stroke: "var(--theme-primary-end)",
    glow: "color-mix(in srgb, var(--theme-primary-end) 20%, transparent)",
    pill: "color-mix(in srgb, var(--theme-primary-end) 18%, var(--theme-dark-bg))",
    text: "var(--theme-dark-fg)",
  },
};

export function getProjectAccent(category: string, slug = ""): DiagramAccent {
  const s = `${category} ${slug}`.toLowerCase();
  if (s.includes("ai") || s.includes("ml") || s.includes("synthflow")) {
    return "indigo";
  }
  if (s.includes("full") || s.includes("ledger")) {
    return "cyan";
  }
  if (s.includes("edge") || s.includes("shield") || s.includes("draft")) {
    return "amber";
  }
  return "emerald";
}

export function ProjectDiagram({
  accent = "emerald",
  title = "CORE ENGINE",
  centerMetric = "24ms P99",
  leftLabel = "EDGE API",
  rightLabel = "CLUSTER",
  heightClass = "h-28",
}: {
  accent?: DiagramAccent;
  title?: string;
  centerMetric?: string;
  leftLabel?: string;
  rightLabel?: string;
  heightClass?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const patternId = `grid-${accent}-${uid}`;
  const palette = PALETTE[accent] || PALETTE.emerald;

  return (
    <div
      className={`relative ${heightClass} rounded-xl overflow-hidden bg-[var(--theme-dark-bg)] border border-[var(--theme-dark-border)] flex items-center justify-center`}
      aria-label={title ? `${title} architecture topology` : "Architecture topology"}
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 320 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={patternId}
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 16 0 L 0 0 0 16"
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="320" height="96" fill={`url(#${patternId})`} />
        <circle cx="160" cy="48" r="55" fill={palette.glow} />
        <path
          d="M74 48 H122"
          stroke={palette.stroke}
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <path d="M198 48 H246" stroke={palette.stroke} strokeWidth="1.5" />
        <rect
          x="18"
          y="32"
          width="56"
          height="32"
          rx="8"
          fill="var(--theme-dark-surface)"
          stroke="var(--theme-dark-border)"
        />
        <text
          x="46"
          y="51"
          fill="var(--theme-dark-fg)"
          opacity="0.65"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="8.5"
          textAnchor="middle"
        >
          {leftLabel}
        </text>
        <rect
          x="122"
          y="26"
          width="76"
          height="44"
          rx="10"
          fill={palette.pill}
          stroke={palette.stroke}
          strokeWidth="1.2"
        />
        <text
          x="160"
          y="45"
          fill="var(--theme-dark-fg)"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="8.5"
          fontWeight="600"
          textAnchor="middle"
        >
          CORE ENGINE
        </text>
        <text
          x="160"
          y="58"
          fill={palette.text}
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="7.5"
          textAnchor="middle"
        >
          ● {centerMetric}
        </text>
        <rect
          x="246"
          y="32"
          width="56"
          height="32"
          rx="8"
          fill="var(--theme-dark-surface)"
          stroke="var(--theme-dark-border)"
        />
        <text
          x="274"
          y="51"
          fill="var(--theme-dark-fg)"
          opacity="0.65"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="8.5"
          textAnchor="middle"
        >
          {rightLabel}
        </text>
      </svg>
    </div>
  );
}
