import type { Metadata } from "next";
import { Container } from "@/components/common/container";
import { Breadcrumb } from "@/components/common/breadcrumb";
import { SectionHeading } from "@/components/common/section-heading";
import { approvedReviews } from "@/data/reviews";
import { ReviewCarousel } from "@/components/reviews/review-carousel";
import { RatingSummary } from "@/components/reviews/rating-summary";
import { RatingDistribution } from "@/components/reviews/rating-distribution";

export const metadata: Metadata = { title: "Customer Reviews" };

export default function ReviewsPage() {
  return (
    <>
      <Breadcrumb current="Reviews" />
      <Container className="pb-16 sm:pb-20 lg:pb-24">
        <SectionHeading eyebrow="Customer voices" title="Customer Reviews" description="Only genuine approved reviews appear here." />
        {approvedReviews.length > 0 ? (
          <div className="mt-8 grid gap-7 lg:grid-cols-[.7fr_1.3fr]">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <RatingSummary reviews={approvedReviews} />
              <RatingDistribution reviews={approvedReviews} />
            </div>
            <ReviewCarousel reviews={approvedReviews} />
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-border/70 bg-secondary p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-semibold">Reviews are on the way.</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
              There are no approved reviews available yet. No customer ratings are published.
            </p>
          </div>
        )}
      </Container>
    </>
  );
}
