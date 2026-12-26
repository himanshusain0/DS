import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { approvedReviews } from "@/data/reviews";
import { RatingSummary } from "@/components/reviews/rating-summary";
import { RatingDistribution } from "@/components/reviews/rating-distribution";
import { ReviewCarousel } from "@/components/reviews/review-carousel";

export function CustomerReviewsSection() {
  return (
    <section className="section-space bg-white">
      <Container>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Customer voices"
            title="Reviews and experiences"
            description="Only verified, approved customer reviews are shown here."
          />
          {approvedReviews.length > 0 && (
            <Link href="/reviews" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline">
              All reviews <ArrowUpRight size={16} />
            </Link>
          )}
        </div>
        {approvedReviews.length > 0 ? (
          <div className="mt-9 grid gap-7 lg:grid-cols-[.7fr_1.3fr]">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <RatingSummary reviews={approvedReviews} />
              <RatingDistribution reviews={approvedReviews} />
            </div>
            <ReviewCarousel reviews={approvedReviews} />
          </div>
        ) : (
          <div className="mt-9 grid gap-6 rounded-3xl border border-border/70 bg-background p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
            <div>
              <p className="font-heading text-2xl font-semibold">Reviews are on the way.</p>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                There are no approved customer reviews to display yet. We will share genuine feedback once it has been reviewed.
              </p>
            </div>
            <p className="w-fit rounded-full border border-border px-4 py-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">No ratings published</p>
          </div>
        )}
      </Container>
    </section>
  );
}
