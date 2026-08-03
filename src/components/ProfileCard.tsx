import Link from "next/link";
import type { Profile } from "@/data/profiles";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/data/site";
import ProfileImage from "@/components/ProfileImage";

export default function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/5 bg-dark-800 transition duration-300 hover:border-gold/30 hover:shadow-gold">
      <div
        className={`relative flex aspect-[3/4] items-end overflow-hidden bg-gradient-to-br ${profile.gradient} p-4`}
      >
        {profile.image ? (
          <ProfileImage
            src={profile.image}
            alt={`${profile.name} — ${profile.category} in ${profile.location}`}
            fallbackLetter={profile.name[0]}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-6xl font-bold text-white/15 transition group-hover:text-white/25">
              {profile.name[0]}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent" />

        <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
          {profile.badges.includes("online") && (
            <span className="badge-online">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-emerald-400" />
              Online
            </span>
          )}
          {profile.badges.includes("vip") && <span className="badge-vip">VIP</span>}
          {profile.badges.includes("new") && <span className="badge-new">New</span>}
        </div>

        <div className="relative z-10 w-full">
          <h3 className="font-display text-xl font-semibold text-white drop-shadow">
            {profile.name}, {profile.age}
          </h3>
          <p className="text-sm text-white/70">
            {profile.category} · {profile.location}
          </p>
        </div>
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-gold">
            {formatPrice(profile.price)}
            <span className="font-normal text-white/40">/hr</span>
          </span>
          <span className="text-white/50">★ {profile.rating}</span>
        </div>
        <p className="text-xs text-white/40">
          {profile.height} · {profile.languages.join(", ")}
        </p>
        <div className="flex gap-2">
          <a
            href={siteConfig.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp flex-1 !px-2 !py-2 text-xs"
          >
            WhatsApp
          </a>
          <Link
            href={`/locations/${profile.locationSlug}`}
            className="btn-outline flex-1 !px-2 !py-2 text-xs"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
