"use client";

import Link from "next/link";
import { Heart, Mail, MapPin, Phone } from "lucide-react";
import { brand, contact, footer, navLinks } from "../../lib/content";

export function Footer() {
  return (
    <footer className="relative z-[1] border-t border-pink-200/60 bg-gradient-to-b from-[#fff5f8] to-[#ffe4ef] text-[var(--ink)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-2xl font-bold text-[var(--pink-deep)]">
            {brand.name}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--ink-muted)]">
            {footer.blurb}
          </p>
          <form
            className="mt-6 flex gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="Your cute email 💌"
              className="w-full rounded-2xl border border-pink-200 bg-white/80 px-3 py-2.5 text-sm outline-none ring-pink-300 focus:ring-2"
            />
            <button type="submit" className="btn-pink !rounded-2xl shrink-0">
              Join
            </button>
          </form>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--pink-hot)]">
            Explore
          </p>
          <ul className="mt-4 space-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm font-semibold opacity-80 hover:opacity-100"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--pink-hot)]">
            Contact
          </p>
          <ul className="mt-4 space-y-3 text-sm text-[var(--ink-muted)]">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 text-[var(--pink-hot)]" />
              {contact.address}
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-[var(--pink-hot)]" />
              <a href={`tel:${contact.phoneTel}`}>{contact.phone}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-[var(--pink-hot)]" />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
          </ul>
          <div className="mt-5 flex items-center gap-3 text-sm font-semibold">
            <Heart size={14} className="text-[var(--pink-hot)]" />
            <a href={contact.social.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <span className="opacity-30">·</span>
            <a href={contact.social.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-pink-200/70 px-4 py-5 text-center text-xs text-[var(--ink-muted)]">
        {footer.copyright}
      </div>
    </footer>
  );
}
