"use client";

import Image from "next/image";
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
import { decorCategories } from "../../lib/content";
import { dispatchBlush } from "../../lib/nav-theme";

function catFromProgress(progress: number) {
  const n = decorCategories.length;
  return Math.min(n - 1, Math.floor(progress * n * 0.999));
}

export function DecorSection() {
  const root = useRef<HTMLElement>(null);
  const [cat, setCat] = useState(0);
  const catRef = useRef(0);

  useEffect(() => {
    decorCategories.forEach((c) => {
      const img = new window.Image();
      img.src = c.film;
      c.types.forEach((t) => {
        const typeImg = new window.Image();
        typeImg.src = t.image;
      });
    });
  }, []);

  useEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    gsap.fromTo(
      root.current.querySelector(".decor-title"),
      { autoAlpha: 0, y: 10 },
      { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out", overwrite: "auto" },
    );
  }, [cat]);

  useGSAP(
    () => {
      registerGsap();
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      const playReel = (pinEnd: string, scrub: number | boolean) => {
        dispatchBlush();

        const shots = el.querySelectorAll<HTMLElement>(".decor-film-shot");
        const rows = el.querySelectorAll<HTMLElement>(".decor-type-row");
        gsap.set(shots, { autoAlpha: 0, scale: 1 });
        gsap.set(rows, { autoAlpha: 0, y: 28 });
        shots.forEach((s, i) => {
          s.style.zIndex = String(i);
        });
        if (shots[0]) gsap.set(shots[0], { autoAlpha: 1, scale: 1 });
        if (rows[0]) gsap.set(rows[0], { autoAlpha: 1, y: 0 });

        if (prefersReducedMotion()) {
          shots.forEach((s, i) => gsap.set(s, { autoAlpha: i === 0 ? 1 : 0 }));
          rows.forEach((r, i) => gsap.set(r, { autoAlpha: i === 0 ? 1 : 0, y: 0 }));
          return;
        }

        gsap.set(".decor-progress", { scaleX: 0, transformOrigin: "left center" });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: pinEnd,
            scrub,
            pin: true,
            ...pinExtras(1),
            onEnter: () => dispatchBlush(),
            onEnterBack: () => dispatchBlush(),
            onUpdate: (self) => {
              const next = catFromProgress(self.progress);
              if (next === catRef.current) return;
              catRef.current = next;
              setCat(next);
            },
          },
        });

        const hold = 1.2;
        shots.forEach((shotEl, i) => {
          if (i === 0) {
            gsap.set(shotEl, { scale: 1, autoAlpha: 1 });
            return;
          }
          const at = i * hold;
          // Soft crossfade only — full frame, no zoom crop
          tl.to(
            shots[i - 1],
            { autoAlpha: 0, duration: hold * 0.65 },
            at - hold * 0.22,
          )
            .fromTo(
              shotEl,
              { autoAlpha: 0, scale: 1 },
              { autoAlpha: 1, scale: 1, duration: hold * 0.65 },
              at - hold * 0.22,
            )
            .to(rows[i - 1], { autoAlpha: 0, y: -16, duration: hold * 0.35 }, at - hold * 0.18)
            .fromTo(
              rows[i],
              { autoAlpha: 0, y: 24 },
              { autoAlpha: 1, y: 0, duration: hold * 0.4 },
              at - hold * 0.12,
            );
        });

        tl.to(".decor-progress", { scaleX: 1, duration: shots.length * hold }, 0);
      };

      mm.add("(min-width: 768px)", () => {
        playReel(pinDistance("+=480%"), scrubFeel(1.1, 0.8));
      });

      mm.add("(max-width: 767px)", () => {
        playReel(pinDistance("+=360%", "+=360%"), scrubFeel(0.85, 0.85));
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const active = decorCategories[cat];

  return (
    <section
      id="decor"
      ref={root}
      className="relative min-h-[100svh] overflow-hidden bg-[#1a0a10] text-white"
    >
      <div className="absolute inset-0 overflow-hidden bg-[#1a0a10]">
        {decorCategories.map((c) => (
          <img
            key={c.id}
            src={c.film}
            alt={c.title}
            className="decor-film-shot absolute inset-0 h-full w-full object-cover object-center will-change-transform"
            draggable={false}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-[#1a0a10] via-[#1a0a10]/35 to-[#1a0a10]/20" />
      <div className="pointer-events-none absolute inset-0 z-[3] bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(26,10,16,0.45)_100%)]" />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-5 pb-8 pt-24 md:px-12 md:pb-10 lg:px-16">
        <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-pink-200 md:text-xs">
          Decor reel · {String(cat + 1).padStart(2, "0")} /{" "}
          {String(decorCategories.length).padStart(2, "0")}
        </p>
        <h2 className="decor-title mt-3 font-display text-[2.4rem] font-bold leading-[0.95] tracking-tight md:text-6xl lg:text-7xl">
          {active.title}
        </h2>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/80 md:text-base">
          {active.line}
        </p>

        <div className="relative mt-7 min-h-[8.5rem] md:min-h-[11rem]">
          {decorCategories.map((c) => (
            <div
              key={c.id}
              className="decor-type-row absolute inset-x-0 top-0 flex gap-2 overflow-x-auto md:gap-3"
            >
              {c.types.map((t) => (
                <article
                  key={t.id}
                  className="relative h-28 w-[7.5rem] shrink-0 overflow-hidden rounded-xl bg-[#1a0a10] ring-1 ring-white/25 md:h-40 md:w-52"
                >
                  <Image
                    src={t.image}
                    alt={t.label}
                    fill
                    className="object-cover object-center"
                    sizes="208px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <h3 className="absolute bottom-2 left-2 right-2 font-display text-xs font-bold text-white md:text-sm">
                    {t.label}
                  </h3>
                </article>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-5 h-[3px] w-48 overflow-hidden rounded-full bg-white/25 md:w-72">
          <div className="decor-progress h-full origin-left rounded-full bg-gradient-to-r from-pink-300 to-[var(--pink-hot)]" />
        </div>
        <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.24em] text-white/60">
          Scroll — categories play like a reel
        </p>
      </div>
    </section>
  );
}
