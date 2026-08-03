"use client";

import Link from "next/link";
import { useState } from "react";
import { navLinks, siteConfig } from "@/data/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-dark-950/90 backdrop-blur-xl">
      <div className="container-main flex h-16 items-center justify-between gap-4 sm:h-18">
        <Link href="/" className="group flex flex-col leading-tight">
          <span className="font-display text-xl font-bold tracking-wide text-gold sm:text-2xl">
            {siteConfig.name}
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-white/40 sm:block">
            Bangalore Escorts
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/70 transition hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a href={siteConfig.social.tel} className="btn-primary !px-4 !py-2 text-sm">
            {siteConfig.phone}
          </a>
          <a
            href={siteConfig.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp !px-4 !py-2 text-sm"
          >
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="text-xl">{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {open && (
        <div className="border-t border-white/5 bg-dark-900 lg:hidden">
          <nav className="container-main flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-white/80 hover:bg-white/5 hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex gap-2 px-3">
              <a href={siteConfig.social.tel} className="btn-primary flex-1 !py-2.5 text-sm">
                {siteConfig.phone}
              </a>
              <a
                href={siteConfig.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp flex-1 !py-2.5 text-sm"
              >
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
