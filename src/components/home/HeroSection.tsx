"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import {
  canUseWebGL,
  gsap,
  pinDistance,
  pinExtras,
  prefersReducedMotion,
  registerGsap,
  scrubFeel,
} from "../../lib/gsap";
import { brand, hero } from "../../lib/content";
import { dispatchBlush } from "../../lib/nav-theme";

const HeroCanvas = dynamic(
  () => import("../three/HeroCanvas").then((m) => m.HeroCanvas),
  { ssr: false },
);

const FLOATIES = ["🌹", "🎈", "✨", "🎀", "💕", "🌸", "🕯️", "💫"];

export function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const [webgl, setWebgl] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setWebgl(canUseWebGL());
  }, []);

  useGSAP(
    () => {
      registerGsap();
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        dispatchBlush();
        if (prefersReducedMotion()) {
          gsap.set([".hero-title", ".hero-sub", ".hero-cta", ".hero-float"], {
            autoAlpha: 1,
            y: 0,
          });
          return;
        }

        gsap
          .timeline({
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: pinDistance("+=320%", "+=100%"),
              scrub: scrubFeel(1, 0.5),
              pin: true,
              ...pinExtras(1),
              onUpdate: (self) => setProgress(self.progress),
              onEnter: () => dispatchBlush(),
              onEnterBack: () => dispatchBlush(),
            },
          })
          .fromTo(
            ".hero-float",
            { y: 80, autoAlpha: 0, scale: 0.7 },
            {
              y: (i: number) => -40 - i * 12,
              autoAlpha: 1,
              scale: 1,
              stagger: 0.08,
              duration: 1.2,
              ease: "none",
            },
          )
          .fromTo(
            ".hero-title",
            { y: 50, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.9, ease: "none" },
            0.2,
          )
          .fromTo(
            ".hero-sub",
            { y: 30, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.8, ease: "none" },
            0.45,
          )
          .fromTo(
            ".hero-cta",
            { y: 24, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.7, ease: "none" },
            0.65,
          )
          .to(".hero-glass", { y: -20, duration: 0.8, ease: "none" }, 1.2);
      });

      mm.add("(max-width: 767px)", () => {
        dispatchBlush();
        gsap.fromTo(
          [".hero-title", ".hero-sub", ".hero-cta", ".hero-float"],
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.08,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "all",
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="hero"
      ref={root}
      className="section-pad relative bg-gradient-to-b from-[#fff5f8] via-[var(--cream)] to-[#ffe8f0]"
    >
      <div className="soft-blob left-[-10%] top-[10%] h-72 w-72 bg-pink-300/40" />
      <div className="soft-blob right-[-5%] top-[30%] h-80 w-80 bg-rose-200/50" />

      {webgl && (
        <div className="pointer-events-none absolute inset-0 hidden opacity-70 md:block">
          <HeroCanvas progress={progress} />
        </div>
      )}

      {FLOATIES.map((e, i) => (
        <span
          key={i}
          className={`hero-float pointer-events-none absolute text-2xl md:text-4xl ${
            i % 2 === 0 ? "float-y" : "float-y-slow"
          }`}
          style={{
            left: `${8 + ((i * 12) % 84)}%`,
            top: `${12 + ((i * 17) % 70)}%`,
            opacity: 0.85,
          }}
          aria-hidden
        >
          {e}
        </span>
      ))}

      <div className="hero-glass relative z-10 mx-auto w-full max-w-3xl px-4 py-28 text-center md:px-8 md:py-32">
        <div className="glass-pink mx-auto p-8 md:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--pink-hot)]">
            {brand.city} · Event magic
          </p>
          <h1 className="hero-title mt-4 font-display text-4xl font-bold text-[var(--pink-deep)] md:text-6xl">
            {brand.shortName}
          </h1>
          <p className="hero-sub mt-4 font-display text-xl font-semibold text-[var(--ink)] md:text-2xl">
            {hero.headline}
          </p>
          <p className="hero-sub mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
            {hero.support}
          </p>
          <div className="hero-cta mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href={hero.ctaPrimary.href} className="btn-pink">
              {hero.ctaPrimary.label}
            </Link>
            <Link href={hero.ctaSecondary.href} className="btn-ghost">
              {hero.ctaSecondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
