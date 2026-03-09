import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";

import { EditorialFrame } from "@/components/editorial-frame";

export default function ConciergePage() {
  return (
    <div className="px-4 pb-10 md:px-8">
      <section className="mx-auto max-w-6xl py-10 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.36em] text-black/45">Concierge</p>
            <h1 className="mt-5 max-w-xl font-display text-5xl leading-[0.9] md:text-7xl">
              Private fittings and bespoke appointments.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-black/62">
              A dedicated portal for women seeking tailored guidance, occasion dressing, or a one-to-one fitting
              experience with the Al-Khadij team.
            </p>
          </div>
          <EditorialFrame
            eyebrow="Client Experience"
            title="A calm, personal process from first enquiry to final fitting."
            description="Reserved visual space for future showroom or atelier photography."
            tone="sand"
            className="min-h-[26rem]"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[2.5rem] border border-black/10 bg-white/40 p-8 shadow-soft backdrop-blur md:p-12">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.34em] text-black/45">Book a Bespoke Consultation</p>
              <h2 className="mt-4 font-display text-4xl leading-[0.95] md:text-5xl">Reserve your private fitting.</h2>
            </div>
            <CalendarDays className="h-6 w-6 text-black/38" strokeWidth={1.3} />
          </div>

          <form className="mt-10 space-y-8">
            <div className="relative border-b border-black/15 pb-2">
              <input
                id="name"
                name="name"
                type="text"
                placeholder=" "
                required
                className="peer h-12 w-full bg-transparent pt-4 text-sm text-[var(--color-ink)] outline-none"
              />
              <label
                htmlFor="name"
                className="floating-label peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-black/65 peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-black/65"
              >
                Name
              </label>
            </div>

            <div className="relative border-b border-black/15 pb-2">
              <input
                id="occasion"
                name="occasion"
                type="text"
                placeholder=" "
                required
                className="peer h-12 w-full bg-transparent pt-4 text-sm text-[var(--color-ink)] outline-none"
              />
              <label
                htmlFor="occasion"
                className="floating-label peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-black/65 peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-black/65"
              >
                Occasion
              </label>
            </div>

            <div className="relative border-b border-black/15 pb-2">
              <input
                id="preferred-date"
                name="preferred-date"
                type="date"
                required
                className="peer h-12 w-full bg-transparent pt-4 text-sm text-[var(--color-ink)] outline-none"
              />
              <label htmlFor="preferred-date" className="floating-label top-0 text-[10px] text-black/65">
                Preferred Date
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-[var(--color-ink)] px-8 py-4 text-sm uppercase tracking-[0.28em] text-[var(--color-ivory)] transition-transform duration-500 hover:-translate-y-0.5"
            >
              Submit Request
            </button>
          </form>
        </div>

        <div className="rounded-[2.5rem] border border-black/10 bg-[rgba(23,22,20,0.94)] p-8 text-[var(--color-ivory)] shadow-soft md:p-12">
          <p className="text-[11px] uppercase tracking-[0.34em] text-white/45">Client Services</p>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] md:text-5xl">Speak with the house concierge.</h2>
          <div className="mt-10 space-y-7 text-sm leading-7 text-white/70">
            <div className="flex items-start gap-4">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-white/52" strokeWidth={1.3} />
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/45">Email</p>
                <p>concierge@alkhadijfashion.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-white/52" strokeWidth={1.3} />
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/45">Phone</p>
                <p>+234 (0) 000 000 0000</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-white/52" strokeWidth={1.3} />
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/45">Consultation Studios</p>
                <p>Lagos, Nigeria</p>
                <p>London, United Kingdom</p>
              </div>
            </div>
          </div>
          <p className="mt-10 border-t border-white/10 pt-8 text-sm leading-7 text-white/58">
            Bespoke appointments are confirmed after a stylist review. Please allow up to one business day for a
            response with availability and next steps.
          </p>
        </div>
      </section>
    </div>
  );
}
