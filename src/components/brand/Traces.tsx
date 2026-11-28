"use client";

import { motion, useReducedMotion } from "motion/react";
import clsx from "clsx";

// Motif « traces de solution » : lignes de circuit arrondies, une seule trace orange.
export function Traces({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const reduce = useReducedMotion();
  const line = tone === "dark" ? "#3D3D3D" : "#DED4BF";
  const node = tone === "dark" ? "#57544F" : "#C2BAA9";
  const draw = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration: 2.2, delay, ease: [0.65, 0, 0.35, 1] as const },
        };

  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className={clsx("pointer-events-none absolute inset-0 h-full w-full", className)}
      aria-hidden="true"
    >
      <g fill="none" strokeWidth={1.5} strokeLinecap="round">
        <motion.path d="M-20 160H380a80 80 0 0 1 80 80v40a80 80 0 0 0 80 80h680" stroke={line} {...draw(0)} />
        <motion.path d="M-20 420H200a80 80 0 0 0 80-80V220a80 80 0 0 1 80-80h860" stroke={line} {...draw(0.15)} />
        <motion.path d="M180 840V660a80 80 0 0 1 80-80h300a80 80 0 0 0 80-80V-20" stroke={line} {...draw(0.3)} />
        <motion.path d="M1220 540H960a80 80 0 0 0-80 80v200" stroke={line} {...draw(0.45)} />
        <motion.path d="M1000 -20V120a80 80 0 0 0 80 80h140" stroke={line} {...draw(0.6)} />
        <motion.path
          d="M820 840V720a80 80 0 0 0-80-80H560"
          stroke="#FA8112"
          strokeWidth={2.5}
          {...draw(0.9)}
        />
      </g>
      <g>
        <motion.circle
          cx={560}
          cy={640}
          r={8}
          fill="#FA8112"
          initial={reduce ? undefined : { scale: 0 }}
          animate={reduce ? undefined : { scale: [0, 1.4, 1] }}
          transition={{ delay: 2.6, duration: 0.6 }}
        />
        <circle cx={460} cy={260} r={5} fill={node} />
        <circle cx={880} cy={540} r={5} fill={node} />
        <circle cx={640} cy={140} r={5} fill={node} />
        <circle cx={280} cy={420} r={5} fill={node} />
      </g>
      {!reduce && (
        <circle r={4} fill="#FA8112">
          <animateMotion
            dur="7s"
            repeatCount="indefinite"
            path="M-20 160H380a80 80 0 0 1 80 80v40a80 80 0 0 0 80 80h680"
          />
        </circle>
      )}
    </svg>
  );
}
