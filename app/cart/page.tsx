"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/cart";
import CartItem from "@/components/CartItem";

export default function CartPage() {
  const { items, subtotal, itemCount } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
          Your cart is empty
        </h1>
        <p className="mb-8 text-gray-600 dark:text-gray-400">
          Add some products to get started.
        </p>
        <Link
          href="/"
          className="inline-block rounded-md bg-gray-900 px-6 py-2.5 font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-8 text-2xl font-bold text-gray-900 dark:text-white">
        Shopping cart ({itemCount()} {itemCount() === 1 ? "item" : "items"})
      </h1>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ul>
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-900/50">
          <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
            Order summary
          </h2>
          <p className="mb-4 flex justify-between text-gray-600 dark:text-gray-400">
            <span>Subtotal</span>
            <span className="font-medium text-gray-900 dark:text-white">
              ${subtotal().toFixed(2)}
            </span>
          </p>
          <Link
            href="/checkout"
            className="block w-full rounded-md bg-gray-900 py-2.5 text-center font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
          >
            Proceed to checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
