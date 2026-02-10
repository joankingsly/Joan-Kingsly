"use client";

import Image from "next/image";
import Link from "next/link";
import type { CartItem as CartItemType } from "@/lib/types";
import { useCartStore } from "@/lib/cart";
import { getProductById } from "@/lib/products";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const product = getProductById(item.id);
  const productSlug = product?.slug ?? item.id;

  return (
    <li className="flex gap-4 border-b border-gray-200 py-4 last:border-0 dark:border-gray-800">
      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md bg-gray-100 dark:bg-gray-800">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="96px"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex justify-between gap-2">
          <Link
            href={`/product/${productSlug}`}
            className="font-medium text-gray-900 hover:underline dark:text-white"
          >
            {item.name}
          </Link>
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            className="text-sm text-red-600 hover:text-red-700 dark:text-red-400"
            aria-label={`Remove ${item.name} from cart`}
          >
            Remove
          </button>
        </div>
        <div className="mt-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <label htmlFor={`qty-${item.id}`} className="sr-only">
              Quantity
            </label>
            <select
              id={`qty-${item.id}`}
              value={item.quantity}
              onChange={(e) =>
                updateQuantity(item.id, parseInt(e.target.value, 10))
              }
              className="rounded border border-gray-300 bg-white px-2 py-1 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <span className="font-semibold text-gray-900 dark:text-white">
            ${(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </li>
  );
}
