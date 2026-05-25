import portrait from "@/assets/hero-portrait.jpg";

export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 lg:pt-44 lg:pb-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-7 reveal">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground mb-8">
              <span className="w-10 h-px bg-gold" />
              The Peak Agency · Available for new projects · 2026
            </div>
            <h1 className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-tight">
              Helping brands grow with<br />
              Shopify, Marketing & <em className="text-gold not-italic font-display">AI Websites.</em>
            </h1>
            <p className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed">
              The Peak Agency is a results-driven studio led by Ade —
              eCommerce strategist, Shopify specialist, and AI website creator
              turning traffic into revenue with design that converts.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gold text-ink font-medium hover:shadow-gold transition-all duration-500"
              >
                Hire Me
                <span className="w-6 h-px bg-ink group-hover:w-10 transition-all duration-300" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full border border-border text-foreground hover:border-gold hover:text-gold transition-colors duration-300"
              >
                View Work
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 reveal">
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden">
              <img
                src={portrait}
                alt="Portrait of Ade, eCommerce and AI website specialist"
                width={1024}
                height={1280}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-foreground/10 rounded-[2rem]" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center text-xs uppercase tracking-[0.25em]">
                <span className="px-3 py-1.5 rounded-full bg-background/60 backdrop-blur-md border border-border">
                  Founder
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 border-y border-border divide-x divide-border reveal">
          {[
            { v: "8+", l: "Years experience" },
            { v: "120+", l: "Projects shipped" },
            { v: "$4M+", l: "Revenue generated" },
            { v: "40+", l: "Happy clients" },
          ].map((s) => (
            <div key={s.l} className="px-4 py-8 text-center">
              <div className="font-display text-4xl md:text-5xl text-gold">{s.v}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
