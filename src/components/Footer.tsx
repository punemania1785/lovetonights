import Link from "next/link";
import { footerLinks, siteConfig } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-dark-900 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-10">
      <div className="container-main section-pad !pb-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="font-display text-2xl font-bold text-gold">
              {siteConfig.name}
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              Bangalore&apos;s trusted escort service with {siteConfig.stats.profiles} verified
              profiles, {siteConfig.stats.years} years of discretion, and transparent pricing from{" "}
              {siteConfig.startingPriceDisplay}.
            </p>
            <div className="mt-4 space-y-2 text-sm text-white/60">
              <p>
                <span className="text-white/35">Call: </span>
                <a href={siteConfig.social.tel} className="font-semibold text-gold hover:underline">
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <span className="text-white/35">WhatsApp: </span>
                <a
                  href={siteConfig.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-gold hover:underline"
                >
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-gold">
                  {siteConfig.email}
                </a>
              </p>
              <p className="text-white/40">
                {siteConfig.address.city}, {siteConfig.address.state} · Available 24/7 · 18+ Only
              </p>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-sans text-sm font-bold uppercase tracking-wider text-gold">
              Services
            </h3>
            <ul className="space-y-2">
              {footerLinks.services.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/55 hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-sans text-sm font-bold uppercase tracking-wider text-gold">
              Locations
            </h3>
            <ul className="space-y-2">
              {footerLinks.locations.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/55 hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/locations" className="text-sm text-gold hover:underline">
                  View all locations →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-sans text-sm font-bold uppercase tracking-wider text-gold">
              Company
            </h3>
            <ul className="space-y-2">
              {footerLinks.company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/55 hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-2">
              <a href={siteConfig.social.tel} className="btn-primary !py-2.5 text-center text-sm">
                📞 {siteConfig.phone}
              </a>
              <a
                href={siteConfig.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp !py-2.5 text-center text-sm"
              >
                💬 WhatsApp Now
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/5 pt-6 text-center text-xs text-white/35">
          <p>
            © {year} {siteConfig.name}. All rights reserved. Adults 18+ only.
          </p>
          <p className="mt-2">
            This website promotes adult companionship services for consenting adults aged 18 and
            above. Please read our{" "}
            <Link href="/disclaimer" className="text-gold/70 hover:text-gold">
              Disclaimer
            </Link>
            ,{" "}
            <Link href="/privacy" className="text-gold/70 hover:text-gold">
              Privacy Policy
            </Link>
            , and{" "}
            <Link href="/terms" className="text-gold/70 hover:text-gold">
              Terms
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
