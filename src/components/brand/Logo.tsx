import clsx from "clsx";
import { HORIZON, LOCKUP, MARK, SUN, WORD } from "./logo-geometry";

// Géométrie générée par brand/scripts/build.mjs (logo-geometry.ts) — ne pas la redessiner ici.
type Tone = "primary" | "reversed" | "mono-dark" | "mono-light";

const tones: Record<Tone, { line: string; sun: string; word: string }> = {
  primary: { line: "#222222", sun: "#FA8112", word: "#222222" },
  reversed: { line: "#FAF3E1", sun: "#FA8112", word: "#FAF3E1" },
  "mono-dark": { line: "#222222", sun: "#222222", word: "#222222" },
  "mono-light": { line: "#FAF3E1", sun: "#FAF3E1", word: "#FAF3E1" },
};

// Symbole « L'horizon » : un soleil qui se lève au-dessus de l'horizon.
export function MarkPaths({ tone = "primary" }: { tone?: Tone }) {
  const t = tones[tone];
  return (
    <>
      <path d={SUN} fill={t.sun} />
      <rect x={HORIZON.x} y={HORIZON.y} width={HORIZON.w} height={HORIZON.h} fill={t.line} />
    </>
  );
}

export function Mark({ tone = "primary", className }: { tone?: Tone; className?: string }) {
  return (
    <svg viewBox={`${MARK.x} ${MARK.y} ${MARK.w} ${MARK.h}`} className={className} aria-hidden="true">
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
  // Lockup horizontal : symbole de la hauteur des capitales, horizon posé sur la ligne de base.
  const s = LOCKUP.markH / MARK.h;
  const markW = MARK.w * s;
  const wx = markW + LOCKUP.gap;
  const w = wx + WORD.w;
  const h = WORD.h + LOCKUP.pad * 2;
  return (
    <svg viewBox={`0 0 ${w.toFixed(2)} ${h}`} className={clsx("h-7 w-auto", className)} role="img" aria-label={label}>
      <g transform={`translate(0 ${LOCKUP.pad}) scale(${s}) translate(${-MARK.x} ${-MARK.y})`}>
        <MarkPaths tone={tone} />
      </g>
      <path transform={`translate(${wx.toFixed(2)} ${LOCKUP.pad})`} d={WORD.d} fill={t.word} />
    </svg>
  );
}
