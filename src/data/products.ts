import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    slug: "advance-repair-shampoo",
    name: "Advance Repair Shampoo",
    category: "Shampoo",
    size: "300 ml",
    price: 999,
    route: "/products/advance-repair-shampoo",
    image: "/images/Images/sham.png",
    description:
      "Infused with intense keratin and argan oil to restore, nourish, and revitalise dry, damaged hair.",
    highlights: [
      "Intense keratin and argan oil",
      "Salt, sulphate, and paraben free",
      "Suitable for keratin, botox, nanoplastia, and colour-treated hair",
    ],
  },
  {
    slug: "advance-repair-conditioner",
    name: "Advance Repair Conditioner",
    category: "Conditioner",
    size: "300 ml",
    price: 999,
    route: "/products/advance-repair-conditioner",
    image: "/images/Images/cond.png",
    description:
      "A rich cellular reconstructing formula designed to deeply hydrate, detangle, and restore natural shine.",
    highlights: [
      "Rich cellular reconstructing formula",
      "Salt, sulphate, and paraben free",
      "Suitable for keratin, botox, nanoplastia, and colour-treated hair",
    ],
  },
  {
    slug: "advance-repair-hair-serum",
    name: "Advance Repair Hair Serum",
    category: "Hair Serum",
    size: "50 ml",
    price: 699,
    route: "/products/advance-repair-hair-serum",
    image: "/images/Images/image2.png",
    description:
      "Enriched with argan oil for shine, frizz control, and heat protection, with no greasy residue.",
    highlights: [
      "Enriched with argan oil",
      "Shine, frizz control, and heat protection",
      "Smooth, silky hair with no greasy residue",
      "Suitable for all hair types",
    ],
  },
];
