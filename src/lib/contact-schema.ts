import { z } from "zod";

export const contactSubmissionSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120, "Name is too long."),
  number: z.string().trim().min(7, "Enter a valid phone number.").max(24).refine((value) => {
    const digits = value.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 15;
  }, "Enter a valid phone number."),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  address: z.string().trim().min(5, "Enter your address.").max(500, "Address is too long."),
  queries: z.string().trim().min(10, "Please enter at least 10 characters.").max(3000, "Your query is too long."),
});

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;
