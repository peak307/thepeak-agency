import {
  Store, Bot, BarChart3, Brush, Sparkles, Compass,
  Target, MonitorSmartphone, TrendingUp,
} from "lucide-react";

const skills = [
  { icon: Store, name: "Shopify" },
  { icon: Bot, name: "AI Website Creation" },
  { icon: BarChart3, name: "Digital Marketing" },
  { icon: Brush, name: "Graphic Design" },
  { icon: Sparkles, name: "Branding" },
  { icon: Compass, name: "Strategy" },
  { icon: Target, name: "Ads" },
  { icon: MonitorSmartphone, name: "Website Design" },
  { icon: TrendingUp, name: "Conversion Optimization" },
];

export function Skills() {
  return (
    <section id="skills" className="py-28 lg:py-40 relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 reveal max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
            <span className="text-gold">04</span> &nbsp;/&nbsp; Capabilities
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance break-words">
            A toolkit built for the{" "}
            <em className="text-gold not-italic">whole journey.</em>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {skills.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.name}
                className="reveal group relative p-6 lg:p-8 rounded-2xl border border-border bg-card/30 hover:bg-card/60 transition-colors duration-500"
              >
                <div className="flex items-center justify-between mb-10">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 text-gold grid place-items-center group-hover:bg-gold group-hover:text-ink transition-colors duration-500">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="font-display text-xl lg:text-2xl">{s.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
