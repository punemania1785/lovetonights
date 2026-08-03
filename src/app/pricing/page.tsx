import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import PopularTags from "@/components/PopularTags";
import PricingTable from "@/components/PricingTable";
import SectionHeading from "@/components/SectionHeading";
import { pricingNotes, pricingTable } from "@/data/pricing";
import { siteConfig } from "@/data/site";
import { breadcrumbSchema, buildMetadata, serviceSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Escort Service Rates Bangalore | Full Price Guide 2026",
  description: `Transparent Bangalore escort pricing — standard from ₹3,000/hr, VIP from ₹6,000/hr, Russian from ₹8,000/hr, full night from ₹12,000. Call ${siteConfig.phone}. No hidden charges.`,
  path: "/pricing",
  keywords: [
    "Escort Rates Bangalore",
    "Call Girl Price Bangalore",
    "VIP Escort Price Bangalore",
    "Love To Nights Pricing",
  ],
});

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" },
          ]),
          serviceSchema(
            "Bangalore Escort Service Rates",
            "Transparent escort pricing in Bangalore from ₹3,000/hr with Love To Nights."
          ),
        ]}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Pricing" }]} />

      <section className="border-b border-white/5 bg-hero-gradient py-14 sm:py-20">
        <div className="container-main max-w-3xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gold">
            Transparent Rates
          </p>
          <h1 className="text-3xl font-bold text-white sm:text-5xl">
            Escort Service Rates in Bangalore — 2026
          </h1>
          <p className="mt-4 text-white/55">
            Fixed Love To Nights pricing with no advance payment and no hidden fees. Confirm live
            rates on {siteConfig.phone}.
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
        <div className="container-main max-w-4xl">
          <PricingTable rows={pricingTable} />
          <ul className="mt-6 space-y-2 text-sm text-white/50">
            {pricingNotes.map((note) => (
              <li key={note}>• {note}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad bg-dark-900/40">
        <div className="container-main max-w-3xl prose-dark">
          <SectionHeading
            align="left"
            title="How Our Pricing Works"
            subtitle="Simple, honest, and confirmed before dispatch."
          />
          <div className="mt-8 space-y-4 text-white/60">
            <p>
              All rates listed are inclusive starting prices for verified companions. Exact quotes
              depend on the specific profile you select. {siteConfig.name} never changes the price
              after confirmation.
            </p>
            <p>
              Hotel visits across Bangalore typically include a small logistics fee (about ₹500)
              except on full-night packages where hotel fee is included. Cash payment on arrival is
              preferred. Browse{" "}
              <Link href="/locations/hotel-escort-service-bangalore">hotel escort service</Link> or{" "}
              <Link href="/locations/full-night-escort-bangalore">full night packages</Link> for
              details.
            </p>
            <p>
              Full night packages usually cover 10 PM to 6 AM. VIP and{" "}
              <Link href="/locations/russian-escorts-bangalore">Russian escorts</Link> command higher
              overnight rates. Custom durations can be arranged — call {siteConfig.phone} or WhatsApp
              for a tailored quote.
            </p>
            <p>
              Compare categories on our{" "}
              <Link href="/locations">locations & categories hub</Link>, then open the{" "}
              <Link href="/escorts">verified gallery</Link> to shortlist profiles before you book.
            </p>
          </div>
        </div>
      </section>

      <CTA title="Confirm today's availability & rate" />
      <PopularTags />
    </>
  );
}
