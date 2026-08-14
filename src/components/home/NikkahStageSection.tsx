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
import { nikkahStages } from "../../lib/content";
import { dispatchBlush } from "../../lib/nav-theme";

export function NikkahStageSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const el = root.current;
      if (!el || prefersReducedMotion()) return;

      const pieces = gsap.utils.toArray<HTMLElement>(".stage-piece");
      const labels = gsap.utils.toArray<HTMLElement>(".stage-label");
      gsap.set(pieces, { autoAlpha: 0, y: 40, scale: 0.9 });
      gsap.set(labels, { autoAlpha: 0.35 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: pinDistance("+=380%", "+=280%"),
          scrub: scrubFeel(1, 0.55),
          pin: true,
          ...pinExtras(1),
          onEnter: () => dispatchBlush(),
          onEnterBack: () => dispatchBlush(),
        },
      });

      pieces.forEach((_, i) => {
        tl.to(
          pieces[i],
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: "none" },
          i,
        ).to(
          labels,
          {
            autoAlpha: (idx: number) => (idx === i ? 1 : 0.35),
            scale: (idx: number) => (idx === i ? 1.05 : 1),
            duration: 0.4,
            ease: "none",
          },
          i,
        );
      });

      tl.fromTo(
        ".stage-couple",
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.6, ease: "none" },
        pieces.length - 0.2,
      );
    },
    { scope: root },
  );

  return (
    <section
      id="nikkah"
      ref={root}
      className="section-pad bg-gradient-to-b from-[#fff5f8] via-[#ffe4ec] to-[#fce7f3]"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-20 md:grid-cols-[1fr_1.15fr] md:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--pink-hot)]">
            Nikkah film
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[var(--pink-deep)] md:text-5xl">
            Watch the stage assemble
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
            Scroll and see floor, floral arch, pillars, seats & glow land one by one — like building your Nikkah set on film.
          </p>
          <ul className="mt-8 space-y-2">
            {nikkahStages.map((s) => (
              <li
                key={s.id}
                className="stage-label glass-pink px-4 py-3 text-sm font-semibold text-[var(--ink)]"
              >
                <span className="text-[var(--pink-hot)]">{s.title}</span>
                <span className="mt-0.5 block text-xs font-medium text-[var(--ink-muted)]">
                  {s.body}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stage visual */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-pink-200/80 bg-gradient-to-b from-[#fffaf7] to-[#fbcfe8] shadow-[0_30px_80px_rgba(190,24,93,0.18)] md:aspect-square md:max-w-none">
          {/* floor */}
          <div className="stage-piece absolute inset-x-6 bottom-6 h-16 rounded-full bg-gradient-to-r from-pink-200 via-rose-100 to-pink-200 opacity-90 shadow-inner" />
          {/* petals path */}
          <div className="stage-piece absolute bottom-20 left-1/2 h-28 w-16 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.35),transparent_70%)]" />
          {/* arch */}
          <div className="stage-piece absolute left-1/2 top-[18%] h-40 w-56 -translate-x-1/2 rounded-t-full border-[10px] border-b-0 border-pink-300/90 bg-transparent shadow-[0_-8px_30px_rgba(244,114,182,0.25)]" />
          <div className="stage-piece absolute left-[18%] top-[22%] text-2xl">🌸</div>
          <div className="stage-piece absolute right-[18%] top-[22%] text-2xl">🌸</div>
          {/* pillars */}
          <div className="stage-piece absolute bottom-20 left-[16%] h-44 w-6 rounded-full bg-gradient-to-t from-pink-400 to-white shadow-lg" />
          <div className="stage-piece absolute bottom-20 right-[16%] h-44 w-6 rounded-full bg-gradient-to-t from-pink-400 to-white shadow-lg" />
          {/* seats */}
          <div className="stage-piece absolute bottom-24 left-[32%] h-14 w-14 rounded-t-xl bg-white shadow-md ring-2 ring-pink-200" />
          <div className="stage-piece absolute bottom-24 right-[32%] h-14 w-14 rounded-t-xl bg-white shadow-md ring-2 ring-pink-200" />
          {/* lights */}
          <div className="stage-piece absolute left-1/2 top-[8%] h-20 w-40 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,255,255,0.95),rgba(251,207,232,0.2),transparent_70%)]" />
          <div className="stage-piece absolute inset-x-10 top-10 flex justify-between text-lg opacity-80">
            <span>✨</span>
            <span>✨</span>
            <span>✨</span>
          </div>
          {/* couple emoji reveal */}
          <div className="stage-couple absolute bottom-[7.5rem] left-1/2 -translate-x-1/2 text-3xl md:text-4xl">
            👰🤵
          </div>
          <p className="absolute bottom-2 left-0 right-0 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--pink-deep)]/70">
            Nikkah stage build
          </p>
        </div>
      </div>
    </section>
  );
}
