"use client";

import Image from "next/image";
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
import { services } from "../../lib/content";
import { dispatchBlush } from "../../lib/nav-theme";

export function ServicesSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const el = root.current;
      if (!el || prefersReducedMotion()) return;

      const cards = gsap.utils.toArray<HTMLElement>(".service-slide");
      gsap.set(cards, { autoAlpha: 0, y: 28, scale: 0.96 });
      gsap.set(cards[0], { autoAlpha: 1, y: 0, scale: 1 });
      gsap.set(".service-bar", {
        scaleX: 1 / cards.length,
        transformOrigin: "left center",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: pinDistance("+=400%", "+=300%"),
          scrub: scrubFeel(1, 0.55),
          pin: true,
          ...pinExtras(1),
          onEnter: () => dispatchBlush(),
          onEnterBack: () => dispatchBlush(),
        },
      });

      cards.forEach((_, i) => {
        if (i === 0) return;
        tl.to(
          cards[i - 1],
          { autoAlpha: 0, y: -18, scale: 0.96, duration: 0.45, ease: "none" },
          i,
        )
          .to(cards[i], { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "none" }, i)
          .to(
            ".service-bar",
            { scaleX: (i + 1) / cards.length, duration: 0.45, ease: "none" },
            i,
          );
      });
    },
    { scope: root },
  );

  return (
    <section
      id="services"
      ref={root}
      className="section-pad bg-gradient-to-b from-[#fff5f8] to-[var(--cream)]"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col px-4 py-24 md:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--pink-hot)]">
            Services
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[var(--pink-deep)] md:text-5xl">
            Celebrations we dress up
          </h2>
        </div>

        <div className="relative mt-10 min-h-[380px] md:min-h-[440px]">
          {services.map((s) => (
            <article
              key={s.id}
              className="service-slide glass-pink absolute inset-0 overflow-hidden"
            >
              <div className="relative h-52 bg-[#1a0a10] md:h-60">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width:768px) 100vw, 800px"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--pink-deep)]/85 to-transparent pt-10">
                  <h3 className="px-5 pb-4 font-display text-2xl font-bold text-white md:text-3xl">
                    {s.title}
                  </h3>
                </div>
              </div>
              <p className="p-5 text-sm leading-relaxed text-[var(--ink-muted)] md:p-6 md:text-base">
                {s.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-pink-100">
          <div className="service-bar h-full origin-left rounded-full bg-gradient-to-r from-[var(--pink-mid)] to-[var(--pink-hot)]" />
        </div>
      </div>
    </section>
  );
}
