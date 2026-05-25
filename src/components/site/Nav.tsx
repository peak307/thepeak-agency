import { useEffect, useState } from "react";
import logo from "@/assets/peak-logo.png";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#testimonials", label: "Voices" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <span className="inline-flex items-center">
            <img
              src={logo}
              alt="The Peak Agency"
              width={160}
              height={48}
              className="h-9 w-auto object-contain [filter:brightness(0)_saturate(100%)_invert(78%)_sepia(38%)_saturate(420%)_hue-rotate(2deg)_brightness(95%)_contrast(92%)] group-hover:[filter:brightness(0)_saturate(100%)_invert(95%)] transition-[filter] duration-500"
            />
          </span>
          <span className="sr-only">The Peak Agency</span>
        </a>

        <nav className="hidden lg:flex items-center gap-8 text-sm">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 text-sm px-5 py-2.5 rounded-full bg-gold text-ink font-medium hover:shadow-gold transition-shadow duration-500"
          >
            Hire Me
            <span aria-hidden>→</span>
          </a>
          <button
            aria-label="Menu"
            onClick={() => setOpen(!open)}
            className="lg:hidden w-10 h-10 grid place-items-center rounded-full border border-border"
          >
            <span className="block w-4 h-px bg-foreground relative before:absolute before:left-0 before:-top-1.5 before:w-4 before:h-px before:bg-foreground after:absolute after:left-0 after:top-1.5 after:w-4 after:h-px after:bg-foreground" />
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <div className="px-6 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-lg text-muted-foreground hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
