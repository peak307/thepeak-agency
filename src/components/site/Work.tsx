import shopify from "@/assets/work-shopify.jpg";
import ai from "@/assets/work-ai.jpg";
import brand from "@/assets/work-brand.jpg";
import marketing from "@/assets/work-marketing.jpg";

const projects = [
  {
    img: shopify,
    tag: "Shopify · Beauty",
    title: "Suvery Skincare",
    challenge: "Tired Shopify store losing 70% of paid traffic at PDP.",
    solution: "Full storefront redesign, refined PDP, Klaviyo flows, and a guided quiz.",
    results: "+182% conversion rate · 3.4× ROAS in 90 days.",
  },
  {
    img: ai,
    tag: "AI Website · SaaS",
    title: "Almates Analytics",
    challenge: "Six-week launch window for a category-defining AI product.",
    solution: "AI-assisted design system, custom landing, demo capture, lifecycle emails.",
    results: "1,200 demos booked in first month · sub-1.2s LCP.",
  },
  {
    img: brand,
    tag: "Brand Identity",
    title: "Kolanut Studio",
    challenge: "Bootstrapped agency with no recognizable visual system.",
    solution: "Identity, monogram, type system, packaging, and a Notion brand book.",
    results: "Won 4 enterprise pitches in the first quarter post-rebrand.",
  },
  {
    img: marketing,
    tag: "Growth · D2C",
    title: "Heriel Apparel",
    challenge: "Plateaued ad accounts spending $80k/mo with flat ROAS.",
    solution: "Creative refresh, funnel rebuild, email automation, CRO sprint.",
    results: "+47% blended ROAS · $1.1M added revenue in 6 months.",
  },
];

export function Work() {
  return (
    <section id="work" className="py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 reveal">
          <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
            <span className="text-gold">03</span> &nbsp;/&nbsp; Selected Work
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1] max-w-3xl text-balance">
            Projects that earned their<br />
            <em className="text-gold not-italic">return on craft.</em>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className={`reveal group ${i % 2 === 1 ? "lg:mt-24" : ""}`}
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-card mb-6">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={1280}
                  height={960}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-foreground/10 rounded-2xl" />
                <span className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-background/70 backdrop-blur-md border border-border text-xs uppercase tracking-[0.2em]">
                  {p.tag}
                </span>
              </div>
              <h3 className="font-display text-3xl lg:text-4xl mb-5">{p.title}</h3>
              <dl className="space-y-3 text-sm">
                {[
                  { k: "Challenge", v: p.challenge },
                  { k: "Solution", v: p.solution },
                  { k: "Results", v: p.results, gold: true },
                ].map((row) => (
                  <div key={row.k} className="grid grid-cols-[110px_1fr] gap-4 items-baseline border-t border-border pt-3">
                    <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {row.k}
                    </dt>
                    <dd className={row.gold ? "text-gold" : "text-foreground/90"}>
                      {row.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
