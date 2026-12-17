import type React from "react";
import { cn } from "@/lib/utils";

type Illustration = "radio" | "turntable" | "cassette" | "crate";

const INK = "var(--foreground)";
const WALNUT = "var(--walnut)";
const PAPER = "var(--note)";
const ACCENT = "var(--accent)";
const TANGERINE = "var(--destructive)";
const SCREEN = "#1f150f";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const Radio = () => (
  <>
    <line
      x1="150"
      y1="40"
      x2="185"
      y2="6"
      stroke={INK}
      strokeWidth="3"
      strokeLinecap="round"
    />
    <circle cx="185" cy="6" r="4" fill={TANGERINE} />
    <rect x="30" y="38" width="160" height="96" rx="16" fill={WALNUT} />
    <rect x="30" y="122" width="160" height="12" rx="6" fill="#0002" />
    <rect x="44" y="52" width="70" height="66" rx="10" fill={PAPER} />
    {range(5).flatMap((r) =>
      range(5).map((c) => (
        <circle
          key={`${r}-${c}`}
          cx={55 + c * 12}
          cy={62 + r * 12}
          r="3"
          fill={WALNUT}
        />
      )),
    )}
    <rect x="124" y="52" width="54" height="22" rx="4" fill={SCREEN} />
    <line x1="133" y1="56" x2="133" y2="70" stroke="#ff6a3d" strokeWidth="2" />
    <path d="M128 66h46" stroke="#cdb89888" strokeDasharray="1 4" />
    <circle cx="138" cy="98" r="11" fill={PAPER} />
    <circle cx="166" cy="98" r="11" fill={PAPER} />
    <path
      d="M138 90v6M166 90v6"
      stroke={WALNUT}
      strokeWidth="3"
      strokeLinecap="round"
    />
    <text
      x="16"
      y="30"
      fontSize="14"
      fontFamily="JetBrains Mono, monospace"
      fill="var(--muted-foreground)"
    >
      z z z
    </text>
  </>
);

const Turntable = () => (
  <>
    <rect x="14" y="22" width="192" height="116" rx="14" fill={WALNUT} />
    <rect x="14" y="126" width="192" height="12" rx="6" fill="#0002" />
    <circle cx="92" cy="80" r="50" fill={SCREEN} />
    {[44, 38, 32, 26].map((r) => (
      <circle key={r} cx="92" cy="80" r={r} fill="none" stroke="#ffffff14" />
    ))}
    <circle cx="92" cy="80" r="15" fill={TANGERINE} />
    <circle cx="92" cy="80" r="3" fill={PAPER} />
    <circle cx="178" cy="40" r="9" fill={PAPER} />
    <path
      d="M178 40 172 98 150 112"
      fill="none"
      stroke={PAPER}
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform="rotate(-18 178 40)"
    />
    <text x="122" y="62" fontSize="22" fontWeight="700" fill={ACCENT}>
      ?
    </text>
  </>
);

const Cassette = () => (
  <>
    <rect x="20" y="24" width="180" height="110" rx="12" fill={WALNUT} />
    <rect x="34" y="34" width="152" height="40" rx="6" fill={PAPER} />
    <path
      d="M44 48h70M44 60h40"
      stroke="var(--border)"
      strokeWidth="3"
      strokeDasharray="4 4"
    />
    <rect x="58" y="82" width="104" height="34" rx="17" fill={SCREEN} />
    <circle cx="78" cy="99" r="11" fill={PAPER} />
    <circle cx="142" cy="99" r="11" fill={PAPER} />
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <g key={a}>
        <rect
          x="76"
          y="89"
          width="4"
          height="7"
          fill={SCREEN}
          transform={`rotate(${a} 78 99)`}
        />
        <rect
          x="140"
          y="89"
          width="4"
          height="7"
          fill={SCREEN}
          transform={`rotate(${a} 142 99)`}
        />
      </g>
    ))}
    <path d="M60 134l10-12h80l10 12" fill="#0002" />
  </>
);

const Crate = () => (
  <>
    <circle cx="110" cy="56" r="40" fill={SCREEN} />
    <circle cx="110" cy="56" r="14" fill={ACCENT} />
    <circle cx="110" cy="56" r="3" fill={PAPER} />
    <path d="M30 70h160v62a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8z" fill={WALNUT} />
    <path d="M30 70h160v14H30z" fill="#0002" />
    <rect x="88" y="104" width="44" height="12" rx="6" fill={PAPER} />
  </>
);

const ILLUSTRATIONS: Record<Illustration, React.FC> = {
  radio: Radio,
  turntable: Turntable,
  cassette: Cassette,
  crate: Crate,
};

interface EmptyStateProps {
  illustration: Illustration;
  /** Decorative Harlow title: avoid Polish diacritics other than "ó". */
  title: string;
  description: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  "data-testid"?: string;
}

/**
 * Retro hi-fi empty state (radio, turntable, cassette or record crate) that
 * replaces the old UFO illustration.
 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  illustration,
  title,
  description,
  action,
  className,
  "data-testid": testId,
}) => {
  const Art = ILLUSTRATIONS[illustration];

  return (
    <div
      data-testid={testId}
      className={cn(
        "pointer-events-auto flex max-w-md flex-col items-center gap-3 rounded-2xl border-2 border-border bg-card p-6 text-center shadow-md",
        className,
      )}
    >
      <svg
        viewBox="0 0 220 150"
        className={"h-auto w-full max-w-[220px]"}
        aria-hidden="true"
      >
        <Art />
      </svg>
      <h2
        className={
          "m-0 font-harlow-solid-italic text-4xl font-normal text-secondary dark:text-accent"
        }
      >
        {title}
      </h2>
      <div className={"text-sm text-muted-foreground"}>{description}</div>
      {action && <div className={"pt-1"}>{action}</div>}
    </div>
  );
};
