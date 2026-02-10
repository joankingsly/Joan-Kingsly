import type { Product } from "./types";

export const products: Product[] = [
  {
    id: "1",
    name: "Earl Grey Classic",
    slug: "earl-grey-classic",
    description: "Bergamot-scented black tea. Bright and citrusy, perfect with a splash of milk.",
    price: 8.50,
    image: "/placeholder-product.svg",
    category: "Black Tea",
  },
  {
    id: "2",
    name: "Jasmine Pearl Green",
    slug: "jasmine-pearl-green",
    description: "Hand-rolled green tea pearls scented with fresh jasmine. Delicate and floral.",
    price: 14.99,
    image: "/placeholder-product.svg",
    category: "Green Tea",
  },
  {
    id: "3",
    name: "Chamomile & Lavender",
    slug: "chamomile-lavender",
    description: "Caffeine-free herbal blend for relaxation. Gentle and soothing.",
    price: 7.99,
    image: "/placeholder-product.svg",
    category: "Herbal",
  },
  {
    id: "4",
    name: "Darjeeling First Flush",
    slug: "darjeeling-first-flush",
    description: "Light, muscatel Darjeeling from the first spring harvest. Aromatic and refined.",
    price: 16.50,
    image: "/placeholder-product.svg",
    category: "Black Tea",
  },
  {
    id: "5",
    name: "Sencha Supreme",
    slug: "sencha-supreme",
    description: "Japanese steamed green tea. Grassy, sweet, and full of umami.",
    price: 12.99,
    image: "/placeholder-product.svg",
    category: "Green Tea",
  },
  {
    id: "6",
    name: "Peppermint Herbal",
    slug: "peppermint-herbal",
    description: "Pure peppermint leaves. Refreshing and digestive-friendly.",
    price: 6.50,
    image: "/placeholder-product.svg",
    category: "Herbal",
  },
  {
    id: "7",
    name: "Masala Chai Blend",
    slug: "masala-chai-blend",
    description: "Black tea with cardamom, cinnamon, ginger, and cloves. Bold and warming.",
    price: 9.99,
    image: "/placeholder-product.svg",
    category: "Black Tea",
  },
  {
    id: "8",
    name: "White Peony (Bai Mu Dan)",
    slug: "white-peony",
    description: "Subtle white tea with a light, honeyed character. Minimal processing.",
    price: 13.99,
    image: "/placeholder-product.svg",
    category: "White Tea",
  },
  {
    id: "9",
    name: "Rooibos Vanilla",
    slug: "rooibos-vanilla",
    description: "South African red bush tea with natural vanilla. Smooth and caffeine-free.",
    price: 8.99,
    image: "/placeholder-product.svg",
    category: "Herbal",
  },
  {
    id: "10",
    name: "Oolong Tie Guan Yin",
    slug: "oolong-tie-guan-yin",
    description: "Semi-oxidized oolong with orchid notes. Complex and fragrant.",
    price: 15.99,
    image: "/placeholder-product.svg",
    category: "Oolong",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
