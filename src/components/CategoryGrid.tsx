import Link from "next/link";
import { categoryCards } from "@/data/categories";

export default function CategoryGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {categoryCards.map((cat) => (
        <Link
          key={`${cat.slug}-${cat.title}`}
          href={`/locations/${cat.slug}`}
          className="group rounded-2xl border border-white/5 bg-dark-800 p-5 transition hover:border-gold/40 hover:shadow-gold"
        >
          <div className="flex items-start justify-between">
            <h3 className="font-sans text-lg font-bold text-white group-hover:text-gold">
              {cat.title}
            </h3>
            <span className="rounded-md bg-gold/15 px-2 py-0.5 text-xs font-bold text-gold">
              {cat.price}
            </span>
          </div>
          <p className="mt-2 text-sm text-white/45">{cat.desc}</p>
          <span className="mt-3 inline-block text-xs font-semibold text-gold/70 group-hover:text-gold">
            Explore →
          </span>
        </Link>
      ))}
    </div>
  );
}
