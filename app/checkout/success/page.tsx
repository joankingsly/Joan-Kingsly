import Link from "next/link";

export default function CheckoutSuccessPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <h1 className="font-serif mb-4 text-3xl font-bold text-tea-sage-dark dark:text-tea-sage">
        Thank you for your order
      </h1>
      <p className="mb-8 text-tea-stone-light dark:text-tea-amber-soft">
        Your order has been received. We will send a confirmation email shortly. You can also visit the Billing page to view or print an invoice for future orders.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-block rounded-lg bg-tea-sage px-6 py-2.5 font-medium text-white hover:bg-tea-sage-dark dark:bg-tea-sage dark:hover:bg-tea-sage-dark"
        >
          Continue shopping
        </Link>
        <Link
          href="/billing"
          className="inline-block rounded-lg border border-tea-sage/50 px-6 py-2.5 font-medium text-tea-sage-dark hover:bg-tea-sage/10 dark:border-tea-sage dark:text-tea-sage dark:hover:bg-tea-sage/10"
        >
          Billing &amp; invoice
        </Link>
      </div>
    </div>
  );
}
