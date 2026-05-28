"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { navLinks, utilityLinks } from "@/data/content/siteContent";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#faf7f2]/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-5 px-6 py-4 sm:px-10 lg:py-5">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7b2635]"
          onClick={() => setIsMenuOpen(false)}
        >
          <Image
            src="/circle-logo.png"
            alt="Neutral Zone Creations"
            width={1254}
            height={1254}
            priority
            className="h-12 w-12 rounded-full shadow-sm ring-1 ring-[#7b2635]/20"
          />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0d2742] sm:text-sm sm:tracking-[0.24em]">
            Neutral Zone Creations
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-stone-700 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition hover:text-[#7b2635] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7b2635]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden flex-wrap items-center gap-5 text-sm font-semibold text-[#7b2635] lg:flex">
          {utilityLinks.map((link) => (
            <button
              key={link}
              type="button"
              className="transition hover:text-[#0d2742] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7b2635]"
            >
              {link}
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#7b2635]/20 bg-white/50 text-[#0d2742] shadow-sm transition hover:border-[#7b2635]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635] lg:hidden"
        >
          <span className="sr-only">
            {isMenuOpen ? "Close menu" : "Open menu"}
          </span>
          <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
            <span
              className={`h-0.5 rounded-full bg-current transition ${
                isMenuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 rounded-full bg-current transition ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 rounded-full bg-current transition ${
                isMenuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`border-t border-stone-200/80 bg-[#faf7f2] px-6 shadow-[0_18px_45px_rgba(13,39,66,0.08)] sm:px-10 lg:hidden ${
          isMenuOpen ? "block" : "hidden"
        }`}
      >
        <nav aria-label="Mobile navigation" className="py-5">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-base font-semibold text-[#0d2742] transition hover:bg-white/70 hover:text-[#7b2635] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 border-t border-stone-200/80 pt-5">
            {utilityLinks.map((link) => (
              <button
                key={link}
                type="button"
                className="rounded-full border border-[#7b2635]/15 bg-white/55 px-3 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#7b2635] transition hover:border-[#7b2635]/35 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635]"
              >
                {link}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
