"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  isMobileViewport,
  pinDistance,
  pinExtras,
  prefersReducedMotion,
  registerGsap,
  scrubFeel,
} from "../../lib/gsap";
import { stats } from "../../lib/content";
import { dispatchBlush } from "../../lib/nav-theme";

export function StatsSection() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const el = root.current;
      const canvas = canvasRef.current;
      if (!el || !canvas || prefersReducedMotion()) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const resize = () => {
        canvas.width = canvas.offsetWidth * devicePixelRatio;
        canvas.height = canvas.offsetHeight * devicePixelRatio;
        ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      };
      resize();
      window.addEventListener("resize", resize);

      const count = isMobileViewport() ? 36 : 90;
      const particles = Array.from({ length: count }, () => ({
        x: canvas.offsetWidth / 2,
        y: canvas.offsetHeight / 2,
        vx: (Math.random() - 0.5) * 7,
        vy: (Math.random() - 0.5) * 7,
        r: 1.5 + Math.random() * 2.5,
        life: 0,
      }));

      let shatter = 0;
      const draw = () => {
        ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
        if (shatter <= 0) return;
        particles.forEach((p) => {
          p.x += p.vx * shatter;
          p.y += p.vy * shatter;
          p.life += 0.02;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(219,39,119,${Math.max(0, 0.8 - p.life)})`;
          ctx.fill();
        });
      };

      const counters = { v0: 0, v1: 0, v2: 0, v3: 0 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: pinDistance("+=220%", "+=170%"),
          scrub: scrubFeel(1, 0.55),
          pin: true,
          ...pinExtras(1),
          onEnter: () => dispatchBlush(),
          onEnterBack: () => dispatchBlush(),
        },
      });

      tl.to(counters, {
        v0: stats[0].value,
        v1: stats[1].value,
        v2: stats[2].value,
        v3: stats[3].value,
        duration: 1.3,
        ease: "none",
        onUpdate: () => {
          const nodes = el.querySelectorAll<HTMLElement>(".stat-num");
          nodes[0].textContent = `${Math.round(counters.v0)}${stats[0].suffix}`;
          nodes[1].textContent = `${Math.round(counters.v1).toLocaleString()}${stats[1].suffix}`;
          nodes[2].textContent = `${Math.round(counters.v2)}${stats[2].suffix}`;
          nodes[3].textContent = `${Math.round(counters.v3)}${stats[3].suffix}`;
        },
      })
        .to(
          { t: 0 },
          {
            t: 1,
            duration: 0.7,
            ease: "none",
            onUpdate() {
              shatter = (this.targets()[0] as { t: number }).t;
              if (shatter < 0.05) {
                particles.forEach((p) => {
                  p.x = canvas.offsetWidth / 2;
                  p.y = canvas.offsetHeight / 2;
                  p.life = 0;
                });
              }
              draw();
            },
          },
          1.1,
        )
        .fromTo(
          ".stat-card",
          { y: 30, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.6, ease: "none" },
          1.4,
        );

      return () => window.removeEventListener("resize", resize);
    },
    { scope: root },
  );

  return (
    <section
      id="stats"
      ref={root}
      className="section-pad bg-gradient-to-b from-[#ffe4ec] to-[#fff5f8]"
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-24 text-center md:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--pink-hot)]">
          Love notes in numbers
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold text-[var(--pink-deep)] md:text-5xl">
          Pretty proof we show up
        </h2>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="stat-card glass-pink p-5">
              <p className="stat-num font-display text-3xl font-bold text-[var(--pink-hot)] md:text-4xl">
                0{s.suffix}
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
