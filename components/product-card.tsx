import { ArrowUpRight } from "lucide-react";

import type { Product } from "@/data/products";

import { EditorialFrame } from "@/components/editorial-frame";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="mb-10 break-inside-avoid">
      <div className="group">
        <div className="overflow-hidden rounded-[2rem]">
          <EditorialFrame
            eyebrow={product.category}
            title={product.name}
            description={product.palette}
            tone={product.tone}
            className="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.025]"
            style={{ height: product.imageHeight }}
          />
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <div className="max-w-md">
            <p className="text-[11px] uppercase tracking-[0.32em] text-black/45">{product.fabric}</p>
            <h3 className="mt-3 font-display text-3xl leading-none text-[var(--color-ink)]">
              {product.name}
            </h3>
            <p className="mt-3 text-sm leading-7 text-black/62">{product.note}</p>
          </div>

          <span className="mt-1 inline-flex shrink-0 items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-black/45">
            View
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.3} />
          </span>
        </div>
      </div>
    </article>
  );
}
