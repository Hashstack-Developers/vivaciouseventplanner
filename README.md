# Vivacious Event Planner

Cute pink & cream event-planning site for **Vivacious Event Planner** (Lahore) — glassmorphism UI, decor objects, Nikkah stage film, disco lighting, GSAP scroll cinema.

## Stack

- Next.js (App Router) + React + TypeScript + Tailwind CSS v4
- GSAP + ScrollTrigger + `@gsap/react`
- Lenis smooth scroll on desktop only
- Three.js / R3F / Drei — soft pink hero orbs (desktop only)
- Framer Motion — mobile menu + scroll-to-top
- Lucide icons
- Theme: deep/light pink + cream white, Quicksand + Nunito

## Develop

```bash
npm install
npm run dev
```

```bash
npm run build
npm start
```

## Edit content

All copy, contact, services, stats, and package ballparks live in:

`src/lib/content.ts`

## Homepage film — section order

1. **Hero** — floating decor + glass card (+ desktop pink WebGL orbs)
2. **Decor** — roses, balloons, ribbons, lanterns (glassmorphism cards)
3. **Nikkah stage** — scroll builds floor → arch → pillars → seats → glow
4. **Disco lights** — disco ball, beams, party fog (navbar party mode)
5. **Services** — Mehndi / Nikkah / Birthday reel
6. **Stats** — pink particle pop
7. **Process** — sweet chat → sparkle
8. **Portfolio** — horizontal scrub (desktop)
9. **Testimonials** — one quote at a time on mobile
10. **Inquiry** — cute package estimator + WhatsApp

Also: `/about`, `/gallery`, loader, WhatsApp FAB, scroll-to-top, footer.

## Tweaking pins & colors

| What | Where |
|------|--------|
| Pin travel lengths | Each section’s `pinDistance("+=N%", …)` call |
| Scrub softness | `scrubFeel(desktop, mobile)` in `src/lib/gsap.ts` |
| Brand colors | `--pink-deep`, `--pink-hot`, `--cream` in `src/app/globals.css` |
| Breakpoint | `768px` via `gsap.matchMedia` / `isMobileViewport()` |

## Business defaults (from existing site)

- Phone / WhatsApp: `+92 324 4449 229`
- Address: `#86 Main Boulevard, Sami Town, Lahore`
- Instagram: `@vivaciouseventplanner`
