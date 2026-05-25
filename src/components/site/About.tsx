export function About() {
  return (
    <section id="about" className="py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-4 reveal">
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
              <span className="text-gold">01</span> &nbsp;/&nbsp; About
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1] text-balance">
              A craftsman for the<br />
              <em className="text-gold not-italic">commerce era.</em>
            </h2>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 reveal">
            <p className="text-xl lg:text-2xl leading-relaxed text-balance">
              The Peak Agency has spent nearly a decade helping founders,
              agencies, and global brands launch storefronts, refine identities,
              and scale revenue through deliberate design and modern marketing.
            </p>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              We blend the discipline of classically trained designers with the
              speed of AI-native operators — building sites that look expensive,
              load fast, and turn visitors into customers. Every engagement is
              treated like a partnership: clear strategy, honest communication,
              and obsessive attention to the details that move the needle.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-4">
              {[
                { t: "Mission", d: "Make world-class digital craft accessible to ambitious founders." },
                { t: "Approach", d: "Strategy first. Pixels second. Conversion always." },
              ].map((b) => (
                <div
                  key={b.t}
                  className="p-6 rounded-2xl border border-border bg-card/40 backdrop-blur-sm"
                >
                  <div className="text-xs uppercase tracking-[0.2em] text-gold mb-2">{b.t}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{b.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
