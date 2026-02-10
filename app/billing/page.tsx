"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/lib/cart";
import { Invoice, TAX_RATE } from "@/components/Invoice";

export default function BillingPage() {
  const { items, subtotal } = useCartStore();
  const printRef = useRef<HTMLDivElement>(null);
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
  });

  const tax = subtotal() * TAX_RATE;
  const total = subtotal() + tax;

  const handlePrint = () => {
    if (!printRef.current) return;
    const prevTitle = document.title;
    document.title = `Invoice - Leaf & Steam Tea Shop`;
    window.print();
    document.title = prevTitle;
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-serif text-2xl font-bold text-tea-sage-dark dark:text-tea-sage">
          No items to bill
        </h1>
        <p className="mt-2 text-tea-stone-light dark:text-tea-amber-soft">
          Add teas from the shop to generate a bill or invoice.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-tea-sage px-6 py-2.5 font-medium text-white hover:bg-tea-sage-dark dark:bg-tea-sage dark:hover:bg-tea-sage-dark"
        >
          Browse teas
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-tea-sage-dark dark:text-tea-sage">
          Billing &amp; Invoice
        </h1>
        <p className="mt-1 text-tea-stone-light dark:text-tea-amber-soft">
          Review your order and customer details. Print or proceed to checkout.
        </p>
      </div>

      <div className="mb-8 rounded-xl border border-tea-sage/20 bg-white/50 p-6 dark:border-tea-sage-dark/30 dark:bg-tea-stone/30">
        <h2 className="mb-4 font-serif text-lg font-semibold text-tea-sage-dark dark:text-tea-sage">
          Customer details (for invoice)
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="bill-name"
              className="mb-1 block text-sm font-medium text-tea-stone dark:text-tea-cream"
            >
              Full name
            </label>
            <input
              id="bill-name"
              type="text"
              value={customer.name}
              onChange={(e) =>
                setCustomer((c) => ({ ...c, name: e.target.value }))
              }
              className="w-full rounded-lg border border-tea-sage/30 bg-white px-3 py-2 text-tea-stone focus:border-tea-sage focus:outline-none focus:ring-1 focus:ring-tea-sage dark:border-tea-sage-dark/50 dark:bg-tea-stone dark:text-tea-cream"
              placeholder="Jane Smith"
            />
          </div>
          <div>
            <label
              htmlFor="bill-email"
              className="mb-1 block text-sm font-medium text-tea-stone dark:text-tea-cream"
            >
              Email
            </label>
            <input
              id="bill-email"
              type="email"
              value={customer.email}
              onChange={(e) =>
                setCustomer((c) => ({ ...c, email: e.target.value }))
              }
              className="w-full rounded-lg border border-tea-sage/30 bg-white px-3 py-2 text-tea-stone focus:border-tea-sage focus:outline-none focus:ring-1 focus:ring-tea-sage dark:border-tea-stone dark:text-tea-cream"
              placeholder="jane@example.com"
            />
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="bill-address"
              className="mb-1 block text-sm font-medium text-tea-stone dark:text-tea-cream"
            >
              Address
            </label>
            <input
              id="bill-address"
              type="text"
              value={customer.address}
              onChange={(e) =>
                setCustomer((c) => ({ ...c, address: e.target.value }))
              }
              className="w-full rounded-lg border border-tea-sage/30 bg-white px-3 py-2 text-tea-stone focus:border-tea-sage focus:outline-none focus:ring-1 focus:ring-tea-sage dark:border-tea-stone dark:text-tea-cream"
              placeholder="123 Main St"
            />
          </div>
          <div>
            <label
              htmlFor="bill-city"
              className="mb-1 block text-sm font-medium text-tea-stone dark:text-tea-cream"
            >
              City
            </label>
            <input
              id="bill-city"
              type="text"
              value={customer.city}
              onChange={(e) =>
                setCustomer((c) => ({ ...c, city: e.target.value }))
              }
              className="w-full rounded-lg border border-tea-sage/30 bg-white px-3 py-2 text-tea-stone focus:border-tea-sage focus:outline-none focus:ring-1 focus:ring-tea-sage dark:border-tea-stone dark:text-tea-cream"
              placeholder="City"
            />
          </div>
          <div>
            <label
              htmlFor="bill-zip"
              className="mb-1 block text-sm font-medium text-tea-stone dark:text-tea-cream"
            >
              ZIP / Postcode
            </label>
            <input
              id="bill-zip"
              type="text"
              value={customer.zip}
              onChange={(e) =>
                setCustomer((c) => ({ ...c, zip: e.target.value }))
              }
              className="w-full rounded-lg border border-tea-sage/30 bg-white px-3 py-2 text-tea-stone focus:border-tea-sage focus:outline-none focus:ring-1 focus:ring-tea-sage dark:border-tea-stone dark:text-tea-cream"
              placeholder="ZIP"
            />
          </div>
        </div>
      </div>

      <div className="print:block" data-print-invoice>
        <Invoice
          items={items}
          customer={
            customer.name || customer.email
              ? {
                  name: customer.name,
                  email: customer.email,
                  address: customer.address || undefined,
                  city: customer.city || undefined,
                  zip: customer.zip || undefined,
                }
              : undefined
          }
          printRef={printRef}
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4 print:hidden">
        <button
          type="button"
          onClick={handlePrint}
          className="rounded-lg bg-tea-sage px-5 py-2.5 font-medium text-white hover:bg-tea-sage-dark dark:bg-tea-sage dark:hover:bg-tea-sage-dark"
        >
          Print invoice
        </button>
        <Link
          href="/checkout"
          className="rounded-lg border border-tea-sage/50 px-5 py-2.5 font-medium text-tea-sage-dark hover:bg-tea-sage/10 dark:border-tea-sage dark:text-tea-sage dark:hover:bg-tea-sage/10"
        >
          Proceed to checkout
        </Link>
        <Link
          href="/cart"
          className="text-tea-stone-light hover:text-tea-sage-dark dark:text-tea-amber-soft dark:hover:text-tea-sage"
        >
          Edit cart
        </Link>
      </div>
    </div>
  );
}
