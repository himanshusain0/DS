import type { Review } from "@/types/review";
import { StarRating } from "@/components/reviews/star-rating";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="h-full rounded-3xl border border-border/70 bg-card p-5 shadow-sm sm:p-6">
      <StarRating rating={review.rating} />
      <h3 className="mt-4 font-heading text-xl font-semibold">{review.title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{review.description}</p>
      <p className="mt-5 border-t border-border pt-4 text-xs font-semibold">{review.customerName}</p>
    </article>
  );
}
