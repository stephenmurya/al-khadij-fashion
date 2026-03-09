import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { EditorialFrame } from "@/components/editorial-frame";
import { ParallaxShowcase } from "@/components/parallax-showcase";
import { featuredProducts } from "@/data/products";

export default function HomePage() {
  return (
    <div className="pb-8">
      <section className="relative isolate flex min-h-[calc(100vh-6rem)] items-end overflow-hidden px-4 pb-14 pt-8 md:px-8 md:pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(231,220,200,0.88),transparent_36%),linear-gradient(180deg,rgba(247,241,232,0.76)_0%,rgba(244,236,224,0.82)_50%,rgba(241,232,217,0.92)_100%)]" />
        <div className="absolute inset-y-8 right-[-12%] hidden w-[52vw] rounded-[3rem] border border-black/5 bg-[linear-gradient(160deg,rgba(247,241,232,0.74)_0%,rgba(215,194,162,0.78)_46%,rgba(89,99,79,0.82)_100%)] shadow-soft lg:block" />
        <div className="absolute right-[8%] top-28 hidden h-[68vh] w-[28vw] rounded-[2.5rem] border border-white/20 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.4),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.18),rgba(255,255,255,0.04))] backdrop-blur-sm lg:block" />

        <div className="relative mx-auto grid w-full max-w-6xl items-end gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,0.8fr)]">
          <div>
            <p className="silk-fade text-[11px] uppercase tracking-[0.38em] text-black/48">
              Luxury modest dressing, reimagined
            </p>
            <h1 className="silk-rise mt-6 max-w-3xl font-display text-[4rem] leading-[0.84] tracking-[0.01em] text-[var(--color-ink)] sm:text-[5rem] lg:text-[7rem]">
              Redefining
              <br />
              Modest Elegance
            </h1>
            <p className="silk-rise mt-8 max-w-xl text-base leading-8 text-black/62 md:text-lg">
              Al-Khadij Fashion shapes abayas, layered separates, and refined hijabs with generous drape,
              considered tailoring, and a calm sense of luxury.
            </p>
            <div className="silk-rise mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/collections"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[var(--color-ink)] px-7 py-4 text-sm uppercase tracking-[0.28em] text-[var(--color-ivory)] transition-transform duration-500 hover:-translate-y-0.5"
              >
                Explore The Atelier
                <ArrowRight className="h-4 w-4" strokeWidth={1.3} />
              </Link>
              <Link
                href="/concierge"
                className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/40 px-7 py-4 text-sm uppercase tracking-[0.28em] text-[var(--color-ink)] backdrop-blur transition-colors duration-500 hover:bg-white/60"
              >
                Reserve A Fitting
              </Link>
            </div>
          </div>

          <div className="hidden lg:block lg:justify-self-end lg:w-full lg:max-w-[28rem]">
            <EditorialFrame
              eyebrow="Editorial Preview"
              title="Silhouettes in quiet motion"
              description="Large-format placeholder art direction for uncropped future campaign imagery."
              tone="olive"
              className="h-[38rem]"
            />
          </div>

          <div className="lg:hidden">
            <EditorialFrame
              eyebrow="Editorial Preview"
              title="Silhouettes in quiet motion"
              description="Large-format image placeholders are staged here for future campaign photography."
              tone="olive"
              className="h-[30rem]"
            />
          </div>
        </div>
      </section>

      <section className="px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[0.48fr_1fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-[11px] uppercase tracking-[0.34em] text-black/45">Featured Silhouettes</p>
            <h2 className="mt-5 font-display text-5xl leading-[0.92] md:text-6xl">
              A curated gallery of flowing form.
            </h2>
            <p className="mt-6 max-w-md text-base leading-8 text-black/62">
              Offset compositions and gentle scroll movement mirror the sweep of silk, giving the homepage the pace
              of an editorial spread instead of a rigid storefront.
            </p>
          </div>

          <ParallaxShowcase products={featuredProducts} />
        </div>
      </section>

      <section className="px-4 pb-10 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 rounded-[2.5rem] border border-black/10 bg-white/35 p-8 shadow-soft backdrop-blur md:p-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-black/45">Maison Notes</p>
            <h2 className="mt-5 font-display text-4xl leading-[0.95] md:text-5xl">
              Crafted for women who value restraint, softness, and exacting finish.
            </h2>
          </div>
          <div className="space-y-6 text-sm leading-8 text-black/62">
            <p>
              Each collection is composed as a sequence of silhouettes rather than a volume of products. Fabrics are
              selected for drape, opacity, and touch, then refined through meticulous tailoring.
            </p>
            <Link
              href="/heritage"
              className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.28em] text-[var(--color-ink)]"
            >
              Discover the heritage
              <ArrowRight className="h-4 w-4" strokeWidth={1.3} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
