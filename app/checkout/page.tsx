"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/lib/cart";

interface FormErrors {
  name?: string;
  email?: string;
  address?: string;
  city?: string;
  zip?: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
  });

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Invalid email";
    if (!form.address.trim()) next.address = "Address is required";
    if (!form.city.trim()) next.city = "City is required";
    if (!form.zip.trim()) next.zip = "ZIP code is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shipping: form,
          items,
          subtotal: subtotal(),
        }),
      });
      if (!res.ok) throw new Error("Order failed");
      clearCart();
      router.push("/checkout/success");
    } catch {
      setErrors({ email: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0 && !loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-serif mb-4 text-2xl font-bold text-tea-sage-dark dark:text-tea-sage">
          Your cart is empty
        </h1>
        <Link
          href="/"
          className="inline-block rounded-lg bg-tea-sage px-6 py-2.5 font-medium text-white hover:bg-tea-sage-dark dark:bg-tea-sage dark:text-white"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-2xl font-bold text-tea-sage-dark dark:text-tea-sage">
          Checkout
        </h1>
        <Link
          href="/billing"
          className="text-sm text-tea-stone-light hover:text-tea-sage-dark dark:text-tea-amber-soft dark:hover:text-tea-sage"
        >
          View billing &amp; invoice
        </Link>
      </div>
      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <fieldset className="rounded-xl border border-tea-sage/20 bg-white p-6 dark:border-tea-sage-dark/30 dark:bg-tea-stone/30">
            <legend className="mb-4 font-serif text-lg font-semibold text-tea-sage-dark dark:text-tea-sage">
              Shipping address
            </legend>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1 block text-sm font-medium text-tea-stone dark:text-tea-cream"
                >
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  className="w-full rounded-lg border border-tea-sage/30 px-3 py-2 dark:border-tea-sage-dark/50 dark:bg-tea-stone dark:text-tea-cream"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-sm font-medium text-tea-stone dark:text-tea-cream"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  className="w-full rounded-lg border border-tea-sage/30 px-3 py-2 dark:border-tea-sage-dark/50 dark:bg-tea-stone dark:text-tea-cream"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="address"
                  className="mb-1 block text-sm font-medium text-tea-stone dark:text-tea-cream"
                >
                  Address
                </label>
                <input
                  id="address"
                  type="text"
                  value={form.address}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, address: e.target.value }))
                  }
                  className="w-full rounded-lg border border-tea-sage/30 px-3 py-2 dark:border-tea-sage-dark/50 dark:bg-tea-stone dark:text-tea-cream"
                />
                {errors.address && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                    {errors.address}
                  </p>
                )}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="city"
                    className="mb-1 block text-sm font-medium text-tea-stone dark:text-tea-cream"
                  >
                    City
                  </label>
                  <input
                    id="city"
                    type="text"
                    value={form.city}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, city: e.target.value }))
                    }
                    className="w-full rounded-lg border border-tea-sage/30 px-3 py-2 dark:border-tea-sage-dark/50 dark:bg-tea-stone dark:text-tea-cream"
                  />
                  {errors.city && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.city}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="zip"
                    className="mb-1 block text-sm font-medium text-tea-stone dark:text-tea-cream"
                  >
                    ZIP code
                  </label>
                  <input
                    id="zip"
                    type="text"
                    value={form.zip}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, zip: e.target.value }))
                    }
                    className="w-full rounded-lg border border-tea-sage/30 px-3 py-2 dark:border-tea-sage-dark/50 dark:bg-tea-stone dark:text-tea-cream"
                  />
                  {errors.zip && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.zip}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </fieldset>
        </div>
        <div>
          <div className="rounded-xl border border-tea-sage/20 bg-tea-sage/5 p-6 dark:border-tea-sage-dark/30 dark:bg-tea-stone/30">
            <h2 className="font-serif mb-4 text-lg font-semibold text-tea-sage-dark dark:text-tea-sage">
              Order summary
            </h2>
            <ul className="mb-4 space-y-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3 text-sm text-tea-stone-light dark:text-tea-amber-soft"
                >
                  <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-tea-sage/20 dark:bg-tea-sage-dark/30">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <span className="flex-1">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-medium text-tea-stone dark:text-tea-cream">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mb-6 flex justify-between border-t border-tea-sage/20 pt-4 dark:border-tea-sage-dark/30">
              <span className="font-medium text-tea-stone dark:text-tea-cream">
                Total
              </span>
              <span className="font-semibold text-tea-sage-dark dark:text-tea-sage">
                ${subtotal().toFixed(2)}
              </span>
            </p>
            <p className="mb-4 text-xs text-tea-stone-light dark:text-tea-amber-soft">
              Payment: Pay on delivery (placeholder).
            </p>
            <button
              type="submit"
              disabled={loading}
              className="block w-full rounded-lg bg-tea-sage py-2.5 font-medium text-white hover:bg-tea-sage-dark disabled:opacity-50 dark:bg-tea-sage dark:hover:bg-tea-sage-dark"
            >
              {loading ? "Placing order…" : "Place order"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
