import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import PopularTags from "@/components/PopularTags";
import Stats from "@/components/Stats";
import { siteConfig } from "@/data/site";
import { breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Love To Nights | Bangalore's Trusted Escort Agency",
  description: `Learn about Love To Nights — 8+ years trusted escort service in Bangalore with 500+ verified profiles, 10K+ clients, and a 4.9★ rating. Call ${siteConfig.phone}.`,
  path: "/about",
  keywords: [
    "About Love To Nights",
    "Bangalore Escort Agency",
    "Trusted Call Girl Service Bangalore",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About" }]} />

      <section className="border-b border-white/5 bg-hero-gradient py-14 sm:py-20">
        <div className="container-main max-w-3xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gold">About Us</p>
          <h1 className="text-3xl font-bold text-white sm:text-5xl">
            About Love To Nights — Bangalore&apos;s Premier Escort Service
          </h1>
          <p className="mt-4 text-white/55">
            Discretion, verification, and transparent pricing — built for adults who refuse fake
            listings and advance scams.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-main max-w-3xl prose-dark">
          <p>
            {siteConfig.name} was built for clients who are tired of fake photos, advance scams, and
            last-minute price hikes. For {siteConfig.stats.years} years we have operated as a
            verification-first escort service in Bangalore — listing only companions we personally
            confirm before they appear in our gallery.
          </p>
          <p>
            Today we serve {siteConfig.stats.clients} clients across{" "}
            <Link href="/locations/koramangala-call-girls">Koramangala</Link>,{" "}
            <Link href="/locations/indiranagar-call-girls">Indiranagar</Link>,{" "}
            <Link href="/locations/whitefield-call-girls">Whitefield</Link>,{" "}
            <Link href="/locations/electronic-city-call-girls">Electronic City</Link>,{" "}
            <Link href="/locations/mg-road-call-girls">MG Road</Link>, and 25+ other neighbourhoods.
            Our promise is simple: real profiles, fixed rates from {siteConfig.startingPriceDisplay},
            30–45 minute delivery, and absolute privacy.
          </p>

          <h2>Our Mission</h2>
          <p>
            We believe adult companionship should feel organised and respectful. That means clear
            communication on {siteConfig.phone}, honest ETAs, and companions who match the photos you
            approved. Whether you book{" "}
            <Link href="/locations/vip-call-girls-bangalore">VIP call girls</Link>,{" "}
            <Link href="/locations/kannada-call-girl">Kannada companions</Link>, or a discreet{" "}
            <Link href="/locations/hotel-escort-service-bangalore">hotel escort visit</Link>, the
            process stays the same: verify, confirm, meet, then pay.
          </p>

          <h2>Our Standards</h2>
          <ul>
            <li>100% photo and identity verification with regular re-checks</li>
            <li>No advance payment or registration fees — ever</li>
            <li>24/7 receptionist support via call and WhatsApp on {siteConfig.phone}</li>
            <li>Adults 18+ only — strict age compliance for clients and companions</li>
            <li>
              Citywide <Link href="/locations/outcall-escort-bangalore">outcall</Link> with select{" "}
              <Link href="/locations/incall-escort-bangalore">incall</Link> options
            </li>
            <li>
              Transparent <Link href="/pricing">pricing</Link> published before dispatch
            </li>
          </ul>

          <h2>Why Clients Stay With Love To Nights</h2>
          <p>
            Consistency builds trust. Our {siteConfig.stats.rating}★ reputation comes from thousands
            of discreet bookings where companions arrived on time, looked like their profiles, and
            respected boundaries. Browse the full{" "}
            <Link href="/escorts">escort gallery</Link>, explore every{" "}
            <Link href="/locations">Bangalore location page</Link>, or contact the desk directly when
            you are ready to book.
          </p>
        </div>
        <div className="container-main mt-12">
          <Stats />
        </div>
      </section>

      <CTA title={`Experience the ${siteConfig.name} difference`} />
      <PopularTags />
    </>
  );
}
