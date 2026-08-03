import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import LocationGrid from "@/components/LocationGrid";
import CategoryGrid from "@/components/CategoryGrid";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import PopularTags from "@/components/PopularTags";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/data/site";
import { breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Bangalore Call Girl Locations | All Areas Covered",
  description: `Browse escort service across all major Bangalore areas — Koramangala, Indiranagar, Whitefield, MG Road, Electronic City, HSR and 25+ more. From ₹3,000/hr. Call ${siteConfig.phone}.`,
  path: "/locations",
  keywords: [
    "Bangalore Call Girls Locations",
    "Escort Service Bangalore Areas",
    "Call Girls Near Me Bangalore",
    "Love To Nights Locations",
  ],
});

export default function LocationsIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
        ])}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Locations" }]} />

      <section className="border-b border-white/5 bg-hero-gradient py-14 sm:py-20">
        <div className="container-main max-w-3xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gold">
            Citywide Coverage
          </p>
          <h1 className="text-3xl font-bold text-white sm:text-5xl">
            Bangalore Call Girls — All Locations
          </h1>
          <p className="mt-4 text-white/55">
            Verified companions available across 30+ Bangalore neighbourhoods with Love To Nights.
            Choose your area for local details, pricing, and fast 30–45 minute delivery.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
        </div>
      </section>

      <section className="section-pad">
        <div className="container-main">
          <SectionHeading
            title="Popular Areas"
            subtitle="Major neighbourhoods with dedicated escort coverage — no orphan pages, every area linked."
          />
          <div className="mt-10">
            <LocationGrid />
          </div>
        </div>
      </section>

      <section className="section-pad bg-dark-900/40">
        <div className="container-main">
          <SectionHeading
            title="Browse by Category"
            subtitle="Prefer a companion type? Explore VIP, Model, Russian, Kannada, hotel visits and more."
          />
          <div className="mt-10">
            <CategoryGrid />
          </div>
        </div>
      </section>

      <CTA
        title="Tell us your area — we'll handle the rest"
        subtitle={`Call or WhatsApp ${siteConfig.phone} with your location for the nearest verified companion.`}
      />
      <PopularTags />
    </>
  );
}
