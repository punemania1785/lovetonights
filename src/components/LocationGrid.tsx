import Link from "next/link";
import { getLocationPages } from "@/data/locations";
import { formatPrice } from "@/lib/utils";

export default function LocationGrid({ limit }: { limit?: number }) {
  const items = limit ? getLocationPages().slice(0, limit) : getLocationPages();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((loc) => (
        <Link
          key={loc.slug}
          href={`/locations/${loc.slug}`}
          className="group rounded-2xl border border-white/5 bg-dark-800 p-5 transition hover:border-gold/40 hover:bg-dark-700"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-sans text-lg font-bold text-white group-hover:text-gold">
              {loc.shortName}
            </h3>
            <span className="shrink-0 text-sm font-semibold text-gold">
              {formatPrice(loc.startingPrice)}/hr
            </span>
          </div>
          <p className="mt-2 line-clamp-2 text-sm text-white/45">{loc.blurb}</p>
          <span className="mt-3 inline-block text-xs font-semibold text-gold/60 group-hover:text-gold">
            View {loc.shortName} escorts →
          </span>
        </Link>
      ))}
    </div>
  );
}
