"use client";

import { motion, useReducedMotion } from "motion/react";
import { MarkPaths } from "@/components/brand/Logo";

const chips = [
  { label: "Technologies", x: "4%", y: "10%" },
  { label: "Consulting", x: "66%", y: "4%" },
  { label: "Projects", x: "76%", y: "44%" },
  { label: "SDG · Impact", x: "60%", y: "84%" },
  { label: "Academy", x: "0%", y: "78%" },
  { label: "Ventures", x: "-4%", y: "44%" },
];

export function HeroVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden>
      {/* anneaux */}
      {[1, 0.74, 0.48].map((s, i) => (
        <motion.div
          key={s}
          className="absolute inset-0 m-auto rounded-full border border-ink-700"
          style={{ width: `${s * 100}%`, height: `${s * 100}%` }}
          initial={reduce ? undefined : { opacity: 0, scale: 0.9 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 + i * 0.12, duration: 0.9 }}
        />
      ))}
      {/* orbite du nœud */}
      {!reduce && (
        <motion.div
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute left-1/2 top-[13%] size-3 -translate-x-1/2 rounded-full bg-orange-500 shadow-[0_0_24px_6px_rgba(250,129,18,0.45)]" />
        </motion.div>
      )}
      {/* halo */}
      <div className="absolute inset-0 m-auto size-[44%] rounded-full bg-orange-500/20 blur-3xl" />
      {/* symbole */}
      <motion.div
        className="absolute inset-0 m-auto flex size-[40%] items-center justify-center rounded-[28%] bg-ink-950 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-ink-700"
        initial={reduce ? undefined : { opacity: 0, y: 20 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg viewBox="9 5 51 54" className="h-[58%] w-auto">
          <MarkPaths tone="reversed" />
        </svg>
      </motion.div>
      {/* divisions */}
      {chips.map((c, i) => (
        <motion.span
          key={c.label}
          className="absolute inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900/90 px-3.5 py-2 text-[12.5px] font-medium text-cream backdrop-blur"
          style={{ left: c.x, top: c.y }}
          initial={reduce ? undefined : { opacity: 0, scale: 0.8 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1, y: [0, -6, 0] }}
          transition={{
            opacity: { delay: 0.9 + i * 0.1, duration: 0.5 },
            scale: { delay: 0.9 + i * 0.1, duration: 0.5 },
            y: { delay: 1.5 + i * 0.3, duration: 4 + i * 0.4, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <span className={i === 0 ? "size-1.5 rounded-full bg-orange-500" : "size-1.5 rounded-full bg-ink-500"} />
          {c.label}
        </motion.span>
      ))}
    </div>
  );
}
