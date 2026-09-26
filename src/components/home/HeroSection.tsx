"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  pinDistance,
  pinExtras,
  prefersReducedMotion,
  registerGsap,
  scrubFeel,
} from "../../lib/gsap";
import { brand, hero } from "../../lib/content";
import { dispatchParty } from "../../lib/nav-theme";

const FILM = [
  {
    src: "/images/gallery/red-stage-reception.jpg",
    title: "The walk-in",
    line: "Every celebration starts with a first look.",
  },
  {
    src: "/images/gallery/mehndi-marigold.jpg",
    title: "Mehndi nights",
    line: "Colour, dhol, and a floor that dances with you.",
  },
  {
    src: "/images/gallery/wide-nikkah-arch.jpg",
    title: "Nikkah vows",
    line: "A stage built like a film — florals, light, hush.",
  },
  {
    src: "/images/gallery/wide-entrance.jpg",
    title: "Pretty parties",
    line: "Entrances dressed to feel unforgettable.",
  },
  {
    src: "/images/gallery/wide-night-reception.jpg",
    title: "The afterglow",
    line: "Tables, candles, and the last slow song.",
  },
] as const;

function shotFromProgress(progress: number) {
  const n = FILM.length;
  return Math.min(n - 1, Math.floor(progress * n * 0.999));
}

export function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const filmRef = useRef<HTMLDivElement>(null);
  const [shot, setShot] = useState(0);
  const shotRef = useRef(0);

  useEffect(() => {
    FILM.forEach((clip) => {
      const img = new window.Image();
      img.src = clip.src;
    });
  }, []);

  useGSAP(
    () => {
      registerGsap();
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      const playFilm = (pinEnd: string, scrub: number | boolean) => {
        dispatchParty();

        const shots = el.querySelectorAll<HTMLElement>(".hero-film-shot");
        gsap.set(shots, { autoAlpha: 0, scale: 1, x: 0 });
        shots.forEach((s, i) => {
          s.style.zIndex = String(i);
        });
        if (shots[0]) gsap.set(shots[0], { autoAlpha: 1, scale: 1 });

        if (prefersReducedMotion()) {
          gsap.set([".hero-copy", ".hero-cta", ".hero-kicker"], {
            autoAlpha: 1,
            y: 0,
          });
          shots.forEach((s, i) => {
            gsap.set(s, { autoAlpha: i === 0 ? 1 : 0 });
          });
          return;
        }

        gsap.set(".hero-progress", { scaleX: 0, transformOrigin: "left center" });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: pinEnd,
            scrub,
            pin: true,
            ...pinExtras(1),
            onEnter: () => dispatchParty(),
            onEnterBack: () => dispatchParty(),
            onUpdate: (self) => {
              const next = shotFromProgress(self.progress);
              if (next === shotRef.current) return;
              shotRef.current = next;
              setShot(next);
            },
          },
        });

        const hold = 1.15;
        shots.forEach((shotEl, i) => {
          if (i === 0) {
            // First shot stays full-frame — no zoom
            gsap.set(shotEl, { scale: 1, autoAlpha: 1 });
            return;
          }
          const at = i * hold;
          // Soft crossfade only — every shot enters and stays at full frame
          tl.to(
            shots[i - 1],
            { autoAlpha: 0, duration: hold * 0.7, ease: "none" },
            at - hold * 0.25,
          ).fromTo(
            shotEl,
            { autoAlpha: 0, scale: 1 },
            { autoAlpha: 1, scale: 1, duration: hold * 0.7, ease: "none" },
            at - hold * 0.25,
          );
        });

        tl.to(
          ".hero-progress",
          { scaleX: 1, duration: shots.length * hold, ease: "none" },
          0,
        );
      };

      mm.add("(min-width: 768px)", () => {
        playFilm(pinDistance("+=560%"), scrubFeel(1.15, 0.8));
      });

      mm.add("(max-width: 767px)", () => {
        playFilm(pinDistance("+=380%", "+=380%"), scrubFeel(0.9, 0.9));
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const active = FILM[shot];

  return (
    <section
      id="hero"
      ref={root}
      className="relative min-h-[100svh] overflow-hidden bg-[#1a0a10] text-white"
    >
      {/* Film — full-bleed landscape shots */}
      <div ref={filmRef} className="absolute inset-0 overflow-hidden bg-[#1a0a10]">
        {FILM.map((clip) => (
          <img
            key={clip.src}
            src={clip.src}
            alt={clip.title}
            className="hero-film-shot absolute inset-0 h-full w-full object-cover object-center will-change-transform"
            draggable={false}
          />
        ))}
      </div>

      {/* Light cinematic wash — photos must stay readable */}
      <div className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-[#1a0a10]/70 via-[#1a0a10]/15 to-[#1a0a10]/25" />
      <div className="pointer-events-none absolute inset-0 z-[3] bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(26,10,16,0.28)_100%)]" />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-5 pb-8 pt-24 md:px-12 md:pb-10 lg:px-16">
        <p className="hero-kicker text-[11px] font-bold uppercase tracking-[0.32em] text-pink-200 md:text-xs">
          {brand.city} · Event film
        </p>
        <div className="hero-copy mt-3 max-w-3xl">
          <h1 className="font-display text-[2.6rem] font-bold leading-[0.95] tracking-tight text-white drop-shadow-md md:text-7xl lg:text-8xl">
            {brand.shortName}
          </h1>
          <p className="mt-4 max-w-xl font-display text-lg font-semibold text-pink-100 md:text-2xl">
            {hero.headline}
          </p>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/80 md:text-base">
            {hero.support}
          </p>
        </div>

        <div className="hero-cta mt-7 flex flex-wrap items-center gap-3">
          <a
            href={hero.ctaPrimary.href}
            target="_blank"
            rel="noreferrer"
            className="btn-pink"
          >
            {hero.ctaPrimary.label}
          </a>
          <Link
            href={hero.ctaSecondary.href}
            className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
          >
            {hero.ctaSecondary.label}
          </Link>
        </div>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-[10px] uppercase tracking-[0.28em] text-pink-300">
              Scene {String(shot + 1).padStart(2, "0")} / {String(FILM.length).padStart(2, "0")}
            </p>
            <p className="hero-scene-copy mt-1 text-sm font-semibold text-white md:text-base">
              {active.title} — {active.line}
            </p>
            <div className="mt-3 h-[3px] w-48 overflow-hidden rounded-full bg-white/25 md:w-72">
              <div
                className="hero-progress h-full origin-left rounded-full bg-gradient-to-r from-pink-300 to-[var(--pink-hot)]"
              />
            </div>
            <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.24em] text-white/60">
              Scroll slowly — scenes fade with you
            </p>
          </div>

          {/* Always-visible reel so every shot is obvious */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {FILM.map((clip, i) => (
              <div
                key={clip.src}
                className={`relative h-16 w-[4.5rem] shrink-0 overflow-hidden rounded-lg bg-[#1a0a10] ring-2 transition md:h-20 md:w-24 ${
                  shot === i
                    ? "ring-pink-300"
                    : "ring-white/25 opacity-70"
                }`}
              >
                <Image
                  src={clip.src}
                  alt=""
                  fill
                  className="object-cover object-center"
                  sizes="96px"
                />
                <span className="absolute bottom-0.5 left-1 text-[9px] font-bold text-white drop-shadow">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
