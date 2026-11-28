import clsx from "clsx";

// Géométrie identique à brand/scripts/build.mjs — ne pas modifier séparément.
type Tone = "primary" | "reversed" | "mono-dark" | "mono-light";

const tones: Record<Tone, { top: string; bottom: string; node: string; word: string }> = {
  primary: { top: "#222222", bottom: "#FA8112", node: "#FA8112", word: "#222222" },
  reversed: { top: "#FAF3E1", bottom: "#FA8112", node: "#FA8112", word: "#FAF3E1" },
  "mono-dark": { top: "#222222", bottom: "#222222", node: "#222222", word: "#222222" },
  "mono-light": { top: "#FAF3E1", bottom: "#FAF3E1", node: "#FAF3E1", word: "#FAF3E1" },
};

export function MarkPaths({ tone = "primary" }: { tone?: Tone }) {
  const t = tones[tone];
  return (
    <>
      <g fill="none" strokeWidth={10}>
        <path d="M44 12H26a10 10 0 0 0 0 20h6" stroke={t.top} />
        <path d="M32 32h6a10 10 0 0 1 0 20H18" stroke={t.bottom} />
      </g>
      <circle cx={53} cy={12} r={5} fill={t.node} />
    </>
  );
}

export function Mark({ tone = "primary", className }: { tone?: Tone; className?: string }) {
  return (
    <svg viewBox="9 5 51 54" className={className} aria-hidden="true">
      <MarkPaths tone={tone} />
    </svg>
  );
}

export function Logo({
  tone = "primary",
  className,
  label = "SOSIDE",
}: {
  tone?: Tone;
  className?: string;
  label?: string;
}) {
  const t = tones[tone];
  // Lockup horizontal : symbole 56 u, espacement 22 u, logotype 210 × 40 u.
  const s = 56 / 50;
  return (
    <svg viewBox="0 0 284.64 56" className={clsx("h-7 w-auto", className)} role="img" aria-label={label}>
      <g transform={`scale(${s}) translate(-11 -7)`}>
        <MarkPaths tone={tone} />
      </g>
      <g transform="translate(74.64 8)" fill="none" stroke={t.word} strokeWidth={8} strokeLinejoin="miter">
        <path d="M26 4H12a8 8 0 0 0 0 16h6a8 8 0 0 1 0 16H4" />
        <rect x={42} y={4} width={28} height={32} rx={14} />
        <path d="M108 4H94a8 8 0 0 0 0 16h6a8 8 0 0 1 0 16H86" />
        <path d="M124 4V36" />
        <path d="M140 4V36H152A16 16 0 0 0 152 4Z" />
        <path d="M210 4H184V36H210M184 20H206" />
      </g>
    </svg>
  );
}
