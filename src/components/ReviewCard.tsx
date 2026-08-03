import type { Review } from "@/data/reviews";

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="card-dark flex h-full flex-col">
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/20 font-display text-lg font-bold text-gold">
          {review.initial}
        </div>
        <div className="min-w-0">
          <h3 className="font-sans text-base font-semibold text-white">{review.name}</h3>
          <p className="text-xs text-white/40">
            📍 {review.location} · {review.date}
          </p>
        </div>
      </div>
      <div className="mb-3 text-gold" aria-label={`${review.rating} stars`}>
        {"★".repeat(review.rating)}
      </div>
      <p className="flex-1 text-sm leading-relaxed text-white/65">&ldquo;{review.text}&rdquo;</p>
      <p className="mt-4 text-xs font-medium text-emerald-400/80">
        ✅ Verified Client · {review.keyword}
      </p>
    </article>
  );
}
