"use client";

import type { Review } from "@/types/review";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ReviewCard } from "@/components/reviews/review-card";

export function ReviewCarousel({ reviews }: { reviews: Review[] }) {
  return (
    <Carousel opts={{ align: "start", loop: reviews.length > 2 }} aria-label="Customer reviews">
      <CarouselContent>
        {reviews.map((review) => (
          <CarouselItem key={review.id} className="md:basis-1/2 lg:basis-1/3">
            <ReviewCard review={review} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-4 flex justify-end gap-2">
        <CarouselPrevious aria-label="Previous customer review" className="static inset-auto my-0 size-11" />
        <CarouselNext aria-label="Next customer review" className="static inset-auto my-0 size-11" />
      </div>
    </Carousel>
  );
}
