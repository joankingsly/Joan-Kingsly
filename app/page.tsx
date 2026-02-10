import type { Metadata } from "next";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Leaf & Steam – Tea Shop",
  description: "Premium loose leaf and herbal teas. Order online with easy billing.",
};

export default function HomePage() {
  const featured = products.slice(0, 4);
  const rest = products.slice(4);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <section className="mb-12">
        <h2 className="font-serif mb-6 text-2xl font-bold text-tea-sage-dark dark:text-tea-sage">
          Featured teas
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <section>
        <h2 className="font-serif mb-6 text-2xl font-bold text-tea-sage-dark dark:text-tea-sage">
          All teas
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
