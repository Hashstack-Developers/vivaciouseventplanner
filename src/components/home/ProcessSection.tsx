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
import { processSteps } from "../../lib/content";
import { dispatchBlush } from "../../lib/nav-theme";

export function ProcessSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const el = root.current;
      if (!el || prefersReducedMotion()) return;

      const steps = gsap.utils.toArray<HTMLElement>(".proc-step");
      gsap.set(steps, { autoAlpha: 0.3 });
      gsap.set(steps[0], { autoAlpha: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: pinDistance("+=280%", "+=200%"),
          scrub: scrubFeel(1, 0.55),
          pin: true,
          ...pinExtras(1),
          onEnter: () => dispatchBlush(),
          onEnterBack: () => dispatchBlush(),
        },
      });

      tl.fromTo(
        ".proc-glow",
        { scaleX: 0 },
        { scaleX: 1 / steps.length, duration: 0.5, ease: "none", transformOrigin: "left" },
      );

      steps.forEach((_, i) => {
        if (i === 0) return;
        tl.to(steps[i - 1], { autoAlpha: 0.3, duration: 0.35, ease: "none" }, i)
          .to(steps[i], { autoAlpha: 1, duration: 0.35, ease: "none" }, i)
          .to(
            ".proc-glow",
            { scaleX: (i + 1) / steps.length, duration: 0.35, ease: "none" },
            i,
          );
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="section-pad bg-gradient-to-b from-[var(--cream)] to-[#ffe8f0]"
    >
      <div className="mx-auto w-full max-w-4xl px-4 py-24 md:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--pink-hot)]">
            How we work
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[var(--pink-deep)] md:text-5xl">
            From sweet chat to sparkle
          </h2>
        </div>

        <div className="glass-pink relative mt-12 overflow-hidden p-6 md:p-10">
          <div className="proc-glow absolute inset-y-0 left-0 w-full origin-left bg-gradient-to-r from-pink-200/50 to-transparent" />
          <div className="relative space-y-5">
            {processSteps.map((s, i) => (
              <div key={s.id} className="proc-step flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--pink-mid)] to-[var(--pink-hot)] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--pink-deep)]">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ink-muted)]">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
