import Image from "next/image";
import Link from "next/link";
import CategoryGrid from "@/components/CategoryGrid";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import HomeSeoContent from "@/components/HomeSeoContent";
import HowItWorks from "@/components/HowItWorks";
import JsonLd from "@/components/JsonLd";
import LocationGrid from "@/components/LocationGrid";
import PopularTags from "@/components/PopularTags";
import ProfileSection from "@/components/ProfileSection";
import ReviewCard from "@/components/ReviewCard";
import SectionHeading from "@/components/SectionHeading";
import Stats from "@/components/Stats";
import TrustBadges from "@/components/TrustBadges";
import { blogPosts } from "@/data/blog";
import { homeFaqs } from "@/data/faqs";
import {
  collegeProfiles,
  fullNightProfiles,
  hotelProfiles,
  housewifeProfiles,
  independentProfiles,
  kannadaProfiles,
  newestProfiles,
  russianProfiles,
  topProfiles,
  vipProfiles,
} from "@/data/profiles";
import { reviews } from "@/data/reviews";
import { siteConfig } from "@/data/site";
import {
  buildMetadata,
  faqSchema,
  localBusinessSchema,
  reviewSchema,
  serviceSchema,
  websiteSchema,
} from "@/lib/seo";

export const metadata = buildMetadata({
  title: `Bangalore Call Girls | ₹3,000/Hr | Escort Service Bangalore | ${siteConfig.name}`,
  description: `Book verified Bangalore call girls with Love To Nights from ₹3,000/hr. Escort service Bangalore — 8+ years trusted, 500+ profiles, 10K+ clients, 4.9★ rating. Call ${siteConfig.phone}. Available 24/7 across Koramangala, Indiranagar, Whitefield & all Bangalore areas.`,
  path: "/",
  keywords: [
    "Bangalore Call Girls",
    "Escort Service Bangalore",
    "Call Girls in Bangalore",
    "Love To Nights",
    "Bangalore Escorts",
    "VIP Call Girls Bangalore",
    "Kannada Call Girl",
    "Hotel Escort Service Bangalore",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          websiteSchema(),
          serviceSchema(
            "Bangalore Call Girls | Escort Service Bangalore",
            `Love To Nights provides verified Bangalore call girls and discreet escort service Bangalore from ₹3,000/hr. Call ${siteConfig.phone}.`
          ),
          faqSchema(homeFaqs),
          reviewSchema(
            reviews.map((r) => ({
              name: r.name,
              rating: r.rating,
              text: r.text,
              date: r.date,
            }))
          ),
        ]}
      />

      {/* Hero — full-bleed banner background */}
      <section className="relative min-h-[88vh] overflow-hidden sm:min-h-[90vh]">
        <Image
          src="/hero-banner.jpg"
          alt="Love To Nights — premium Bangalore escort companionship"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_20%] sm:object-center"
        />
        {/* Dark cinematic overlays for readable type */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-dark-950/75 via-dark-950/55 to-dark-950/92" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-dark-950/70 via-transparent to-dark-950/70" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,10,15,0.35)_70%)]" />

        <div className="container-main relative flex min-h-[88vh] flex-col justify-center py-20 sm:min-h-[90vh] sm:py-24 lg:py-28">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-dark-950/40 px-4 py-1.5 text-xs font-semibold text-gold backdrop-blur-sm sm:text-sm">
              ★ {siteConfig.name} · {siteConfig.claims[0]} · From{" "}
              {siteConfig.startingPriceDisplay}
            </p>
            <h1 className="font-display text-3xl font-bold leading-tight text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)] sm:text-5xl lg:text-6xl">
              Bangalore Call Girls | Escort Service Bangalore by Love To Nights
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
              Book verified call girls in Bangalore from ₹3,000/hr with complete privacy.{" "}
              {siteConfig.stats.profiles} real profiles, {siteConfig.stats.clients} clients,{" "}
              {siteConfig.stats.rating}★ rated — available 24/7 across Koramangala, Indiranagar,
              Whitefield, MG Road and every major Bangalore area.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={siteConfig.social.tel} className="btn-primary min-w-[220px] shadow-lg">
                📞 Call {siteConfig.phone}
              </a>
              <a
                href={siteConfig.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp min-w-[220px] shadow-lg"
              >
                💬 WhatsApp {siteConfig.phone}
              </a>
            </div>
            <p className="mt-4 text-xs text-emerald-400">
              ● Live Now · No Advance Pay · 30–45 Min Delivery · 18+ Only
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-white/10 bg-dark-950/45 p-4 backdrop-blur-md sm:p-6">
            <TrustBadges />
          </div>

          <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-white/10 bg-dark-950/45 p-4 backdrop-blur-md sm:p-6">
            <Stats />
          </div>
        </div>
      </section>

      <ProfileSection
        eyebrow="Handpicked For You"
        title="Top Verified Call Girls in Bangalore"
        subtitle="Discover Love To Nights' most requested companions — accurate photos, fixed rates, citywide outcall."
        profiles={topProfiles}
        viewAllHref="/escorts"
        viewAllLabel="View All Profiles"
      />

      {/* Trust strip */}
      <section className="border-y border-white/5 bg-dark-900/60 py-12">
        <div className="container-main grid gap-8 md:grid-cols-3">
          {[
            {
              title: "100% Verified Profiles",
              desc: "Every Bangalore call girl is personally verified with recent photos — no bait-and-switch listings.",
            },
            {
              title: "Fixed Transparent Pricing",
              desc: "Rates from ₹3,000/hr shown upfront. Confirm once on call — pay only after your companion arrives.",
            },
            {
              title: "Complete Privacy",
              desc: `Discreet hotel and home visits with 24/7 support on ${siteConfig.phone}. Your details stay confidential.`,
            },
          ].map((f) => (
            <div key={f.title} className="text-center md:text-left">
              <h3 className="font-sans text-lg font-bold text-gold">{f.title}</h3>
              <p className="mt-2 text-sm text-white/50">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <HowItWorks />

      <div className="container-main py-6 text-center">
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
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

      <ProfileSection
        className="bg-dark-900/40"
        eyebrow="Just Arrived"
        title="Newest Escorts in Bangalore"
        subtitle="Fresh verified faces ready for discreet evenings across Bangalore."
        profiles={newestProfiles}
        viewAllHref="/escorts"
        viewAllLabel="Browse Full Gallery"
      />

      <ProfileSection
        eyebrow="VIP Elite"
        title="VIP Call Girls in Bangalore"
        subtitle="Premium companions for business dinners, 5-star hotels, and exclusive private evenings."
        profiles={vipProfiles}
        viewAllHref="/locations/vip-call-girls-bangalore"
        viewAllLabel="VIP Call Girls Bangalore"
      />

      <ProfileSection
        className="bg-dark-900/40"
        eyebrow="Local Favourites"
        title="Kannada Call Girl Bangalore"
        subtitle="Genuine Karnataka companions who speak Kannada — ideal for local language comfort."
        profiles={kannadaProfiles}
        viewAllHref="/locations/kannada-call-girl"
        viewAllLabel="Kannada Call Girls"
      />

      <ProfileSection
        eyebrow="European Look"
        title="Russian Escorts in Bangalore"
        subtitle="Tall, elegant foreign-look companions available for VIP hotel and outcall bookings."
        profiles={russianProfiles}
        viewAllHref="/locations/russian-escorts-bangalore"
        viewAllLabel="Russian Escorts Bangalore"
      />

      <ProfileSection
        className="bg-dark-900/40"
        eyebrow="Mature & Discreet"
        title="Housewife Escorts Bangalore"
        subtitle="Warm, experienced companions for discreet home and hotel visits across the city."
        profiles={housewifeProfiles}
        viewAllHref="/locations/housewife-escorts-bangalore"
        viewAllLabel="Housewife Escorts"
      />

      <ProfileSection
        eyebrow="Young & Energetic"
        title="College Girls Bangalore"
        subtitle="Charming student-style profiles for casual evenings — all verified and 18+."
        profiles={collegeProfiles}
        viewAllHref="/locations/college-girls-bangalore"
        viewAllLabel="College Girls Bangalore"
      />

      <ProfileSection
        className="bg-dark-900/40"
        eyebrow="Hotel Ready"
        title="Hotel Escort Service Bangalore"
        subtitle="Discreet 3-star to 5-star hotel specialists with fast lobby-friendly arrivals."
        profiles={hotelProfiles}
        viewAllHref="/locations/hotel-escort-service-bangalore"
        viewAllLabel="Hotel Escort Service"
      />

      <ProfileSection
        eyebrow="Overnight"
        title="Full Night Escort Bangalore"
        subtitle="Overnight packages from evening to morning — perfect for longer companionship."
        profiles={fullNightProfiles}
        viewAllHref="/locations/full-night-escort-bangalore"
        viewAllLabel="Full Night Escorts"
      />

      <ProfileSection
        className="bg-dark-900/40"
        eyebrow="Flexible Booking"
        title="Independent Escorts — Incall & Outcall"
        subtitle="Choose a private incall visit or outcall to your hotel, home, or service apartment."
        profiles={independentProfiles}
        viewAllHref="/escorts"
        viewAllLabel="All Independent Profiles"
      />

      {/* Categories */}
      <section className="section-pad">
        <div className="container-main">
          <SectionHeading
            eyebrow="Explore Categories"
            title="Escort Categories in Bangalore"
            subtitle="Browse Love To Nights by companion style — VIP, Kannada, Russian, hotel, full night and more."
          />
          <div className="mt-10">
            <CategoryGrid />
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={siteConfig.social.tel} className="btn-primary min-w-[220px]">
              📞 Call {siteConfig.phone}
            </a>
            <Link href="/locations" className="btn-outline min-w-[220px] text-center">
              View All Categories & Areas
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews — 10+ */}
      <section className="section-pad bg-dark-900/40">
        <div className="container-main">
          <SectionHeading
            eyebrow="Customer Reviews"
            title="What Clients Say About Love To Nights"
            subtitle={`${siteConfig.stats.rating} ★★★★★ · ${siteConfig.stats.reviews} verified reviews · Escort Service Bangalore`}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-white/45">
            Ready for the same experience? Call{" "}
            <a href={siteConfig.social.tel} className="text-gold hover:underline">
              {siteConfig.phone}
            </a>{" "}
            or WhatsApp us now.
          </p>
        </div>
      </section>

      {/* Long-form SEO: pricing, areas, services */}
      <HomeSeoContent />

      {/* Locations preview */}
      <section className="section-pad bg-dark-900/40">
        <div className="container-main">
          <SectionHeading
            eyebrow="Bangalore Coverage"
            title="Popular Escort Locations in Bangalore"
            subtitle="Strong internal coverage across Bangalore's most requested neighbourhoods — open any area to book faster."
          />
          <div className="mt-10">
            <LocationGrid limit={12} />
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/locations" className="btn-outline min-w-[200px] text-center">
              View All Locations
            </Link>
            <a href={siteConfig.social.tel} className="btn-primary min-w-[200px]">
              📞 Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>

      <FAQ
        items={homeFaqs}
        title="Bangalore Call Girls FAQ"
        subtitle={`Answers about pricing, privacy, delivery time, and booking with Love To Nights. Still unsure? Call ${siteConfig.phone}.`}
      />

      {/* Blog preview */}
      <section className="section-pad bg-dark-900/40">
        <div className="container-main">
          <SectionHeading
            eyebrow="From the Blog"
            title="Escort Guides & Bangalore Insights"
            subtitle="Practical tips on booking safely, pricing, and choosing the right area."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="card-dark block transition hover:border-gold/30"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                  {post.category} · {post.readTime}
                </p>
                <h3 className="mt-2 font-sans text-lg font-bold text-white">{post.title}</h3>
                <p className="mt-2 text-sm text-white/50">{post.excerpt}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/blog" className="btn-outline">
              Read All Articles
            </Link>
          </div>
        </div>
      </section>

      <CTA
        title="Book Verified Bangalore Call Girls Today"
        subtitle={`Love To Nights — escort service Bangalore from ₹3,000/hr. Call or WhatsApp ${siteConfig.phone} for 24/7 discreet booking.`}
      />
      <PopularTags />
    </>
  );
}
