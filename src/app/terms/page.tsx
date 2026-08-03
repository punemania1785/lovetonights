import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: `Terms of service for ${siteConfig.name} Bangalore escort bookings. Adults 18+ only.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="section-pad">
      <div className="container-main max-w-3xl prose-dark">
        <h1 className="!mt-0 text-4xl text-white">Terms of Service</h1>
        <p>Last updated: July 2026</p>
        <h2>Eligibility</h2>
        <p>
          You must be 18 years of age or older to use {siteConfig.name}. By contacting us you
          confirm you are a consenting adult.
        </p>
        <h2>Nature of Service</h2>
        <p>
          We provide booking coordination for adult companionship. Companions are independent.
          Specific services are agreed privately between consenting adults.
        </p>
        <h2>Payments</h2>
        <p>
          Rates are confirmed before dispatch. No advance payment is required. Payment is due after
          the companion arrives as agreed.
        </p>
        <h2>Conduct</h2>
        <p>
          Respectful behaviour is mandatory. Harassment, illegal activity, or involvement of minors
          results in immediate refusal of service and reporting where required by law.
        </p>
        <h2>Contact</h2>
        <p>
          <a href={siteConfig.social.tel}>{siteConfig.phone}</a> ·{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </p>
      </div>
    </section>
  );
}
