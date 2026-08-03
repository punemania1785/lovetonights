import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Disclaimer — 18+ Adults Only",
  description: `Legal disclaimer for ${siteConfig.name}. Adult companionship services for consenting adults aged 18+.`,
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <section className="section-pad">
      <div className="container-main max-w-3xl prose-dark">
        <h1 className="!mt-0 text-4xl text-white">Disclaimer (18+ Only)</h1>
        <p>
          {siteConfig.name} promotes adult companionship and escort booking services intended
          exclusively for consenting adults aged 18 years and above.
        </p>
        <h2>Adult Content Notice</h2>
        <p>
          By using this website you confirm you are at least 18 years old and that accessing adult
          service information is legal in your jurisdiction.
        </p>
        <h2>Independent Companions</h2>
        <p>
          Companions featured or booked through our desk are independent adults. Any engagement is
          a private agreement between consenting parties. We do not compel any illegal activity.
        </p>
        <h2>No Guarantees Beyond Verification Claims</h2>
        <p>
          While we verify profiles to the best of our ability, human schedules and traffic can
          affect arrival times. Pricing and availability are confirmed at the time of booking.
        </p>
        <h2>Local Laws</h2>
        <p>
          Users are responsible for complying with applicable local laws. If you are unsure about
          legality in your situation, do not proceed.
        </p>
      </div>
    </section>
  );
}
