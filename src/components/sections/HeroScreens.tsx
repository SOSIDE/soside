"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";

// Pile de vraies captures des applications, en 3D CSS : aucune bibliothèque 3D,
// donc presque rien à charger. Le survol incline légèrement la pile.
const screens = [
  { src: "/products/ong.webp", alt: "Capture de SOSIDE ONG", z: -120, x: 18, y: -46 },
  { src: "/products/business.webp", alt: "Capture de SOSIDE Business", z: -60, x: 9, y: -23 },
  { src: "/products/school.webp", alt: "Capture de SOSIDE School", z: 0, x: 0, y: 0 },
];

const badges = [
  { label: "Hors ligne", className: "left-1 top-[62%] sm:left-[-4%]" },
  { label: "USD · CDF", className: "right-1 top-[6%] sm:right-[-2%]" },
  { label: "Mobile Money", className: "right-[4%] bottom-[2%]" },
];

export function HeroScreens() {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotY = useSpring(useTransform(px, [-0.5, 0.5], [-20, -8]), { stiffness: 120, damping: 20 });
  const rotX = useSpring(useTransform(py, [-0.5, 0.5], [12, 4]), { stiffness: 120, damping: 20 });

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <div
      className="relative mx-auto w-full max-w-[560px] py-10 [perspective:1600px]"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="absolute inset-0 m-auto size-[70%] rounded-full bg-orange-500/20 blur-3xl" aria-hidden />
      <motion.div
        className="relative [transform-style:preserve-3d]"
        style={reduce ? { rotateX: 8, rotateY: -14 } : { rotateX: rotX, rotateY: rotY }}
        initial={reduce ? undefined : { opacity: 0, y: 30 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {screens.map((s, i) => (
          <div
            key={s.src}
            className={
              i === screens.length - 1
                ? "relative overflow-hidden rounded-2xl border border-ink-700 bg-paper shadow-[0_50px_90px_-30px_rgba(0,0,0,0.85)]"
                : "absolute inset-0 overflow-hidden rounded-2xl border border-ink-700 bg-paper opacity-70 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]"
            }
            style={{ transform: `translate3d(${s.x}px, ${s.y}px, ${s.z}px)` }}
          >
            <Image
              src={s.src}
              alt={i === screens.length - 1 ? s.alt : ""}
              width={1440}
              height={900}
              priority={i === screens.length - 1}
              sizes="(min-width: 1024px) 560px, 92vw"
              className="block h-auto w-full"
            />
          </div>
        ))}
      </motion.div>
      {badges.map((b, i) => (
        <motion.span
          key={b.label}
          className={`absolute ${b.className} inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900/90 px-3.5 py-2 text-[12.5px] font-medium text-cream backdrop-blur`}
          initial={reduce ? undefined : { opacity: 0, scale: 0.85 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1, y: [0, -6, 0] }}
          transition={{
            opacity: { delay: 0.6 + i * 0.12, duration: 0.5 },
            scale: { delay: 0.6 + i * 0.12, duration: 0.5 },
            y: { delay: 1.4 + i * 0.3, duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut" },
          }}
          aria-hidden
        >
          <span className="size-1.5 rounded-full bg-orange-500" />
          {b.label}
        </motion.span>
      ))}
    </div>
  );
}
