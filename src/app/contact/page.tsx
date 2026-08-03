import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import PopularTags from "@/components/PopularTags";
import { siteConfig } from "@/data/site";
import { breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Love To Nights | Book Bangalore Escorts 24/7",
  description: `Contact Love To Nights 24/7 — Call ${siteConfig.phone} or WhatsApp for verified Bangalore call girls. Fast booking, no advance payment.`,
  path: "/contact",
  keywords: [
    "Contact Love To Nights",
    "Bangalore Call Girl Number",
    "Escort Booking Bangalore",
    "+91-9202124850",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact" }]} />

      <section className="border-b border-white/5 bg-hero-gradient py-14 sm:py-20">
        <div className="container-main max-w-3xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gold">
            24/7 Booking Desk
          </p>
          <h1 className="text-3xl font-bold text-white sm:text-5xl">
            Contact {siteConfig.name}
          </h1>
          <p className="mt-4 text-white/55">
            Reach us anytime for availability, ETAs, and discreet bookings across Bangalore. Official
            number: {siteConfig.phone}.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-main grid max-w-4xl gap-6 md:grid-cols-2">
          <a
            href={siteConfig.social.tel}
            className="card-dark block text-center transition hover:border-gold/40"
          >
            <p className="text-3xl">📞</p>
            <h2 className="mt-3 font-sans text-xl font-bold text-white">Call Now</h2>
            <p className="mt-2 text-lg font-semibold text-gold">{siteConfig.phone}</p>
            <p className="mt-1 text-sm text-white/45">Instant booking assistance · 24/7</p>
          </a>
          <a
            href={siteConfig.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="card-dark block text-center transition hover:border-gold/40"
          >
            <p className="text-3xl">💬</p>
            <h2 className="mt-3 font-sans text-xl font-bold text-white">WhatsApp</h2>
            <p className="mt-2 text-lg font-semibold text-gold">{siteConfig.phone}</p>
            <p className="mt-1 text-sm text-white/45">Share your area & preferences</p>
          </a>
          <div className="card-dark text-center md:col-span-2">
            <p className="text-3xl">✉️</p>
            <h2 className="mt-3 font-sans text-xl font-bold text-white">Email</h2>
            <a href={`mailto:${siteConfig.email}`} className="mt-2 inline-block text-gold">
              {siteConfig.email}
            </a>
            <p className="mt-3 text-sm text-white/45">
              Serving {siteConfig.address.city}, {siteConfig.address.state} · Adults 18+ only
            </p>
          </div>
        </div>

        <div className="container-main mt-12 max-w-4xl prose-dark">
          <h2>How to Book Quickly</h2>
          <p>
            Call or WhatsApp {siteConfig.phone} with your preferred area, time window, and companion
            style. Our desk confirms a verified match, shares the rate and ETA, then arranges{" "}
            <Link href="/locations/outcall-escort-bangalore">outcall</Link> or{" "}
            <Link href="/locations/incall-escort-bangalore">incall</Link>. No advance payment is
            required.
          </p>
          <h2>Popular Booking Destinations</h2>
          <p>
            Clients frequently book in{" "}
            <Link href="/locations/koramangala-call-girls">Koramangala</Link>,{" "}
            <Link href="/locations/indiranagar-call-girls">Indiranagar</Link>,{" "}
            <Link href="/locations/whitefield-call-girls">Whitefield</Link>,{" "}
            <Link href="/locations/mg-road-call-girls">MG Road</Link>, and{" "}
            <Link href="/locations/hsr-layout-call-girls">HSR Layout</Link>. Prefer a category first?
            Explore <Link href="/locations/vip-call-girls-bangalore">VIP</Link>,{" "}
            <Link href="/locations/russian-escorts-bangalore">Russian</Link>, or{" "}
            <Link href="/locations/hotel-escort-service-bangalore">hotel escorts</Link>.
          </p>
          <p>
            See the full <Link href="/escorts">profile gallery</Link>, check{" "}
            <Link href="/pricing">pricing</Link>, or browse every{" "}
            <Link href="/locations">Bangalore location</Link> before you call.
          </p>
        </div>
      </section>

      <PopularTags />
    </>
  );
}
