import type { Review } from "@/types/review";
import { StarRating } from "@/components/reviews/star-rating";

export function RatingSummary({ reviews }: { reviews: Review[] }) {
  const average = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;

  return (
    <div className="rounded-3xl border border-border/70 bg-secondary p-5">
      <p className="font-heading text-4xl font-semibold">
        {average.toFixed(1)}<span className="ml-1 text-base font-medium text-muted-foreground">/ 5</span>
      </p>
      <div className="mt-2">
        <StarRating rating={Math.round(average)} label={`${average.toFixed(1)} out of 5 average rating`} />
      </div>
      <p className="mt-2 text-sm text-muted-foreground">Based on {reviews.length} approved reviews</p>
    </div>
  );
}
