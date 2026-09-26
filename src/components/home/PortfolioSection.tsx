"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  pinExtras,
  prefersReducedMotion,
  registerGsap,
  scrubFeel,
} from "../../lib/gsap";
import { portfolio } from "../../lib/content";
import { dispatchBlush } from "../../lib/nav-theme";

export function PortfolioSection() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const el = root.current;
      const row = track.current;
      if (!el || !row || prefersReducedMotion()) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const getScroll = () => Math.max(0, row.scrollWidth - window.innerWidth + 64);
        gsap.to(row, {
          x: () => -getScroll(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${getScroll()}`,
            scrub: scrubFeel(1),
            pin: true,
            ...pinExtras(1),
            invalidateOnRefresh: true,
            onEnter: () => dispatchBlush(),
            onEnterBack: () => dispatchBlush(),
          },
        });
      });

      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          ".port-card",
          { y: 24, autoAlpha: 0 },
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
      id="portfolio"
      ref={root}
      className="section-pad bg-gradient-to-b from-[#ffe8f0] to-[#fff5f8]"
    >
      <div className="w-full py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--pink-hot)]">
            Portfolio
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[var(--pink-deep)] md:text-5xl">
            Moments we dressed
          </h2>
        </div>

        <div
          ref={track}
          className="mt-10 flex flex-col gap-4 px-4 md:w-max md:flex-row md:gap-5 md:px-8"
        >
          {portfolio.map((p) => (
            <article
              key={p.title}
              className="port-card relative h-64 w-full shrink-0 overflow-hidden rounded-[1.75rem] ring-2 ring-pink-200/70 md:h-[400px] md:w-[320px]"
            >
              <Image
                src={p.image}
                alt={p.title}
                fill
                className="object-cover object-center"
                sizes="320px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--pink-deep)]/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 p-5 text-white">
                <h3 className="font-display text-xl font-bold">{p.title}</h3>
                <p className="text-sm text-pink-100">{p.place}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
