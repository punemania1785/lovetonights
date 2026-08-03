import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import LocationSeoBody from "@/components/LocationSeoBody";
import PopularTags from "@/components/PopularTags";
import PricingTable from "@/components/PricingTable";
import ProfileCard from "@/components/ProfileCard";
import ReviewCard from "@/components/ReviewCard";
import SectionHeading from "@/components/SectionHeading";
import { categories, getCategoryBySlug } from "@/data/categories";
import {
  getLocationBySlug,
  getLocationPages,
  getRelatedLocations,
  locations,
} from "@/data/locations";
import { pricingTable } from "@/data/pricing";
import { profiles } from "@/data/profiles";
import { siteConfig } from "@/data/site";
import {
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
  reviewSchema,
  serviceSchema,
} from "@/lib/seo";
import { formatPrice } from "@/lib/utils";

type Props = { params: { slug: string } };

const DEFAULT_CATEGORY_SLUGS = [
  "vip-call-girls-bangalore",
  "kannada-call-girl",
  "hotel-escort-service-bangalore",
  "outcall-escort-bangalore",
  "full-night-escort-bangalore",
  "housewife-escorts-bangalore",
];

function getPage(slug: string) {
  return getLocationBySlug(slug) || getCategoryBySlug(slug);
}

export function generateStaticParams() {
  const all = [...locations, ...categories];
  return all.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const page = getPage(params.slug);
  if (!page) return {};
  return buildMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/locations/${page.slug}`,
    keywords: page.keywords,
  });
}

function locationSchema(page: NonNullable<ReturnType<typeof getPage>>) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.name,
    description: page.metaDescription,
    url: `${siteConfig.url}/locations/${page.slug}`,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      telephone: siteConfig.phone,
      url: siteConfig.url,
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: siteConfig.stats.rating,
        reviewCount: siteConfig.stats.reviews,
        bestRating: 5,
        worstRating: 1,
      },
    },
    areaServed: {
      "@type": "Place",
      name: `${page.shortName}, Bangalore`,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: page.startingPrice,
      availability: "https://schema.org/InStock",
    },
  };
}

export default function LocationOrCategoryPage({ params }: Props) {
  const page = getPage(params.slug);
  if (!page) notFound();

  const related = getRelatedLocations(page.nearbySlugs);
  const catSlugs =
    page.categorySlugs && page.categorySlugs.length
      ? page.categorySlugs
      : page.type === "location"
        ? DEFAULT_CATEGORY_SLUGS
        : [];
  const categoryLinks = catSlugs.map((s) => getCategoryBySlug(s)).filter(Boolean);
  const pageProfiles = profiles
    .filter(
      (p) =>
        p.locationSlug === page.slug ||
        p.categorySlug === page.slug ||
        page.nearbySlugs.includes(p.locationSlug)
    )
    .slice(0, 8);
  const fallbackProfiles = pageProfiles.length ? pageProfiles : profiles.slice(0, 8);

  const localReviews = page.reviews.map((r, i) => ({
    id: `${page.slug}-r${i}`,
    name: r.name,
    initial: r.name[0],
    location: `${page.shortName}, Bangalore`,
    date: r.date,
    rating: r.rating,
    text: r.text,
    keyword: r.keyword,
  }));

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Locations", href: "/locations" },
    { name: page.shortName },
  ];

  const crumbSchemaItems = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
    { name: page.name, path: `/locations/${page.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          locationSchema(page),
          serviceSchema(page.name, page.metaDescription, page.shortName, page.startingPrice),
          faqSchema(page.faqs),
          breadcrumbSchema(crumbSchemaItems),
          ...(page.reviews.length
            ? [
                reviewSchema(
                  page.reviews.map((r) => ({
                    name: r.name,
                    rating: r.rating,
                    text: r.text,
                    date: r.date,
                  })),
                  page.name
                ),
              ]
            : []),
        ]}
      />

      <Breadcrumbs items={crumbs} />

      <section className="relative overflow-hidden border-b border-white/5 bg-hero-gradient py-14 sm:py-20">
        <div className="container-main max-w-4xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold">
            {siteConfig.name} · {page.type === "location" ? "Location" : "Category"} · From{" "}
            {formatPrice(page.startingPrice)}/hr
          </p>
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {page.h1}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/55">{page.blurb}</p>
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
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {page.highlights.map((h) => (
              <span
                key={h}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60"
              >
                {h}
              </span>
            ))}
          </div>
        </div>
      </section>

      {page.landmarks && page.landmarks.length > 0 && (
        <section className="border-b border-white/5 bg-dark-900/50 py-8">
          <div className="container-main">
            <p className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-gold">
              Popular spots we cover in {page.shortName}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {page.landmarks.map((l) => (
                <span
                  key={l}
                  className="rounded-lg border border-white/10 bg-dark-800 px-3 py-1.5 text-xs text-white/65"
                >
                  {l}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-pad">
        <div className="container-main max-w-4xl">
          <LocationSeoBody content={page.description} areaName={page.shortName} />

          <div className="prose-dark mt-10">
            <h2>Why Choose {siteConfig.name} in {page.shortName}</h2>
            <ul>
              {page.whyChoose.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-pad bg-dark-900/40">
        <div className="container-main">
          <SectionHeading
            title={`Available Companions — ${page.shortName}`}
            subtitle={`Verified Love To Nights profiles popular for ${page.shortName} bookings.`}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {fallbackProfiles.map((p) => (
              <ProfileCard key={p.id} profile={p} />
            ))}
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/escorts" className="btn-outline min-w-[200px] text-center">
              View All Profiles
            </Link>
            <a href={siteConfig.social.tel} className="btn-primary min-w-[200px]">
              📞 Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>

      {categoryLinks.length > 0 && (
        <section className="section-pad">
          <div className="container-main">
            <SectionHeading
              title={
                page.type === "category"
                  ? `Related Categories`
                  : `Categories Available in ${page.shortName}`
              }
              subtitle={
                page.type === "category"
                  ? "Explore similar companion styles clients often book together."
                  : "Explore companion types frequently booked in this area."
              }
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {categoryLinks.map((c) =>
                c ? (
                  <Link
                    key={c.slug}
                    href={`/locations/${c.slug}`}
                    className="rounded-xl border border-white/5 bg-dark-800 px-4 py-4 transition hover:border-gold/40"
                  >
                    <p className="font-semibold text-white hover:text-gold">{c.shortName}</p>
                    <p className="mt-1 text-xs text-white/45 line-clamp-2">{c.blurb}</p>
                    <p className="mt-2 text-xs font-semibold text-gold">
                      From {formatPrice(c.startingPrice)}/hr →
                    </p>
                  </Link>
                ) : null
              )}
            </div>
          </div>
        </section>
      )}

      <section className="section-pad bg-dark-900/40">
        <div className="container-main max-w-4xl">
          <SectionHeading
            title={`${page.shortName} Pricing Table`}
            subtitle={`Transparent Love To Nights rates for ${page.shortName}. Confirm exact pricing on ${siteConfig.phone}.`}
          />
          <div className="mt-8">
            <PricingTable rows={pricingTable} />
          </div>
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

      {localReviews.length > 0 && (
        <section className="section-pad">
          <div className="container-main">
            <SectionHeading
              title={`${page.shortName} Client Reviews`}
              subtitle={`Real feedback from clients who booked ${page.name.toLowerCase()} with Love To Nights.`}
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {localReviews.map((r) => (
                <ReviewCard key={r.id} review={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <FAQ
        items={page.faqs}
        title={`${page.shortName} FAQs`}
        subtitle={`Common questions about ${page.name}. Call ${siteConfig.phone} for live help.`}
      />

      {related.length > 0 && (
        <section className="section-pad bg-dark-900/40">
          <div className="container-main">
            <SectionHeading
              title={
                page.type === "category"
                  ? `${page.shortName} Available Across Bangalore`
                  : "Related Locations"
              }
              subtitle={
                page.type === "category"
                  ? `Book ${page.shortName.toLowerCase()} in these popular Bangalore areas — or call ${siteConfig.phone}.`
                  : "Explore nearby Bangalore areas with dedicated Love To Nights coverage."
              }
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="rounded-xl border border-white/5 bg-dark-800 p-4 transition hover:border-gold/40"
                >
                  <h3 className="font-sans font-bold text-white hover:text-gold">
                    {loc.shortName} Call Girls
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-white/45">{loc.blurb}</p>
                </Link>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link href="/locations" className="text-sm text-gold hover:underline">
                View all {getLocationPages().length}+ locations →
              </Link>
            </div>
          </div>
        </section>
      )}

      <CTA
        title={`Book ${page.shortName} Call Girls with Love To Nights`}
        subtitle={`Verified escort service in ${page.shortName} from ${formatPrice(page.startingPrice)}/hr. Call or WhatsApp ${siteConfig.phone} — no advance payment.`}
      />
      <PopularTags />
    </>
  );
}
