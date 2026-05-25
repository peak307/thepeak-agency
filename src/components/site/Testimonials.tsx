import a1 from "@/assets/avatar-1.jpg";
import a2 from "@/assets/avatar-2.jpg";
import a3 from "@/assets/avatar-3.jpg";

const quotes = [
  {
    img: a1,
    name: "Amara Okonkwo",
    role: "Founder, Suvery Skincare",
    text: "The Peak Agency rebuilt our Shopify store and the difference was instant — conversion nearly tripled and the brand finally looks the way it should.",
  },
  {
    img: a2,
    name: "David Lindgren",
    role: "CEO, Almates Analytics",
    text: "The Peak Agency shipped our launch site in two weeks. Strategy, design, copy, automations — all of it premium. Best money we spent this year.",
  },
  {
    img: a3,
    name: "Mei Tanaka",
    role: "Brand Director, Heriel",
    text: "A rare designer who actually understands marketing math. Our ads, emails, and storefront finally tell one coherent story.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 reveal max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
            <span className="text-gold">05</span> &nbsp;/&nbsp; Voices
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1] text-balance">
            What founders say after<br />
            <em className="text-gold not-italic">we ship.</em>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {quotes.map((q) => (
            <figure
              key={q.name}
              className="reveal p-8 lg:p-10 rounded-2xl border border-border bg-card/40 flex flex-col"
            >
              <div className="text-gold font-display text-5xl leading-none mb-4">"</div>
              <blockquote className="text-lg leading-relaxed flex-1">
                {q.text}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 pt-6 border-t border-border">
                <img
                  src={q.img}
                  alt={q.name}
                  loading="lazy"
                  width={512}
                  height={512}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium">{q.name}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-[0.15em] mt-0.5">
                    {q.role}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
