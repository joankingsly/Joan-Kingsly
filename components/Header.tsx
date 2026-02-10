"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/cart";

export default function Header() {
  const itemCount = useCartStore((s) => s.itemCount());

  return (
    <header className="sticky top-0 z-50 border-b border-tea-sage/20 bg-tea-cream/95 backdrop-blur dark:border-tea-sage-dark/30 dark:bg-tea-stone/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link
          href="/"
          className="font-serif text-xl font-bold text-tea-sage-dark dark:text-tea-sage"
        >
          Leaf &amp; Steam
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            href="/"
            className="text-tea-stone-light hover:text-tea-sage-dark dark:text-tea-amber-soft dark:hover:text-tea-sage"
          >
            Teas
          </Link>
          <Link
            href="/billing"
            className="text-tea-stone-light hover:text-tea-sage-dark dark:text-tea-amber-soft dark:hover:text-tea-sage"
          >
            Billing
          </Link>
          <Link
            href="/cart"
            className="flex items-center gap-1.5 text-tea-stone-light hover:text-tea-sage-dark dark:text-tea-amber-soft dark:hover:text-tea-sage"
          >
            <span className="sr-only">Cart</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {itemCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-tea-sage px-1.5 text-xs font-medium text-white dark:bg-tea-sage">
                {itemCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
