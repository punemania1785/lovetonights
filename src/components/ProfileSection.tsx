import Link from "next/link";
import ProfileCard from "@/components/ProfileCard";
import SectionHeading from "@/components/SectionHeading";
import type { Profile } from "@/data/profiles";

export default function ProfileSection({
  eyebrow,
  title,
  subtitle,
  profiles,
  viewAllHref,
  viewAllLabel = "View All Profiles",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  profiles: Profile[];
  viewAllHref?: string;
  viewAllLabel?: string;
  className?: string;
}) {
  if (!profiles.length) return null;

  return (
    <section className={`section-pad ${className}`}>
      <div className="container-main">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {profiles.map((p) => (
            <ProfileCard key={p.id} profile={p} />
          ))}
        </div>
        {viewAllHref && (
          <div className="mt-8 text-center">
            <Link href={viewAllHref} className="btn-outline">
              {viewAllLabel}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
