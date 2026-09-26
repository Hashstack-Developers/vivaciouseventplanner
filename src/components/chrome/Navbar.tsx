"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { brand, contact, navLinks } from "../../lib/content";
import { useNavTheme } from "../../lib/nav-theme";

export function Navbar() {
  const { theme } = useNavTheme();
  const [open, setOpen] = useState(false);
  const party = theme === "party";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        party
          ? "bg-[#4a0d2a]/80 text-white"
          : "bg-white/55 text-[var(--ink)]"
      } backdrop-blur-xl border-b ${
        party ? "border-white/10" : "border-pink-200/50"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-[4.5rem] md:px-8">
        <Link href="/#hero" className="flex items-center gap-2.5">
          <Image
            src="/images/logo.jpg"
            alt={brand.name}
            width={48}
            height={48}
            priority
            className="h-11 w-11 rounded-xl object-cover shadow-sm ring-2 ring-pink-200/80 md:h-12 md:w-12"
          />
          <span className="font-display text-lg font-bold tracking-tight md:text-xl">
            {brand.shortName}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold opacity-75 transition hover:opacity-100"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`}
            target="_blank"
            rel="noreferrer"
            className="btn-pink !px-4 !py-2 text-sm"
          >
            Book now
          </a>
        </nav>

        <button
          type="button"
          className="lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className={`border-t lg:hidden ${
              party
                ? "border-white/10 bg-[#4a0d2a]"
                : "border-pink-100 bg-white/95"
            }`}
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-3 py-3 text-base font-semibold"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
