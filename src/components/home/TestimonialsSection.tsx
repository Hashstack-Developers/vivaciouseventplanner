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
import { testimonials } from "../../lib/content";
import { dispatchBlush } from "../../lib/nav-theme";

export function TestimonialsSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const el = root.current;
      if (!el || prefersReducedMotion()) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".quote-bubble");
        gsap.set(cards, { autoAlpha: 0.2, scale: 0.92, y: 20 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: pinDistance("+=240%"),
            scrub: scrubFeel(1),
            pin: true,
            ...pinExtras(1),
            onEnter: () => dispatchBlush(),
            onEnterBack: () => dispatchBlush(),
          },
        });

        cards.forEach((_, i) => {
          tl.to(
            cards,
            {
              autoAlpha: (idx: number) => (idx === i ? 1 : 0.2),
              scale: (idx: number) => (idx === i ? 1 : 0.92),
              y: (idx: number) => (idx === i ? 0 : 20),
              duration: 0.7,
              ease: "none",
            },
            i,
          );
        });
      });

      mm.add("(max-width: 767px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".quote-bubble");
        gsap.set(cards, { autoAlpha: 0, position: "absolute", inset: 0 });
        gsap.set(cards[0], { autoAlpha: 1 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: pinDistance("+=180%", "+=180%"),
            scrub: scrubFeel(0.55, 0.55),
            pin: true,
            ...pinExtras(1),
          },
        });

        cards.forEach((_, i) => {
          if (i === 0) return;
          tl.to(cards[i - 1], { autoAlpha: 0, duration: 0.4, ease: "none" }, i).to(
            cards[i],
            { autoAlpha: 1, duration: 0.4, ease: "none" },
            i,
          );
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="section-pad bg-gradient-to-b from-[#fff5f8] to-[#ffe4ec]"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-24 md:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--pink-hot)]">
            Love letters
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[var(--pink-deep)] md:text-5xl">
            Guests said… aww
          </h2>
        </div>

        <div className="relative mx-auto mt-12 h-[300px] md:h-[260px]">
          {testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="quote-bubble glass-pink absolute inset-x-0 top-1/2 mx-auto max-w-xl -translate-y-1/2 p-6 md:p-8"
            >
              <p className="text-lg leading-relaxed text-[var(--ink)] md:text-xl">
                “{t.quote}”
              </p>
              <footer className="mt-5 text-sm font-bold text-[var(--pink-hot)]">
                {t.name}
                <span className="ml-2 font-medium text-[var(--ink-muted)]">
                  — {t.role}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
