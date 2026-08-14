"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  pinDistance,
  pinExtras,
  prefersReducedMotion,
  registerGsap,
  scrubFeel,
} from "../../lib/gsap";
import { contact, packages } from "../../lib/content";
import { dispatchBlush } from "../../lib/nav-theme";

function formatPkr(n: number) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function InquirySection() {
  const root = useRef<HTMLElement>(null);
  const [eventType, setEventType] = useState<string>(packages.eventTypes[0].id);
  const [guestTier, setGuestTier] = useState<string>(packages.guestTiers[0].id);
  const [extras, setExtras] = useState<string[]>([]);

  useGSAP(
    () => {
      registerGsap();
      const el = root.current;
      if (!el || prefersReducedMotion()) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          ".inquiry-box",
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: pinDistance("+=110%"),
              scrub: scrubFeel(0.8),
              pin: true,
              ...pinExtras(1),
              onEnter: () => dispatchBlush(),
              onEnterBack: () => dispatchBlush(),
            },
          },
        );
      });

      mm.add("(max-width: 767px)", () => {
        dispatchBlush();
        gsap.fromTo(
          ".inquiry-box",
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 75%", once: true },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const estimate = useMemo(() => {
    const type = packages.eventTypes.find((e) => e.id === eventType);
    const guests = packages.guestTiers.find((g) => g.id === guestTier);
    if (!type?.base || guests?.multiplier == null) return { kind: "contact" as const };
    const extrasTotal = packages.extras
      .filter((e) => extras.includes(e.id))
      .reduce((sum, e) => sum + e.price, 0);
    const total = Math.round(type.base * guests.multiplier + extrasTotal);
    if (total >= packages.contactThreshold) return { kind: "contact" as const };
    return { kind: "ballpark" as const, total };
  }, [eventType, guestTier, extras]);

  const wa = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    `Hi Vivacious 💕 — interested in a ${eventType} for ${guestTier} guests.`,
  )}`;

  return (
    <section
      id="inquiry"
      ref={root}
      className="section-pad bg-gradient-to-b from-[#ffe4ec] to-[var(--cream)]"
    >
      <div className="inquiry-box mx-auto w-full max-w-3xl px-4 py-24 md:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--pink-hot)]">
            Book the vibe
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[var(--pink-deep)] md:text-5xl">
            Cute package estimator
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-[var(--ink-muted)]">
            Ballpark for smaller parties. Big custom dreams → we quote with love.
          </p>
        </div>

        <div className="glass-pink mt-10 space-y-6 p-5 md:p-8">
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Event type
            </span>
            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-pink-200 bg-white/90 px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-pink-300"
            >
              {packages.eventTypes.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.label}
                  {e.base == null ? " — custom quote" : ""}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Guests
            </span>
            <select
              value={guestTier}
              onChange={(e) => setGuestTier(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-pink-200 bg-white/90 px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-pink-300"
            >
              {packages.guestTiers.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.label}
                  {g.multiplier == null ? " — contact" : ""}
                </option>
              ))}
            </select>
          </label>

          <fieldset>
            <legend className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Pretty extras
            </legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {packages.extras.map((ex) => {
                const on = extras.includes(ex.id);
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() =>
                      setExtras((prev) =>
                        on ? prev.filter((id) => id !== ex.id) : [...prev, ex.id],
                      )
                    }
                    className={`rounded-2xl border px-3 py-3 text-left text-sm transition ${
                      on
                        ? "border-[var(--pink-hot)] bg-pink-100"
                        : "border-pink-200 bg-white/80"
                    }`}
                  >
                    <span className="font-bold text-[var(--pink-deep)]">{ex.label}</span>
                    <span className="mt-1 block text-xs text-[var(--ink-muted)]">
                      + {formatPkr(ex.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="rounded-2xl border border-pink-200 bg-gradient-to-br from-pink-50 to-rose-100 p-5 text-center">
            {estimate.kind === "ballpark" ? (
              <>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  Ballpark
                </p>
                <p className="mt-2 font-display text-3xl font-bold text-[var(--pink-deep)]">
                  {formatPkr(estimate.total)}
                </p>
              </>
            ) : (
              <>
                <p className="font-display text-2xl font-bold text-[var(--pink-deep)]">
                  Contact for quote 💕
                </p>
                <p className="mt-2 text-sm text-[var(--ink-muted)]">
                  This celebration deserves a personal plan.
                </p>
              </>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <a href={wa} target="_blank" rel="noreferrer" className="btn-pink">
              WhatsApp us
            </a>
            <Link href={`mailto:${contact.email}`} className="btn-ghost">
              Discovery call
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
