import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `Page Not Found | ${siteConfig.name}`,
  description: `The page you requested was not found. Browse Bangalore call girls, locations, or contact Love To Nights on ${siteConfig.phone}.`,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient py-20 sm:py-28">
      <div className="container-main max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold">404 Error</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-white/55">
          This link may be outdated or mistyped. Explore verified Bangalore call girls with{" "}
          {siteConfig.name}, or call us for live booking help.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary min-w-[180px]">
            Go to Homepage
          </Link>
          <Link href="/locations" className="btn-outline min-w-[180px] text-center">
            Browse Locations
          </Link>
        </div>
        <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={siteConfig.social.tel} className="btn-primary min-w-[220px]">
            📞 Call {siteConfig.phone}
          </a>
          <a
            href={siteConfig.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp min-w-[220px]"
          >
            💬 WhatsApp {siteConfig.phone}
          </a>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm">
          <Link href="/escorts" className="text-gold hover:underline">
            Escort Gallery
          </Link>
          <span className="text-white/20">·</span>
          <Link href="/pricing" className="text-gold hover:underline">
            Pricing
          </Link>
          <span className="text-white/20">·</span>
          <Link href="/contact" className="text-gold hover:underline">
            Contact
          </Link>
          <span className="text-white/20">·</span>
          <Link href="/blog" className="text-gold hover:underline">
            Blog
          </Link>
        </div>
      </div>
    </section>
  );
}
