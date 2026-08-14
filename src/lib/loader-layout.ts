/**
 * Loading-screen layout rules — one source of truth for every viewport.
 *
 * Breakpoints (width):
 *   phone     < 480
 *   phablet   480–767
 *   tablet    768–1023
 *   laptop    1024–1439
 *   desktop   1440–1919
 *   wide      ≥ 1920
 *
 * Also accounts for short / landscape heights (phones on their side).
 */

export type LoaderLayout = {
  vw: number;
  vh: number;
  spriteW: number;
  spriteH: number;
  /** Distance from screen center to each character at the START (px). */
  startX: number;
  /** Distance from screen center when they MEET (px). */
  meetX: number;
  bottomPad: number;
  heartSize: number;
  walkDuration: number;
  burstCount: number;
  shardCols: number;
  shardRows: number;
  brandSize: string;
};

const SPRITE_ASPECT = 480 / 560;

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function measureViewport() {
  if (typeof window === "undefined") {
    return { vw: 1440, vh: 900 };
  }
  const vv = window.visualViewport;
  return {
    vw: Math.round(vv?.width ?? window.innerWidth),
    vh: Math.round(vv?.height ?? window.innerHeight),
  };
}

export function getLoaderLayout(vw?: number, vh?: number): LoaderLayout {
  const size = vw != null && vh != null ? { vw, vh } : measureViewport();
  const { vw: w, vh: h } = size;
  const landscape = w > h && h < 600;
  const short = h < 640;

  let spriteH: number;
  if (landscape) {
    spriteH = clamp(h * 0.52, 140, 210);
  } else if (w < 380) {
    spriteH = clamp(h * 0.36, 160, 200);
  } else if (w < 480) {
    spriteH = clamp(h * 0.38, 180, 220);
  } else if (w < 768) {
    spriteH = clamp(h * 0.4, 200, 250);
  } else if (w < 1024) {
    spriteH = clamp(h * 0.42, 230, 300);
  } else if (w < 1440) {
    spriteH = clamp(h * 0.44, 260, 340);
  } else if (w < 1920) {
    spriteH = clamp(h * 0.46, 300, 380);
  } else {
    spriteH = clamp(h * 0.48, 340, 460);
  }

  spriteH = Math.round(spriteH);
  const spriteW = Math.round(spriteH * SPRITE_ASPECT);

  const bottomPad = landscape
    ? Math.max(8, h * 0.04)
    : clamp(h * 0.1, 28, short ? 48 : 88);

  // Keep room above heads for the heart
  const heartSize = w < 768 ? 36 : w < 1440 ? 48 : 56;
  const needed = bottomPad + spriteH + heartSize + 16;
  if (needed > h * 0.92) {
    const shrink = needed - h * 0.9;
    spriteH = Math.round(Math.max(140, spriteH - shrink));
  }

  const spriteWFinal = Math.round(spriteH * SPRITE_ASPECT);

  // Start fully off-screen on every width (no hardcoded 460)
  const startX = Math.round(w / 2 + spriteWFinal / 2 + 20);

  // Meet with a small visual gap. Sprite canvases have transparent padding
  // (~10–25% each side), so a slight box-overlap still looks like a meet.
  const meetX = Math.round(clamp(spriteWFinal * 0.45, 52, spriteWFinal * 0.5));

  const travel = startX - meetX;
  const walkDuration = clamp(travel / 320, 2.1, 3.5);

  return {
    vw: w,
    vh: h,
    spriteW: spriteWFinal,
    spriteH,
    startX,
    meetX,
    bottomPad: Math.round(bottomPad),
    heartSize,
    walkDuration,
    burstCount: w < 768 ? 22 : w < 1440 ? 40 : 55,
    shardCols: w < 768 ? 4 : 8,
    shardRows: w < 768 ? 5 : 6,
    brandSize:
      w < 480 ? "1.75rem" : w < 768 ? "2.25rem" : w < 1440 ? "3.5rem" : "4.5rem",
  };
}
