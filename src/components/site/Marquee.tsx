const items = [
  "Shopify Plus",
  "AI Websites",
  "Klaviyo",
  "Meta Ads",
  "Figma",
  "Webflow",
  "Lovable",
  "Mailchimp",
  "Adobe Suite",
  "Conversion Design",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <section className="py-10 border-y border-border overflow-hidden">
      <div className="flex marquee whitespace-nowrap">
        {row.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-10 px-10 text-2xl md:text-3xl font-display text-muted-foreground"
          >
            {t}
            <span className="w-2 h-2 rounded-full bg-gold/60" />
          </span>
        ))}
      </div>
    </section>
  );
}
