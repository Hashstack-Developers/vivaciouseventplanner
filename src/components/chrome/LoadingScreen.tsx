"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { brand } from "../../lib/content";
import { getLoaderLayout, type LoaderLayout } from "../../lib/loader-layout";

type Firework = {
  x: number;
  y: number;
  particles: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    color: string;
    size: number;
  }[];
};

const COLORS = ["#db2777", "#f472b6", "#fb7185", "#fda4af", "#fff", "#fce7f3", "#e879f9"];

const BRIDE_FRAMES = [
  "/images/loader/bride-seq-1.png",
  "/images/loader/bride-seq-2.png",
  "/images/loader/bride-seq-3.png",
  "/images/loader/bride-seq-4.png",
];

const GROOM_FRAMES = [
  "/images/loader/groom-seq-1.png?v=left",
  "/images/loader/groom-seq-2.png?v=left",
  "/images/loader/groom-seq-3.png?v=left",
  "/images/loader/groom-seq-4.png?v=left",
];

const FRAME_MS = 130;

function createBurst(x: number, y: number, count: number): Firework {
  return {
    x,
    y,
    particles: Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 6;
      return {
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 1.5 + Math.random() * 2.5,
      };
    }),
  };
}

function loadImages(srcs: string[]): Promise<HTMLImageElement[]> {
  return Promise.all(
    srcs.map(
      (src) =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new window.Image();
          img.decoding = "async";
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = src;
        }),
    ),
  );
}

function WalkSprite({
  frames,
  playing,
  width,
  height,
  className,
}: {
  frames: string[];
  playing: boolean;
  width: number;
  height: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);
  const playingRef = useRef(playing);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    let cancelled = false;
    let raf = 0;
    let last = 0;

    loadImages(frames).then((imgs) => {
      if (cancelled) return;
      imagesRef.current = imgs;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const draw = (idx: number) => {
        const img = imagesRef.current[idx];
        if (!img) return;
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
      };

      draw(frameRef.current % imgs.length);

      const loop = (t: number) => {
        raf = requestAnimationFrame(loop);
        if (!playingRef.current) return;
        if (t - last < FRAME_MS) return;
        last = t;
        frameRef.current = (frameRef.current + 1) % imagesRef.current.length;
        draw(frameRef.current);
      };
      raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [frames, width, height]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width, height, maxWidth: "100%" }}
      aria-hidden
    />
  );
}

export function LoadingScreen() {
  const rootRef = useRef<HTMLDivElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);
  const [walking, setWalking] = useState(true);
  const [ready, setReady] = useState(false);
  const [layout, setLayout] = useState<LoaderLayout | null>(null);
  const frozenLayout = useRef<LoaderLayout | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const apply = () => {
      if (frozenLayout.current) return;
      setLayout(getLoaderLayout());
    };
    apply();
    window.addEventListener("resize", apply);
    window.visualViewport?.addEventListener("resize", apply);
    return () => {
      window.removeEventListener("resize", apply);
      window.visualViewport?.removeEventListener("resize", apply);
    };
  }, []);

  useEffect(() => {
    Promise.all([loadImages(BRIDE_FRAMES), loadImages(GROOM_FRAMES)])
      .then(() => setReady(true))
      .catch(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!ready || !layout) return;
    if (startedRef.current) return;
    startedRef.current = true;
    if (prefersReducedMotion()) {
      setDone(true);
      return;
    }

    frozenLayout.current = layout;
    document.body.style.overflow = "hidden";

    const root = rootRef.current;
    const canvas = fxRef.current;
    if (!root || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { vw, startX, meetX, walkDuration, burstCount } = layout;

    const resizeFx = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeFx();
    window.addEventListener("resize", resizeFx);

    const fireworks: Firework[] = [];
    let raf = 0;
    let running = true;

    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const fw = fireworks[i];
        let alive = false;
        fw.particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.06;
          p.life -= 0.012;
          if (p.life <= 0) return;
          alive = true;
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        });
        if (!alive) fireworks.splice(i, 1);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    const boom = () => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      fireworks.push(createBurst(W * 0.5, H * 0.38, burstCount));
      fireworks.push(createBurst(W * 0.3, H * 0.32, burstCount * 0.7));
      fireworks.push(createBurst(W * 0.7, H * 0.32, burstCount * 0.7));
      if (W >= 768) {
        fireworks.push(createBurst(W * 0.45, H * 0.22, burstCount * 0.55));
        fireworks.push(createBurst(W * 0.55, H * 0.5, burstCount * 0.7));
      }
      window.setTimeout(() => {
        fireworks.push(createBurst(W * 0.22, H * 0.42, burstCount * 0.55));
        fireworks.push(createBurst(W * 0.78, H * 0.4, burstCount * 0.55));
      }, 160);
    };

    const ctxG = gsap.context(() => {
      const shards = gsap.utils.toArray<HTMLElement>(".loader-shard");
      gsap.set(shards, { autoAlpha: 0 });
      gsap.set(".loader-flash", { autoAlpha: 0 });
      gsap.set(".loader-brand", { autoAlpha: 0, scale: 0.85 });
      gsap.set(".loader-tag", { autoAlpha: 0, y: 8 });
      gsap.set(".loader-heart-pop", { scale: 0, autoAlpha: 0, y: 16 });
      gsap.set(".loader-iris", { clipPath: "circle(0% at 50% 50%)" });
      gsap.set(".loader-orb", { autoAlpha: 0, scale: 0.15 });
      gsap.set(".loader-ring", { autoAlpha: 0, scale: 0.25, xPercent: -50, yPercent: -50 });
      gsap.set(".loader-bride", {
        xPercent: -50,
        x: -startX,
        autoAlpha: 1,
      });
      gsap.set(".loader-groom", {
        xPercent: -50,
        x: startX,
        autoAlpha: 1,
      });

      const tl = gsap.timeline({
        onComplete: () => {
          running = false;
          cancelAnimationFrame(raf);
          document.body.style.overflow = "";
          setDone(true);
        },
      });

      tl.to(".loader-bride", {
        x: -meetX,
        duration: walkDuration,
        ease: "none",
      })
        .to(
          ".loader-groom",
          {
            x: meetX,
            duration: walkDuration,
            ease: "none",
          },
          "<",
        )
        .add(() => setWalking(false))
        .to(".loader-heart-pop", {
          scale: 1,
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          ease: "back.out(2)",
        })
        .to({}, { duration: 0.35 })
        .to(".loader-flash", { autoAlpha: 1, duration: 0.1 })
        .add(() => {
          boom();
          raf = requestAnimationFrame(tick);
        })
        .to(".loader-flash", { autoAlpha: 0, duration: 0.3 })
        .to(
          [".loader-bride", ".loader-groom", ".loader-heart-pop"],
          { autoAlpha: 0, scale: 1.12, duration: 0.25, ease: "power2.in" },
          "<",
        )
        .set(".loader-shatter", { autoAlpha: 1 })
        .set(shards, { autoAlpha: 1 })
        .to(
          shards,
          {
            x: () => gsap.utils.random(-window.innerWidth * 0.7, window.innerWidth * 0.7),
            y: () => gsap.utils.random(-window.innerHeight * 0.7, window.innerHeight * 0.7),
            rotation: () => gsap.utils.random(-180, 180),
            scale: () => gsap.utils.random(0.2, 0.7),
            autoAlpha: 0,
            duration: 1,
            stagger: { each: 0.01, from: "center" },
            ease: "power3.out",
          },
          "-=0.05",
        )
        .to(
          ".loader-brand",
          { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(1.4)" },
          "-=0.5",
        )
        .to(".loader-tag", { autoAlpha: 1, y: 0, duration: 0.35 }, "-=0.2")
        .to({}, { duration: vw < 768 ? 0.55 : 0.8 })
        .fromTo(
          ".loader-ring",
          { autoAlpha: 0, scale: 0.2, xPercent: -50, yPercent: -50 },
          {
            autoAlpha: 0.9,
            scale: 1.05,
            xPercent: -50,
            yPercent: -50,
            duration: 0.4,
            stagger: 0.06,
            ease: "power2.out",
          },
        )
        .fromTo(
          ".loader-orb",
          { autoAlpha: 0, scale: 0.12 },
          { autoAlpha: 1, scale: 1, duration: 0.45, stagger: 0.05, ease: "power2.out" },
          "<+0.05",
        )
        .to(
          ".loader-iris",
          { clipPath: "circle(160% at 50% 50%)", duration: 0.5, ease: "power3.in" },
          "<",
        )
        .to([".loader-brand", ".loader-tag"], { autoAlpha: 0, duration: 0.25 }, "<")
        .to(
          ".loader-orb",
          { autoAlpha: 0, scale: 1.4, duration: 0.35, stagger: 0.03, ease: "power2.in" },
        )
        .to(
          ".loader-ring",
          {
            autoAlpha: 0,
            scale: 1.6,
            xPercent: -50,
            yPercent: -50,
            duration: 0.35,
            stagger: 0.03,
            ease: "power2.in",
          },
          "<",
        )
        .to(root, { autoAlpha: 0, duration: 0.45, ease: "power2.inOut" }, "-=0.15");
    }, root);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resizeFx);
      document.body.style.overflow = "";
      ctxG.revert();
      startedRef.current = false;
      frozenLayout.current = null;
    };
  }, [ready, layout]);

  const shardCount = useMemo(() => {
    if (!layout) return 48;
    return layout.shardCols * layout.shardRows;
  }, [layout]);

  if (done) return null;

  const L = layout;
  const heartBottom = L ? L.bottomPad + L.spriteH + 8 : 120;

  return (
    <div
      ref={rootRef}
      className="loader-root fixed inset-0 z-[100] overflow-hidden overscroll-none bg-gradient-to-b from-[#fff5f8] via-[#ffe4ec] to-[#fce7f3] touch-none"
      style={{
        width: "100vw",
        height: "100dvh",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
      aria-hidden
    >
      <div className="pointer-events-none absolute -left-[15%] top-[8%] h-[40vw] max-h-72 w-[40vw] max-w-72 rounded-full bg-pink-300/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-[12%] bottom-[12%] h-[45vw] max-h-80 w-[45vw] max-w-80 rounded-full bg-rose-200/50 blur-3xl" />
      <div
        className="pointer-events-none absolute left-1/2 h-px w-[min(90vw,640px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-pink-300/35 to-transparent"
        style={{ bottom: L ? L.bottomPad - 4 : "16%" }}
      />

      {(!ready || !L) && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center px-4 text-center text-sm font-bold text-[var(--pink-hot)]">
          Preparing the walk…
        </div>
      )}

      {L && (
        <div
          className="loader-heart-pop pointer-events-none invisible absolute left-1/2 z-30 -translate-x-1/2 opacity-0"
          style={{
            bottom: heartBottom,
            fontSize: L.heartSize,
            lineHeight: 1,
          }}
        >
          💖
        </div>
      )}

      {L && (
        <div
          className="absolute inset-x-0 z-10"
          style={{ bottom: 0, paddingBottom: L.bottomPad }}
        >
          <div
            className="relative mx-auto w-full overflow-visible"
            style={{ height: L.spriteH, maxWidth: "100%" }}
          >
            <div className="loader-bride absolute bottom-0 left-1/2 will-change-transform opacity-0">
              <WalkSprite
                frames={BRIDE_FRAMES}
                playing={walking && ready}
                width={L.spriteW}
                height={L.spriteH}
                className="drop-shadow-[0_16px_24px_rgba(157,23,77,0.2)]"
              />
            </div>

            <div className="loader-groom absolute bottom-0 left-1/2 will-change-transform opacity-0">
              <WalkSprite
                frames={GROOM_FRAMES}
                playing={walking && ready}
                width={L.spriteW}
                height={L.spriteH}
                className="drop-shadow-[0_16px_24px_rgba(157,23,77,0.2)]"
              />
            </div>
          </div>
        </div>
      )}

      {L && (
        <div className="loader-shatter pointer-events-none absolute inset-0 z-20 opacity-0">
          <div
            className="grid h-full w-full"
            style={{
              gridTemplateColumns: `repeat(${L.shardCols}, 1fr)`,
              gridTemplateRows: `repeat(${L.shardRows}, 1fr)`,
            }}
          >
            {Array.from({ length: shardCount }).map((_, i) => (
              <div
                key={i}
                className="loader-shard border border-white/25"
                style={{
                  background:
                    i % 3 === 0
                      ? "linear-gradient(135deg, #fbcfe8, #f9a8d4)"
                      : i % 3 === 1
                        ? "linear-gradient(135deg, #ffe4e6, #fff5f8)"
                        : "linear-gradient(135deg, #fce7f3, #db2777)",
                }}
              />
            ))}
          </div>
        </div>
      )}

      <canvas ref={fxRef} className="pointer-events-none absolute inset-0 z-30 h-full w-full" />
      <div className="loader-iris pointer-events-none absolute inset-0 z-[55] bg-[#050308]" />
      <div className="pointer-events-none absolute inset-0 z-[56]">
        <div className="loader-ring absolute left-1/2 top-1/2 h-[18vmin] w-[18vmin] rounded-full border border-white/30 opacity-0" />
        <div className="loader-ring absolute left-1/2 top-1/2 h-[34vmin] w-[34vmin] rounded-full border border-white/25 opacity-0" />
        <div className="loader-ring absolute left-1/2 top-1/2 h-[52vmin] w-[52vmin] rounded-full border border-white/20 opacity-0" />
        <div className="loader-orb absolute left-[12%] top-[18%] h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.28),transparent_70%)] opacity-0 md:h-52 md:w-52" />
        <div className="loader-orb absolute right-[10%] top-[22%] h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(251,207,232,0.22),transparent_70%)] opacity-0 md:h-40 md:w-40" />
        <div className="loader-orb absolute left-[22%] bottom-[16%] h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.2),transparent_70%)] opacity-0 md:h-60 md:w-60" />
        <div className="loader-orb absolute right-[18%] bottom-[20%] h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.2),transparent_70%)] opacity-0 md:h-48 md:w-48" />
        <div className="loader-orb absolute left-[46%] top-[38%] h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.26),transparent_70%)] opacity-0 md:h-36 md:w-36" />
      </div>

      <div className="pointer-events-none absolute inset-0 z-50 flex flex-col items-center justify-center px-4 text-center">
        <p
          className="loader-brand invisible font-display font-bold text-[var(--pink-deep)] opacity-0"
          style={{ fontSize: L?.brandSize ?? "2.5rem", lineHeight: 1.1 }}
        >
          {brand.shortName}
        </p>
        <p className="loader-tag invisible mt-3 max-w-[90vw] text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--pink-hot)] opacity-0 sm:text-xs md:text-sm">
          Your celebration starts now ✨
        </p>
      </div>
    </div>
  );
}
