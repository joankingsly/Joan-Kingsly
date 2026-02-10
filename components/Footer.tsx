import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-tea-sage/20 bg-tea-sage/5 dark:border-tea-sage-dark/30 dark:bg-tea-stone/30">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Link
            href="/"
            className="font-serif text-sm font-semibold text-tea-sage-dark hover:text-tea-sage dark:text-tea-sage dark:hover:text-tea-amber-soft"
          >
            Leaf &amp; Steam
          </Link>
          <p className="text-sm text-tea-stone-light dark:text-tea-amber-soft">
            © {new Date().getFullYear()} Leaf &amp; Steam Tea Shop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
