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
import { discoBeats } from "../../lib/content";
import { dispatchParty, dispatchBlush } from "../../lib/nav-theme";

export function DiscoSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const el = root.current;
      if (!el || prefersReducedMotion()) return;

      const beats = gsap.utils.toArray<HTMLElement>(".disco-beat");
      gsap.set(beats, { autoAlpha: 0, y: 24 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: pinDistance("+=300%", "+=220%"),
          scrub: scrubFeel(1, 0.55),
          pin: true,
          ...pinExtras(1),
          onEnter: () => dispatchParty(),
          onEnterBack: () => dispatchParty(),
          onLeave: () => dispatchBlush(),
          onLeaveBack: () => dispatchBlush(),
        },
      });

      tl.fromTo(
        ".disco-ball",
        { rotate: -20, scale: 0.7, autoAlpha: 0 },
        { rotate: 25, scale: 1, autoAlpha: 1, duration: 1.2, ease: "none" },
      )
        .fromTo(
          ".disco-beam",
          { scaleY: 0, autoAlpha: 0 },
          {
            scaleY: 1,
            autoAlpha: 0.85,
            stagger: 0.1,
            duration: 0.8,
            ease: "none",
            transformOrigin: "top center",
          },
          0.3,
        )
        .fromTo(
          ".disco-spot",
          { autoAlpha: 0 },
          { autoAlpha: 1, stagger: 0.15, duration: 0.5, ease: "none" },
          0.5,
        );

      beats.forEach((b, i) => {
        tl.to(b, { autoAlpha: 1, y: 0, duration: 0.5, ease: "none" }, 0.8 + i * 0.45);
      });
    },
    { scope: root },
  );

  return (
    <section
      id="disco"
      ref={root}
      className="section-pad relative bg-gradient-to-b from-[#3b0a24] via-[#5b1038] to-[#2a0618] text-white"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="disco-spot absolute left-[10%] top-[20%] h-40 w-40 rounded-full bg-pink-500/35 blur-3xl" />
        <div className="disco-spot absolute right-[15%] top-[30%] h-48 w-48 rounded-full bg-fuchsia-400/30 blur-3xl" />
        <div className="disco-spot absolute bottom-[20%] left-[40%] h-56 w-56 rounded-full bg-rose-300/25 blur-3xl" />
        <div className="disco-spot absolute left-[55%] top-[8%] h-32 w-32 rounded-full bg-white/20 blur-2xl" />
        <div className="disco-spot absolute right-[8%] bottom-[12%] h-44 w-44 rounded-full bg-pink-200/20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-24 md:grid-cols-2 md:px-8">
        <div className="relative mx-auto flex h-72 w-full max-w-sm items-start justify-center md:h-96">
          {/* beams */}
          {[ -28, -12, 0, 12, 28 ].map((rot, i) => (
            <div
              key={i}
              className="disco-beam absolute top-16 h-64 w-8 origin-top rounded-full bg-gradient-to-b from-pink-300/80 via-fuchsia-400/30 to-transparent"
              style={{ transform: `rotate(${rot}deg)` }}
            />
          ))}
          <div className="disco-ball relative z-10 mt-4 flex h-28 w-28 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_30%,#fff,#f9a8d4_40%,#db2777_75%,#831843)] shadow-[0_0_60px_rgba(244,114,182,0.55)] md:h-36 md:w-36">
            <div className="grid grid-cols-4 gap-1 opacity-70">
              {Array.from({ length: 16 }).map((_, i) => (
                <span key={i} className="h-2 w-2 rounded-sm bg-white/50" />
              ))}
            </div>
          </div>
          <div className="absolute bottom-4 left-1/2 h-3 w-40 -translate-x-1/2 rounded-full bg-white/10 blur-sm" />
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-pink-300">
            Disco lighting
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
            Lights that make the night dance
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-pink-100/80 md:text-base">
            No sun & moon drama — just proper party lighting: disco ball, beams, fog & DJ glow for receptions and birthdays.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {discoBeats.map((b) => (
              <div
                key={b.id}
                className="disco-beat rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-xl"
              >
                <h3 className="font-display text-lg font-bold text-pink-200">
                  {b.title}
                </h3>
                <p className="mt-1 text-xs text-pink-100/75">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
