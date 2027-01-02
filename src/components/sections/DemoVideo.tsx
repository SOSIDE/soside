"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";

// Vidéo courte et légère (MP4 H.264, moins de 400 Ko), chargée seulement
// quand elle arrive à l'écran, sans son, en boucle, avec un bouton pause.
// Elle ne démarre pas seule si le visiteur a demandé moins d'animations.
export function DemoVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce || userPaused) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else {
          v.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce, userPaused]);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      setUserPaused(true);
      v.pause();
      setPlaying(false);
    }
  }

  return (
    <figure className="relative overflow-hidden rounded-[24px] border border-ink-200 bg-paper shadow-[0_40px_80px_-40px_rgba(34,34,34,0.45)]">
      <video
        ref={ref}
        className="block aspect-[8/5] h-auto w-full"
        width={960}
        height={600}
        muted
        loop
        playsInline
        preload="none"
        poster="/videos/soside-demo-poster.webp"
        aria-label="Démonstration des applications SOSIDE School, SOSIDE Business, SOSIDE ONG et SOSIDE Mine"
      >
        <source src="/videos/soside-demo.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Mettre la vidéo en pause" : "Lire la vidéo"}
        className="absolute bottom-4 right-4 inline-flex size-11 items-center justify-center rounded-full bg-charcoal/85 text-cream backdrop-blur transition-colors hover:bg-charcoal"
      >
        {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
    </figure>
  );
}
