import { products } from "@/data/products";

export type HairCareArticle = {
  id: string;
  slug: string;
  category: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  steps: string[];
  tips: string[];
  relatedProductSlugs: string[];
};

function productImage(slug: string) {
  const product = products.find((item) => item.slug === slug);
  if (!product) throw new Error(`Hair care guide references unknown product: ${slug}`);
  return product.image;
}

export const hairCareArticles: HairCareArticle[] = [
  {
    id: "01",
    slug: "dry-hair-care",
    category: "Hair Repair",
    title: "Caring for Dry and Damaged Hair",
    summary: "A gentle, considered routine for dry and damaged hair.",
    description: "Dry and damaged hair benefits from a thoughtful routine focused on gentle cleansing, nourishment and improved manageability.",
    image: productImage("advance-repair-shampoo"),
    steps: [
      "Rinse your hair thoroughly with lukewarm water.",
      "Apply DIOMIR Advance Repair Shampoo and gently massage the scalp.",
      "Rinse thoroughly and follow with Advance Repair Conditioner.",
      "Apply conditioner to the mid-lengths and ends according to its label instructions.",
      "Gently pat dry with a soft towel instead of rubbing.",
      "Complete your routine with Advance Repair Hair Serum as directed.",
    ],
    tips: [
      "Avoid washing your hair with excessively hot water.",
      "Minimize unnecessary heat styling.",
      "Avoid aggressive brushing, especially when hair is wet.",
      "Choose a washing routine suitable for your scalp and hair type.",
    ],
    relatedProductSlugs: ["advance-repair-shampoo", "advance-repair-conditioner", "advance-repair-hair-serum"],
  },
  {
    id: "02",
    slug: "using-hair-serum",
    category: "Smoothness & Shine",
    title: "How to Use Hair Serum",
    summary: "Simple steps for applying serum as the finishing touch in your routine.",
    description: "Complete your hair care routine with DIOMIR Advance Repair Hair Serum to help enhance smoothness, shine and manageability.",
    image: productImage("advance-repair-hair-serum"),
    steps: [
      "Begin with freshly washed hair.",
      "Take 2–3 drops of hair serum, unless the product label gives different directions.",
      "Rub the serum gently between your palms.",
      "Distribute it evenly through the mid-lengths and ends of wet hair.",
      "Style your hair as desired.",
    ],
    tips: [
      "Avoid applying excessive serum.",
      "Focus on the mid-lengths and ends.",
      "Avoid concentrating the product at the roots.",
      "Follow the product label for complete application instructions.",
    ],
    relatedProductSlugs: ["advance-repair-hair-serum"],
  },
  {
    id: "03",
    slug: "shampoo-conditioner-routine",
    category: "Everyday Hair Care",
    title: "Building a Shampoo and Conditioner Routine",
    summary: "A clear cleanse, condition and finish sequence for everyday care.",
    description: "A well-balanced cleansing and conditioning routine helps maintain clean, soft and manageable hair.",
    image: productImage("advance-repair-conditioner"),
    steps: [
      "Cleanse: Wet your hair thoroughly. Apply DIOMIR Advance Repair Shampoo, gently massage the scalp and rinse thoroughly.",
      "Condition: Apply DIOMIR Advance Repair Conditioner evenly to the mid-lengths and ends after shampooing.",
      "Rinse: Leave the conditioner on according to its label instructions, then rinse thoroughly.",
      "Finish: Gently towel-dry your hair and use Advance Repair Hair Serum as directed if desired.",
    ],
    tips: [
      "Choose a washing frequency suitable for your hair and scalp.",
      "Use lukewarm water.",
      "Avoid aggressive towel drying.",
      "Follow the individual product instructions.",
    ],
    relatedProductSlugs: ["advance-repair-shampoo", "advance-repair-conditioner"],
  },
  {
    id: "04",
    slug: "chemically-treated-hair",
    category: "Professional Hair Care",
    title: "Caring for Chemically Treated Hair",
    summary: "Thoughtful aftercare guidance, with your salon professional in mind.",
    description: "Hair that has undergone professional treatments requires a considered aftercare routine to help maintain softness, shine and manageability.",
    image: productImage("advance-repair-conditioner"),
    steps: [
      "Follow the aftercare instructions provided by your salon professional.",
      "Choose products suitable for your specific chemical treatment.",
      "Gently cleanse your hair using an appropriate shampoo.",
      "Follow with conditioner to support softness and manageability.",
      "Reduce unnecessary heat styling.",
      "Finish with hair serum according to the product label.",
    ],
    tips: [
      "Confirm product suitability after keratin, botox, nanoplastia or colour treatments.",
      "Follow salon-specific aftercare recommendations.",
      "Avoid aggressive brushing and unnecessary chemical processing.",
      "Consult your salon professional if you are unsure about product compatibility.",
    ],
    relatedProductSlugs: ["advance-repair-shampoo", "advance-repair-conditioner", "advance-repair-hair-serum"],
  },
];
