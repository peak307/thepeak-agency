import { useState } from "react";
import {
  ShoppingBag,
  Layout,
  Sparkles,
  Globe,
  Mail,
  Megaphone,
  Palette,
  MousePointerClick,
  Gauge,
  Plus,
} from "lucide-react";

const services = [
  {
    icon: ShoppingBag,
    title: "Shopify Store Setup",
    short: "Launch a high-converting Shopify store from zero.",
    long: "Theme selection, product architecture, payment & shipping, apps, SEO basics, and launch QA — fully managed end-to-end so you can sell on day one.",
  },
  {
    icon: Layout,
    title: "Shopify Redesign",
    short: "Modernize your storefront for trust and conversions.",
    long: "Audit, IA rework, premium UI redesign, performance pass, and CRO experiments — turning tired stores into revenue machines without losing your traffic.",
  },
  {
    icon: Sparkles,
    title: "AI Website Creation",
    short: "Fast, modern, AI-powered sites for any business.",
    long: "Build fast, modern, responsive AI-powered websites for businesses, agencies, churches, brands, startups, and personal portfolios — shipped in days, not months.",
  },
  {
    icon: Globe,
    title: "Business Website Design",
    short: "Premium marketing sites that earn trust at first scroll.",
    long: "Strategy, copywriting direction, custom design, and a CMS your team can actually use. Built for SEO, speed, and conversions.",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    short: "Klaviyo & Mailchimp flows that print revenue.",
    long: "Welcome, abandoned cart, post-purchase, win-back. Beautifully designed, segmented, and tested for measurable lift in repeat revenue.",
  },
  {
    icon: Megaphone,
    title: "Social Media Marketing",
    short: "Content systems and ads that build brand and pipeline.",
    long: "Strategy, content calendars, paid amplification on Meta and TikTok, and dashboards that make performance obvious.",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    short: "Identity, packaging, and campaign visuals.",
    long: "From logo systems to launch creatives — design that feels intentional, premium, and unmistakably yours across every touchpoint.",
  },
  {
    icon: MousePointerClick,
    title: "Landing Page Design",
    short: "Single pages engineered to convert traffic.",
    long: "Offer framing, hero design, social proof, objection handling, and CRO copy — built and tested to maximize ROAS on paid traffic.",
  },
  {
    icon: Gauge,
    title: "Website Optimization",
    short: "Speed, SEO, and CRO tune-ups for existing sites.",
    long: "Core Web Vitals, technical SEO, accessibility, analytics setup, and A/B test program — squeeze more revenue from the traffic you already have.",
  },
];

export function Services() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="services" className="py-28 lg:py-40 relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 reveal">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
              <span className="text-gold">02</span> &nbsp;/&nbsp; Services
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1] max-w-3xl text-balance">
              Everything you need to sell, scale, and stand out
              <em className="text-gold not-italic"> online.</em>
            </h2>
          </div>
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-muted-foreground hover:text-gold transition-colors"
          >
            Start a project →
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {services.map((s, i) => {
            const Icon = s.icon;
            const isOpen = open === i;
            return (
              <div
                key={s.title}
                className="bg-background p-8 lg:p-10 group relative reveal flex flex-col"
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="w-12 h-12 rounded-xl border border-border grid place-items-center group-hover:border-gold group-hover:text-gold transition-colors duration-300">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="font-display text-2xl mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {s.short}
                </p>

                <div
                  className={`grid transition-all duration-500 ${
                    isOpen ? "grid-rows-[1fr] mt-4 opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm text-foreground/80 leading-relaxed pt-3 border-t border-border">
                      {s.long}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold self-start"
                >
                  <Plus
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    strokeWidth={2}
                  />
                  {isOpen ? "Close" : "Learn more"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
