"use client";

import type { CartItem } from "@/lib/types";

const TAX_RATE = 0.08;
const SHOP_NAME = "Leaf & Steam Tea Shop";
const SHOP_ADDRESS = "123 Brew Street, Tea Gardens";
const INVOICE_PREFIX = "TS";

interface InvoiceProps {
  items: CartItem[];
  customer?: {
    name: string;
    email: string;
    address?: string;
    city?: string;
    zip?: string;
  };
  invoiceNumber?: string;
  date?: string;
  printRef?: React.RefObject<HTMLDivElement | null>;
}

function formatLineTotal(price: number, quantity: number) {
  return (price * quantity).toFixed(2);
}

function formatMoney(n: number) {
  return n.toFixed(2);
}

export function Invoice({
  items,
  customer,
  invoiceNumber = `${INVOICE_PREFIX}-${Date.now().toString(36).toUpperCase().slice(-8)}`,
  date = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }),
  printRef,
}: InvoiceProps) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  const content = (
    <div
      ref={printRef}
      className="rounded-xl border border-tea-sage/20 bg-white p-6 shadow-sm print:border print:shadow-none dark:bg-tea-stone dark:border-tea-sage-dark/30"
    >
      <div className="mb-8 flex flex-col gap-6 border-b border-tea-sage/20 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-tea-sage-dark dark:text-tea-sage">
            {SHOP_NAME}
          </h1>
          <p className="mt-1 text-sm text-tea-stone-light dark:text-tea-amber-soft">
            {SHOP_ADDRESS}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-wider text-tea-stone-light dark:text-tea-amber-soft">
            Invoice
          </p>
          <p className="font-semibold text-tea-stone dark:text-tea-cream">
            {invoiceNumber}
          </p>
          <p className="mt-1 text-sm text-tea-stone-light dark:text-tea-amber-soft">
            {date}
          </p>
        </div>
      </div>

      {customer && (customer.name || customer.email) && (
        <div className="mb-6">
          <p className="mb-1 text-xs font-medium uppercase tracking-wider text-tea-stone-light dark:text-tea-amber-soft">
            Bill to
          </p>
          <p className="font-medium text-tea-stone dark:text-tea-cream">
            {customer.name}
          </p>
          <p className="text-sm text-tea-stone-light dark:text-tea-amber-soft">
            {customer.email}
          </p>
          {(customer.address || customer.city) && (
            <p className="mt-1 text-sm text-tea-stone-light dark:text-tea-amber-soft">
              {[customer.address, customer.city, customer.zip]
                .filter(Boolean)
                .join(", ")}
            </p>
          )}
        </div>
      )}

      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-tea-sage/20 text-xs uppercase tracking-wider text-tea-stone-light dark:text-tea-amber-soft">
            <th className="pb-3 font-medium">Item</th>
            <th className="pb-3 text-right font-medium">Qty</th>
            <th className="pb-3 text-right font-medium">Unit price</th>
            <th className="pb-3 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr
              key={item.id}
              className="border-b border-tea-sage/10 text-tea-stone dark:text-tea-cream"
            >
              <td className="py-3 font-medium">{item.name}</td>
              <td className="py-3 text-right">{item.quantity}</td>
              <td className="py-3 text-right">${formatMoney(item.price)}</td>
              <td className="py-3 text-right">
                ${formatLineTotal(item.price, item.quantity)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-6 flex justify-end">
        <div className="w-full max-w-xs space-y-2 text-sm">
          <div className="flex justify-between text-tea-stone-light dark:text-tea-amber-soft">
            <span>Subtotal</span>
            <span>${formatMoney(subtotal)}</span>
          </div>
          <div className="flex justify-between text-tea-stone-light dark:text-tea-amber-soft">
            <span>Tax (8%)</span>
            <span>${formatMoney(tax)}</span>
          </div>
          <div className="flex justify-between border-t border-tea-sage/20 pt-3 text-base font-semibold text-tea-stone dark:text-tea-cream">
            <span>Total</span>
            <span>${formatMoney(total)}</span>
          </div>
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-tea-stone-light dark:text-tea-amber-soft">
        Thank you for your order. Enjoy your tea.
      </p>
    </div>
  );

  return content;
}

export { TAX_RATE };
