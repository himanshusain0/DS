export type ReviewStatus = "PENDING" | "APPROVED" | "REJECTED";
export type Review = { id: string; customerName: string; productId: string; rating: number; title: string; description: string; createdAt: string; status: ReviewStatus; };
