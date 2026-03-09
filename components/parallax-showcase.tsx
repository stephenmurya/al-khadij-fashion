"use client";

import { useEffect, useState } from "react";

import type { Product } from "@/data/products";

import { EditorialFrame } from "@/components/editorial-frame";

type ParallaxShowcaseProps = {
  products: Product[];
};

const desktopPlacements = [
  "lg:left-0 lg:top-20",
  "lg:left-[29%] lg:top-0",
  "lg:right-0 lg:top-28",
];

const travelRates = [0.08, 0.12, 0.1];

export function ParallaxShowcase({ products }: ParallaxShowcaseProps) {
  const [scrollY, setScrollY] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    handleScroll();
    handleResize();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="relative flex flex-col gap-6 lg:h-[46rem] lg:block">
      {products.map((product, index) => (
        <div
          key={product.slug}
          className={`relative w-full lg:absolute lg:w-[30%] ${desktopPlacements[index] ?? ""}`}
          style={{
            transform: isDesktop ? `translate3d(0, ${scrollY * (travelRates[index] ?? 0.08)}px, 0)` : undefined,
          }}
        >
          <EditorialFrame
            eyebrow={product.category}
            title={product.name}
            description={product.fabric}
            tone={product.tone}
            className="silk-drift"
            style={{ height: index === 1 ? 520 : 440 }}
          />
        </div>
      ))}
    </div>
  );
}
