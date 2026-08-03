import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import type { PriceRow } from "@/data/pricing";
import { pricingNotes } from "@/data/pricing";

export default function PricingTable({
  rows,
  showNotes = true,
}: {
  rows: PriceRow[];
  showNotes?: boolean;
}) {
  return (
    <div>
      <div className="overflow-x-auto rounded-2xl border border-white/5">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="bg-dark-700 text-gold">
              <th className="px-4 py-3 font-semibold">Service Type</th>
              <th className="px-4 py-3 font-semibold">1 Hour</th>
              <th className="px-4 py-3 font-semibold">2 Hours</th>
              <th className="px-4 py-3 font-semibold">Full Night</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.name}
                className={i % 2 === 0 ? "bg-dark-800/80" : "bg-dark-900/50"}
              >
                <td className="px-4 py-3 font-medium text-white">
                  {row.slug ? (
                    <Link href={row.slug} className="hover:text-gold">
                      {row.name}
                    </Link>
                  ) : (
                    row.name
                  )}
                  {row.note && (
                    <p className="mt-0.5 text-xs font-normal text-white/40">{row.note}</p>
                  )}
                </td>
                <td className="px-4 py-3 text-white/70">
                  {row.oneHour ? formatPrice(row.oneHour) : "—"}
                </td>
                <td className="px-4 py-3 text-white/70">
                  {row.twoHours ? formatPrice(row.twoHours) : "—"}
                </td>
                <td className="px-4 py-3 text-gold">
                  {row.fullNight ? formatPrice(row.fullNight) : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showNotes && (
        <ul className="mt-4 space-y-1 text-xs text-white/40">
          {pricingNotes.map((note) => (
            <li key={note}>* {note}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
