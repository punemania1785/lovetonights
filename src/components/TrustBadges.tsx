import { siteConfig } from "@/data/site";

const iconMap: Record<string, string> = {
  verified: "✓",
  privacy: "🔒",
  fast: "⚡",
  money: "₹",
};

export default function TrustBadges() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
      {siteConfig.trustBadges.map((badge) => (
        <div
          key={badge.title}
          className="rounded-xl border border-white/5 bg-dark-800/80 p-4 text-center backdrop-blur-sm"
        >
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-lg text-gold">
            {iconMap[badge.icon] || "★"}
          </div>
          <h3 className="font-sans text-sm font-bold text-white">{badge.title}</h3>
          <p className="mt-1 text-xs text-white/45">{badge.desc}</p>
        </div>
      ))}
    </div>
  );
}
