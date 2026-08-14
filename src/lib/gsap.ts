"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (isMobileViewport()) {
    ScrollTrigger.normalizeScroll(true);
  }
  registered = true;
}

export function isMobileViewport(breakpoint = 768) {
  if (typeof window === "undefined") return false;
  return window.matchMedia(`(max-width: ${breakpoint - 1}px)`).matches;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function stretchPin(value: string, factor: number) {
  const match = value.match(/^\+=(\d+)%$/);
  if (!match) return value;
  return `+=${Math.round(Number(match[1]) * factor)}%`;
}

/** Pin travel distance helper — shorter on mobile, stretched so scenes linger. */
export function pinDistance(desktop: string, mobile?: string) {
  return isMobileViewport()
    ? stretchPin(mobile ?? desktop, 1.35)
    : stretchPin(desktop, 1.55);
}

/** Scrub feel — silkier follow, a bit more lag so motion does not snap. */
export function scrubFeel(desktop: number | boolean = 1, mobile: number | boolean = 0.6) {
  if (typeof desktop === "boolean" || typeof mobile === "boolean") {
    return isMobileViewport() ? mobile : desktop;
  }
  return isMobileViewport() ? Math.min(mobile * 1.35, 1.15) : desktop * 1.25;
}

/** Shared pin extras — anticipatePin; mobile gets overlap guards. */
export function pinExtras(anticipate = 1) {
  const base = { anticipatePin: anticipate };
  if (isMobileViewport()) {
    return { ...base, preventOverlaps: true, fastScrollEnd: false };
  }
  return base;
}

export function canUseWebGL() {
  if (typeof window === "undefined") return false;
  if (isMobileViewport()) return false;
  if (window.matchMedia("(pointer: coarse)").matches) return false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
  };
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory < 4) return false;
  if (prefersReducedMotion()) return false;
  return true;
}

export { gsap, ScrollTrigger };
