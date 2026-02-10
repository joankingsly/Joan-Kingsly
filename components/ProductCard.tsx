"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { useCartStore } from "@/lib/cart";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      },
      1
    );
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-tea-sage/20 bg-white shadow-sm transition hover:shadow-md dark:border-tea-sage-dark/30 dark:bg-tea-stone/50">
      <Link href={`/product/${product.slug}`} className="relative aspect-square bg-tea-sage/5 dark:bg-tea-sage-dark/10">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        {product.category && (
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-tea-stone-light dark:text-tea-amber-soft">
            {product.category}
          </p>
        )}
        <Link href={`/product/${product.slug}`}>
          <h2 className="mb-2 font-semibold text-tea-stone dark:text-tea-cream">
            {product.name}
          </h2>
        </Link>
        <p className="mb-4 line-clamp-2 flex-1 text-sm text-tea-stone-light dark:text-tea-amber-soft">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="text-lg font-semibold text-tea-sage-dark dark:text-tea-sage">
            ${product.price.toFixed(2)}
          </span>
          <div className="flex gap-2">
            <Link
              href={`/product/${product.slug}`}
              className="rounded-lg border border-tea-sage/40 px-3 py-1.5 text-sm font-medium text-tea-stone hover:bg-tea-sage/10 dark:border-tea-sage dark:text-tea-cream dark:hover:bg-tea-sage/20"
            >
              View
            </Link>
            <button
              type="button"
              onClick={handleAddToCart}
              className="rounded-lg bg-tea-sage px-3 py-1.5 text-sm font-medium text-white hover:bg-tea-sage-dark dark:bg-tea-sage dark:hover:bg-tea-sage-dark"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
