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

/** Pin travel distance helper — shorter on mobile. */
export function pinDistance(desktop: string, mobile?: string) {
  return isMobileViewport() ? (mobile ?? desktop) : desktop;
}

/** Scrub feel — softer on mobile. */
export function scrubFeel(desktop: number | boolean = 1, mobile: number | boolean = 0.6) {
  return isMobileViewport() ? mobile : desktop;
}

/** Shared pin extras — anticipatePin; mobile gets overlap guards. */
export function pinExtras(anticipate = 1) {
  const base = { anticipatePin: anticipate };
  if (isMobileViewport()) {
    return { ...base, preventOverlaps: true, fastScrollEnd: true };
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
