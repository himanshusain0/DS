import type { Review } from "@/types/review";

export function RatingDistribution({ reviews }: { reviews: Review[] }) {
  return (
    <div aria-label="Review rating distribution" className="space-y-2 rounded-3xl border border-border/70 bg-background p-5">
      {[5, 4, 3, 2, 1].map((stars) => {
        const count = reviews.filter((review) => review.rating === stars).length;
        const percent = reviews.length ? (count / reviews.length) * 100 : 0;

        return (
          <div key={stars} className="flex items-center gap-3 text-xs">
            <span className="w-10 shrink-0">{stars} stars</span>
            <div
              role="progressbar"
              aria-label={`${stars} star reviews`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(percent)}
              className="h-2 flex-1 overflow-hidden rounded-full bg-muted"
            >
              <div className="h-full rounded-full bg-[var(--brand-gold)]" style={{ width: `${percent}%` }} />
            </div>
            <span className="w-5 shrink-0 text-right">{count}</span>
          </div>
        );
      })}
    </div>
  );
}
