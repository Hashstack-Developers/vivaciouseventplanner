"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  pinDistance,
  pinExtras,
  prefersReducedMotion,
  registerGsap,
  scrubFeel,
} from "../../lib/gsap";
import { decorItems } from "../../lib/content";
import { dispatchBlush } from "../../lib/nav-theme";

export function DecorSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const el = root.current;
      if (!el || prefersReducedMotion()) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: pinDistance("+=280%"),
              scrub: scrubFeel(1),
              pin: true,
              ...pinExtras(1),
              onEnter: () => dispatchBlush(),
              onEnterBack: () => dispatchBlush(),
            },
          })
          .fromTo(
            ".decor-card",
            { y: 100, autoAlpha: 0, rotate: (i: number) => (i % 2 === 0 ? -8 : 8) },
            {
              y: 0,
              autoAlpha: 1,
              rotate: 0,
              stagger: 0.12,
              duration: 1,
              ease: "none",
            },
          )
          .fromTo(
            ".decor-orbit",
            { scale: 0.6, autoAlpha: 0 },
            { scale: 1, autoAlpha: 1, duration: 0.8, ease: "none" },
            0.2,
          );
      });

      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          ".decor-card",
          { y: 28, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.08,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 70%", once: true },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="decor"
      ref={root}
      className="section-pad bg-gradient-to-b from-[#ffe8f0] via-[var(--cream)] to-[#fff5f8]"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-24 md:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--pink-hot)]">
            Decor objects
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[var(--pink-deep)] md:text-5xl">
            Pretty things that fill the room
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-[var(--ink-muted)] md:text-base">
            Roses, balloons, ribbons, lanterns — glass cards of every cute object we dress your venue with.
          </p>
        </div>

        <div className="decor-orbit pointer-events-none absolute left-1/2 top-1/2 hidden h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-pink-300/50 md:block" />

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {decorItems.map((d) => (
            <article
              key={d.id}
              className="decor-card glass-pink flex flex-col items-center gap-3 p-5 text-center md:p-7"
            >
              <span className="text-4xl md:text-5xl" aria-hidden>
                {d.emoji}
              </span>
              <h3 className="font-display text-base font-bold text-[var(--pink-deep)] md:text-lg">
                {d.label}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
