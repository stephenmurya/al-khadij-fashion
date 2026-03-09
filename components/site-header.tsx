"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "The Atelier" },
  { href: "/heritage", label: "Heritage" },
  { href: "/concierge", label: "Concierge" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 px-4 transition-all duration-500 md:px-8 ${scrolled ? "pt-4" : "pt-6"}`}>
      <div
        className={`mx-auto max-w-6xl rounded-full border transition-all duration-500 ${
          scrolled
            ? "border-black/10 bg-[rgba(247,241,232,0.76)] shadow-soft backdrop-blur-2xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="relative flex min-h-[4.5rem] items-center justify-between px-5 md:hidden">
          <Link href="/" className="font-display text-[1.7rem] tracking-[0.08em] text-[var(--color-ink)]">
            Al-Khadij
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((current) => !current)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/40 text-[var(--color-ink)] backdrop-blur"
          >
            {menuOpen ? <X className="h-5 w-5" strokeWidth={1.3} /> : <Menu className="h-5 w-5" strokeWidth={1.3} />}
          </button>
        </div>

        <nav className="hidden min-h-[4.75rem] items-center justify-center gap-10 px-8 md:flex">
          <Link
            href="/"
            className={`text-[11px] uppercase tracking-[0.32em] transition-opacity duration-300 ${
              isActive(pathname, "/") ? "opacity-100" : "opacity-55 hover:opacity-100"
            }`}
          >
            Home
          </Link>
          <Link
            href="/collections"
            className={`text-[11px] uppercase tracking-[0.32em] transition-opacity duration-300 ${
              isActive(pathname, "/collections") ? "opacity-100" : "opacity-55 hover:opacity-100"
            }`}
          >
            The Atelier
          </Link>
          <Link
            href="/"
            className="px-3 font-display text-[2rem] tracking-[0.08em] text-[var(--color-ink)]"
          >
            Al-Khadij
          </Link>
          <Link
            href="/heritage"
            className={`text-[11px] uppercase tracking-[0.32em] transition-opacity duration-300 ${
              isActive(pathname, "/heritage") ? "opacity-100" : "opacity-55 hover:opacity-100"
            }`}
          >
            Heritage
          </Link>
          <Link
            href="/concierge"
            className={`text-[11px] uppercase tracking-[0.32em] transition-opacity duration-300 ${
              isActive(pathname, "/concierge") ? "opacity-100" : "opacity-55 hover:opacity-100"
            }`}
          >
            Concierge
          </Link>
        </nav>
      </div>

      <div
        className={`mx-auto mt-3 max-w-6xl overflow-hidden rounded-[1.75rem] border border-black/10 bg-[rgba(247,241,232,0.88)] px-5 backdrop-blur-2xl transition-all duration-500 md:hidden ${
          menuOpen ? "max-h-80 py-5 opacity-100 shadow-soft" : "pointer-events-none max-h-0 py-0 opacity-0"
        }`}
      >
        <div className="space-y-4 pb-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block text-sm uppercase tracking-[0.26em] ${
                isActive(pathname, item.href) ? "text-[var(--color-ink)]" : "text-black/58"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="border-t border-black/10 pt-4 text-sm leading-7 text-black/58">
          Private fittings, refined essentials, and bespoke silhouettes crafted with measured ease.
        </div>
      </div>
    </header>
  );
}
