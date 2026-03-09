import { EditorialFrame } from "@/components/editorial-frame";

export default function HeritagePage() {
  return (
    <div className="px-4 pb-10 md:px-8">
      <section className="mx-auto max-w-6xl py-10 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.36em] text-black/45">Heritage</p>
            <h1 className="mt-5 max-w-xl font-display text-5xl leading-[0.9] md:text-7xl">
              Fabric, patience, and a softer form of precision.
            </h1>
          </div>
          <p className="max-w-2xl self-end text-base leading-8 text-black/62">
            Al-Khadij Fashion was built around the belief that modest dressing can be both composed and deeply
            luxurious. Our approach begins with touch, movement, and proportion before it ever becomes a finished
            garment.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 py-4 lg:grid-cols-[1.05fr_0.95fr]">
        <EditorialFrame
          eyebrow="Textile Study"
          title="Materials chosen for drape, opacity, and whisper-soft structure."
          description="Campaign imagery can be introduced here without reworking layout proportions."
          tone="champagne"
          className="min-h-[32rem]"
        />
        <div className="flex flex-col justify-center rounded-[2rem] border border-black/10 bg-white/35 p-8 shadow-soft backdrop-blur md:p-12">
          <p className="text-[11px] uppercase tracking-[0.34em] text-black/45">Fabric Quality</p>
          <h2 className="mt-5 font-display text-4xl leading-[0.95] md:text-5xl">Every silhouette begins with how the cloth falls.</h2>
          <p className="mt-6 text-base leading-8 text-black/62">
            Silk blends, chiffon, washed satins, and refined crepes are selected for the way they temper light and
            shape movement. The goal is not excess, but tactility that feels unmistakably elevated.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 py-8 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="order-2 flex flex-col justify-center rounded-[2rem] border border-black/10 bg-[rgba(89,99,79,0.92)] p-8 text-[var(--color-ivory)] shadow-soft md:p-12 lg:order-1">
          <p className="text-[11px] uppercase tracking-[0.34em] text-white/55">Tailoring</p>
          <h2 className="mt-5 font-display text-4xl leading-[0.95] md:text-5xl">
            The artistry lies in restraint, balance, and deliberate coverage.
          </h2>
          <p className="mt-6 text-base leading-8 text-white/74">
            Sleeves are eased to move beautifully, seams are placed to elongate, and proportions are refined until the
            garment feels calm from every angle. Modesty is treated as an art of silhouette rather than a limitation.
          </p>
        </div>
        <EditorialFrame
          eyebrow="Tailoring Room"
          title="Cuts that glide, layers that hold their line."
          description="Generous whitespace keeps the heritage narrative feeling like an editorial essay."
          tone="olive"
          className="order-1 min-h-[32rem] lg:order-2"
        />
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 py-8 lg:grid-cols-[1.12fr_0.88fr]">
        <div className="rounded-[2rem] border border-black/10 bg-white/35 p-8 shadow-soft backdrop-blur md:p-12">
          <p className="text-[11px] uppercase tracking-[0.34em] text-black/45">Vision</p>
          <h2 className="mt-5 font-display text-4xl leading-[0.95] md:text-5xl">
            A modern modest house with the mood of a private salon.
          </h2>
          <p className="mt-6 text-base leading-8 text-black/62">
            The brand vision is simple: garments that feel enduring, personal, and dignified. Collections are composed
            to move across ceremony, travel, and quiet daily elegance without losing emotional richness.
          </p>
          <blockquote className="mt-10 max-w-xl border-l border-black/10 pl-6 font-display text-3xl leading-tight text-[var(--color-ink)]">
            "Luxury is the feeling of being fully considered."
          </blockquote>
        </div>
        <EditorialFrame
          eyebrow="Maison Portrait"
          title="An airy visual system built for future editorial campaigns."
          description="The design leaves generous room for stills, fabric studies, and founder portraiture."
          tone="rose"
          className="min-h-[32rem]"
        />
      </section>
    </div>
  );
}
