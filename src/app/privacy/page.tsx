import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name} — how we handle booking enquiries and personal information.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="section-pad">
      <div className="container-main max-w-3xl prose-dark">
        <h1 className="!mt-0 text-4xl text-white">Privacy Policy</h1>
        <p>Last updated: July 2026</p>
        <p>
          {siteConfig.name} respects your privacy. This policy explains what limited information we
          may collect when you contact us to book companionship services in Bangalore.
        </p>
        <h2>Information We Collect</h2>
        <p>
          When you call or message us, we may receive your phone number, preferred area/hotel, and
          booking preferences. We do not require account registration or ID uploads from clients.
        </p>
        <h2>How We Use Information</h2>
        <p>
          Contact details are used solely to confirm bookings, share ETAs, and provide customer
          support. We do not sell or rent your information to third parties.
        </p>
        <h2>Retention</h2>
        <p>
          We minimize retention of booking chatter. You may request that we avoid storing your
          number for future outreach.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about privacy:{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or{" "}
          <a href={siteConfig.social.tel}>{siteConfig.phone}</a>.
        </p>
      </div>
    </section>
  );
}
