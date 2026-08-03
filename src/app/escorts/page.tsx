import type { Metadata } from "next";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import PopularTags from "@/components/PopularTags";
import ProfileCard from "@/components/ProfileCard";
import SectionHeading from "@/components/SectionHeading";
import { profiles } from "@/data/profiles";
import { siteConfig } from "@/data/site";
import { buildMetadata, serviceSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Bangalore Call Girls Profiles | Verified Escorts Gallery",
  description: `Browse ${profiles.length}+ verified Bangalore call girl profiles with real photos. VIP, Kannada, Russian, housewife, college & independent escorts from ${siteConfig.startingPriceDisplay}.`,
  path: "/escorts",
  keywords: [
    "bangalore call girls profiles",
    "escort gallery bangalore",
    "verified call girls bangalore",
    "vip escorts bangalore photos",
    "kannada call girl profiles",
    "russian escorts bangalore gallery",
  ],
});

export default function EscortsPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema(
          "Bangalore Call Girls Profiles",
          `Verified escort gallery with ${profiles.length} real photo profiles across Bangalore.`
        )}
      />

      <section className="relative overflow-hidden border-b border-white/5 bg-hero-gradient py-14 sm:py-20">
        <div className="container-main max-w-4xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold">
            Verified Gallery · {profiles.length} Profiles
          </p>
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Bangalore Call Girls Profiles — Real Photos
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/55">
            Explore our full gallery of verified companions. Filter by location or category pages,
            or WhatsApp us with a profile name for instant booking from{" "}
            {siteConfig.startingPriceDisplay}.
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
            eyebrow="All Verified"
            title={`${profiles.length} Call Girl Profiles in Bangalore`}
            subtitle="Real photos · VIP, Kannada, Russian, housewife, college, hotel & independent options."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {profiles.map((p) => (
              <ProfileCard key={p.id} profile={p} />
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Found someone you like?"
        subtitle={`Call or WhatsApp ${siteConfig.phone} with the profile name — we confirm availability within minutes.`}
      />
      <PopularTags />
    </>
  );
}
