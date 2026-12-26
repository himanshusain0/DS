import type { Review } from "@/types/review";
// Only approved, genuine customer reviews may be displayed.
export const reviews: Review[] = [];
export const approvedReviews = reviews.filter(review => review.status === "APPROVED");
