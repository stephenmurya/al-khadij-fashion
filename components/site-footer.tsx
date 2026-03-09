import Link from "next/link";
import { ArrowRight, Instagram, Mail, MessageCircle } from "lucide-react";

const careLinks = [
  { href: "/collections", label: "The Atelier" },
  { href: "/heritage", label: "Craftsmanship" },
  { href: "/concierge", label: "Private Appointments" },
];

const socialLinks = [
  { href: "mailto:concierge@alkhadijfashion.com", label: "Email", icon: Mail },
  { href: "https://instagram.com", label: "Instagram", icon: Instagram },
  { href: "https://wa.me/2340000000000", label: "WhatsApp", icon: MessageCircle },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-black/10 bg-[rgba(23,22,20,0.98)] text-[rgba(247,241,232,0.84)]">
      <div className="mx-auto grid max-w-6xl gap-16 px-4 py-16 md:px-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.34em] text-[rgba(247,241,232,0.5)]">
            Quiet luxury, tailored softly
          </p>
          <h2 className="mt-6 max-w-xl font-display text-5xl leading-[0.95] text-[var(--color-ivory)] md:text-6xl">
            Join the private list for atelier notes and first access.
          </h2>
          <form className="mt-8 max-w-xl">
            <label className="flex items-center gap-4 rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur">
              <input
                type="email"
                name="email"
                aria-label="Email address"
                placeholder="Email address"
                className="h-12 flex-1 bg-transparent text-sm text-[var(--color-ivory)] outline-none placeholder:text-[rgba(247,241,232,0.42)]"
              />
              <button
                type="submit"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/10 transition-colors duration-300 hover:bg-white/16"
                aria-label="Subscribe to newsletter"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.3} />
              </button>
            </label>
          </form>
          <p className="mt-4 text-sm leading-7 text-[rgba(247,241,232,0.5)]">
            Dispatches from Al-Khadij include collection previews, bespoke availability, and care rituals.
          </p>
        </div>

        <div className="grid gap-12 sm:grid-cols-2">
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.34em] text-[rgba(247,241,232,0.45)]">Client Care</h3>
            <div className="mt-6 space-y-4">
              {careLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block font-display text-2xl text-[var(--color-ivory)] transition-opacity duration-300 hover:opacity-70"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[11px] uppercase tracking-[0.34em] text-[rgba(247,241,232,0.45)]">Social</h3>
            <div className="mt-6 space-y-4">
              {socialLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.24em] text-[rgba(247,241,232,0.72)] transition-opacity duration-300 hover:opacity-70"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.3} />
                    {link.label}
                  </a>
                );
              })}
            </div>
            <p className="mt-8 text-sm leading-7 text-[rgba(247,241,232,0.5)]">
              Lagos and London consultations by appointment. Concierge replies within one business day.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
