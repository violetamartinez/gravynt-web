import { useI18n } from "@/lib/i18n";

export function ProcessCarousel() {
  const { t } = useI18n();
  const steps = [0, 1, 2, 3, 4, 5];
  // duplicate for seamless marquee
  const loop = [...steps, ...steps];

  return (
    <div
      className="group relative mt-12 overflow-hidden"
      style={{
        maskImage: "linear-gradient(90deg, transparent, black 6%, black 94%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, black 6%, black 94%, transparent)",
      }}
    >
      <div className="flex w-max gap-6 animate-marquee-x group-hover:[animation-play-state:paused]">
        {loop.map((i, idx) => (
          <article
            key={`${i}-${idx}`}
            className="relative w-[280px] shrink-0 overflow-hidden rounded-2xl border border-border bg-card/40 p-6 backdrop-blur-md transition-all hover:-translate-y-1 hover:border-primary/40 hover:bg-card/70 md:w-[320px] lg:w-[340px]"
          >
            <div className="absolute -top-px left-6 right-6 h-px bg-grad-aurora opacity-0 transition-opacity hover:opacity-100" />
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Phase / 0{i + 1}
            </div>
            <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">
              {t(`process.steps.${i}.t`)}
            </h3>
            <p className="mt-3 min-h-[88px] text-sm leading-relaxed text-muted-foreground">
              {t(`process.steps.${i}.d`)}
            </p>
            <div className="mt-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-glow" />
              GRV · partnership
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
