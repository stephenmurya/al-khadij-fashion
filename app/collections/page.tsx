import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";

export default function CollectionsPage() {
  return (
    <div className="px-4 pb-10 md:px-8">
      <section className="mx-auto max-w-6xl py-10 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.36em] text-black/45">The Atelier</p>
            <h1 className="mt-5 font-display text-5xl leading-[0.88] md:text-7xl">Collections in measured motion.</h1>
          </div>
          <p className="max-w-2xl text-base leading-8 text-black/62">
            A gallery-led catalog of abayas, hijabs, and layered modest separates designed with quiet drama. Hover
            states remain restrained so the garments keep their calm, editorial presence.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-black/45">
          <span className="rounded-full border border-black/10 bg-white/35 px-4 py-2">Luxury Abayas</span>
          <span className="rounded-full border border-black/10 bg-white/35 px-4 py-2">Bespoke Modest Wear</span>
          <span className="rounded-full border border-black/10 bg-white/35 px-4 py-2">Premium Hijabs</span>
        </div>

        <div className="columns-1 gap-8 md:columns-2">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
