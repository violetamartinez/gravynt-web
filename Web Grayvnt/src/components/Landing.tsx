import { useEffect, useState } from "react";
import { GRV01 } from "./GRV01";
import { SystemMap } from "./SystemMap";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";
import { ContactForm } from "./ContactForm";
import { ProcessCarousel } from "./ProcessCarousel";
import { capabilities, useI18n } from "@/lib/i18n";
import gravyntLogo from "@/assets/gravynt-logo.png";


export default function Landing() {
  const { t, lang } = useI18n();
  const [mx, setMx] = useState(0);
  const [my, setMy] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMx((e.clientX / window.innerWidth - 0.5) * 2);
      setMy((e.clientY / window.innerHeight - 0.5) * 2);
    };
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const navItems = [
    { href: "#systems", label: t("nav.systems") },
    { href: "#capabilities", label: t("nav.capabilities") },
    { href: "#process", label: t("nav.process") },
    { href: "#work", label: t("nav.work") },
    { href: "#contact", label: t("nav.contact") },
  ];

  return (
    <div key={lang} className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Ambient background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-grad-hero" />
        <div className="absolute inset-0 grid-bg" />
        <div
          className="absolute left-1/2 top-1/3 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 bg-grad-glow animate-pulse-glow"
          style={{ transform: `translate(calc(-50% + ${mx * 30}px), calc(-50% + ${my * 30}px))` }}
        />
      </div>

      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 px-6 py-4 md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-border bg-card/40 px-5 py-2.5 backdrop-blur-xl">
          <a href="#top" aria-label="Gravynt" className="flex items-center gap-2.5">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-primary shadow-glow" />
            </span>
            <img src={gravyntLogo} alt="Gravynt" className="h-5 w-auto object-contain select-none" draggable={false} />
          </a>
          <nav className="hidden gap-7 text-xs text-muted-foreground md:flex">
            {navItems.map((n) => (
              <a key={n.href} href={n.href} className="transition-colors hover:text-foreground">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <a href="#contact" className="hidden md:inline-block">
              <MagneticButton className="rounded-full bg-grad-aurora px-4 py-1.5 text-xs font-medium text-primary-foreground shadow-glow">
                {t("nav.cta")}
              </MagneticButton>
            </a>
          </div>
        </div>
      </header>

      {/* 1. HERO */}
      <section id="top" className="relative z-10 flex min-h-screen items-center justify-center px-6 pt-32">
        {/* GRV-01 canvas behind text */}
        <div
          className="pointer-events-none absolute inset-0 -z-0"
          style={{ transform: `translateY(${scrollY * 0.15}px)` }}
        >
          <GRV01 />
        </div>

        {/* Contrast overlay — preserves animation visibility */}
        <div className="pointer-events-none absolute inset-0 bg-black/15 md:bg-black/20" />

        <div
          className="relative z-10 mx-auto max-w-6xl text-center"
          style={{ transform: `translate3d(${mx * -8}px, ${my * -8}px, 0)` }}
        >
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground backdrop-blur-md">
              <span className="h-1 w-1 animate-pulse rounded-full bg-primary" />
              {t("hero.eyebrow")}
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 font-display text-[42px] font-semibold leading-[1.02] tracking-tight md:text-7xl lg:text-[88px]">
              {t("hero.title.a")}<br className="hidden md:block" />{" "}
              {t("hero.title.b")}<br className="hidden md:block" />{" "}
              <span className="text-gradient">{t("hero.title.c")}</span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mx-auto mt-6 max-w-3xl text-base text-white/90 md:text-lg">
              {t("hero.sub.a")}<br className="hidden md:block" />{" "}
              {t("hero.sub.b")}
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a href="#contact">
                <MagneticButton className="group relative overflow-hidden rounded-full bg-grad-aurora px-7 py-3.5 font-medium text-primary-foreground shadow-glow">
                  <span className="relative z-10">{t("hero.cta.primary")}</span>
                </MagneticButton>
              </a>
              <a href="#process">
                <MagneticButton className="rounded-full border border-border bg-card/40 px-7 py-3.5 text-sm backdrop-blur-md transition-colors hover:border-primary/40">
                  {t("hero.cta.secondary")} ↗
                </MagneticButton>
              </a>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          ↓ {t("hero.scroll")}
        </div>
      </section>

      {/* 2. TRUST */}
      <section id="trust" className="relative z-10 mx-auto max-w-7xl px-6 py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{t("trust.eyebrow")}</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-5xl">
              {t("trust.title")}
            </h2>
          </Reveal>
          <Reveal className="md:col-span-7" delay={120}>
            <p className="text-lg leading-relaxed text-muted-foreground">{t("trust.sub")}</p>
            <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
              {[
                ["Marketplace", "Infrastructure"],
                ["Product", "Systems"],
                ["Scalable", "Architecture"],
                ["Payments", "Logistics"],
                ["Identity", "Trust"],
                ["Growth", "Retention"],
                ["Experience", "Design"],
                ["Observability", "Data"],
              ].map(([a, b]) => (
                <div key={a + b} className="bg-card/60 p-5 transition-colors hover:bg-card">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{a}</div>
                  <div className="mt-1 font-display text-sm font-semibold">{b}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Ticker */}
        <div className="mt-20 overflow-hidden border-y border-border py-6">
          <div className="animate-ticker flex w-max gap-12 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            {Array.from({ length: 2 }).flatMap((_, k) =>
              ["Marketplace", "Fintech", "Logistics", "Multi-service", "Insurance", "Payments", "Admin", "Portals", "Identity", "Analytics"].map((w) => (
                <span key={`${k}-${w}`} className="flex items-center gap-12">
                  {w}
                  <span className="h-1 w-1 rounded-full bg-primary/70" />
                </span>
              )),
            )}
          </div>
        </div>
      </section>

      {/* 3. CAPABILITIES */}
      <section id="capabilities" className="relative z-10 mx-auto max-w-7xl px-6 py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{t("capabilities.eyebrow")}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-tight md:text-5xl">
            {t("capabilities.title")}
          </h2>
          <p className="mt-5 max-w-2xl text-muted-foreground">{t("capabilities.sub")}</p>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c, i) => {
            const [title, desc] = c[lang];
            const idx = String(i + 1).padStart(2, "0");
            return (
              <Reveal key={c.key} delay={i * 80}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card/40 p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:bg-card/70 hover:shadow-glow">
                  <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-grad-glow opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative flex items-start justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{idx}</span>
                    <span className="h-2 w-2 rounded-full bg-primary/60 transition-all group-hover:bg-primary group-hover:shadow-glow" />
                  </div>
                  <h3 className="relative mt-8 font-display text-lg font-semibold leading-tight">{title}</h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                  <div className="relative mt-6 h-px w-full overflow-hidden bg-border">
                    <div className="h-full w-0 bg-grad-aurora transition-all duration-700 group-hover:w-full" />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 4. SYSTEM ARCHITECTURE */}
      <section id="systems" className="relative z-10 mx-auto max-w-7xl px-6 py-32">
        <div className="grid items-end gap-10 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{t("arch.eyebrow")}</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-5xl">{t("arch.title")}</h2>
            <p className="mt-5 text-muted-foreground">{t("arch.sub")}</p>
          </Reveal>
          <Reveal className="md:col-span-7" delay={120}>
            <SystemMap />
          </Reveal>
        </div>
      </section>

      {/* 5. PRODUCT THINKING */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{t("product.eyebrow")}</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-5xl">{t("product.title")}</h2>
            <p className="mt-6 max-w-2xl text-muted-foreground">{t("product.p1")}</p>
          </Reveal>
          <div className="md:col-span-5 space-y-3">
            {[0, 1, 2, 3].map((i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card/40 px-5 py-4 backdrop-blur-md transition-all hover:border-primary/40 hover:bg-card/70">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                      0{i + 1}
                    </span>
                    <span className="font-display text-sm font-semibold">{t(`product.bullets.${i}`)}</span>
                  </div>
                  <span className="text-muted-foreground transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SNAPSHOTS */}
      <section id="work" className="relative z-10 mx-auto max-w-7xl px-6 py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{t("snapshots.eyebrow")}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-tight md:text-5xl">
            {t("snapshots.title")}
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {[
            {
              name: "Marketplaces",
              tag: "Marketplace · Payments · Loyalty · Logistics · Gamification",
              metrics: [
                ["$248M", t("snapshots.metric.gmv")],
                ["99.99%", t("snapshots.metric.uptime")],
                ["42ms", t("snapshots.metric.latency")],
              ] as [string, string][],
            },
            {
              name: "Helix Logistics",
              subtitle: "Operational Systems",
              description: "Designed for scale, continuity and complex internal operations.",
              tag: "Logistics · Operations",
              metrics: [
                ["Millions", "Of synchronized records"],
                ["Enterprise-grade", "Architecture"],
                ["High performance", "Cross-platform integrations"],
              ] as [string, string][],
            },
          ].map((s, i) => (
            <Reveal key={s.name} delay={i * 120}>
              <article className="group relative overflow-hidden rounded-2xl border border-border bg-card/40 p-7 backdrop-blur-md transition-all hover:border-primary/40 hover:bg-card/60">
                <div className="absolute inset-0 -z-0 bg-grad-glow opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="relative flex items-start justify-between">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{s.tag}</div>
                    <div className="mt-2 font-display text-2xl font-semibold tracking-tight">{s.name}</div>
                    {s.subtitle && (
                      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-primary">{s.subtitle}</div>
                    )}
                  </div>
                  <span className="rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                    live
                  </span>
                </div>
                {s.description && (
                  <p className="relative mt-4 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                )}
                {/* faux control panel */}
                <div className="relative mt-7 grid gap-3 rounded-xl border border-border bg-background/40 p-4">
                  <div className="grid grid-cols-3 gap-3">
                    {s.metrics.map(([v, l]) => (
                      <div key={l} className="rounded-lg border border-border bg-card/60 p-3">
                        <div className="font-display text-xl font-semibold text-glow">{v}</div>
                        <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">{l}</div>
                      </div>
                    ))}
                  </div>
                  <div className="relative h-16 overflow-hidden rounded-lg border border-border bg-card/60">
                    <svg viewBox="0 0 300 60" className="absolute inset-0 h-full w-full">
                      <defs>
                        <linearGradient id={`g${i}`} x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="oklch(0.82 0.16 220)" stopOpacity="0.5" />
                          <stop offset="100%" stopColor="oklch(0.82 0.16 220)" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d={`M0,40 ${Array.from({ length: 30 }).map((_, k) => {
                          const x = (k + 1) * 10;
                          const y = 30 + Math.sin(k * 0.7 + i) * 12 + Math.sin(k * 0.3) * 6;
                          return `L${x},${y}`;
                        }).join(" ")} L300,60 L0,60 Z`}
                        fill={`url(#g${i})`}
                      />
                      <path
                        d={`M0,40 ${Array.from({ length: 30 }).map((_, k) => {
                          const x = (k + 1) * 10;
                          const y = 30 + Math.sin(k * 0.7 + i) * 12 + Math.sin(k * 0.3) * 6;
                          return `L${x},${y}`;
                        }).join(" ")}`}
                        fill="none" stroke="oklch(0.82 0.16 220)" strokeWidth="1.2"
                      />
                    </svg>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7. PROCESS */}
      <section id="process" className="relative z-10 py-32">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{t("process.eyebrow")}</p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-tight md:text-5xl">
              {t("process.title")}
            </h2>
          </Reveal>
          <ProcessCarousel />
        </div>
      </section>


      {/* 8. FINAL STATEMENT + CONTACT FORM */}
      <section id="contact" className="relative z-10 overflow-hidden px-6 py-32 md:py-40">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 bg-grad-glow opacity-50 animate-pulse-glow" />
          <div className="absolute inset-0 grid-bg" />
        </div>
        <div className="relative mx-auto grid max-w-6xl gap-14 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{t("contact.eyebrow")}</p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
                {t("final.title")}
              </h2>
              <p className="mt-5 max-w-md text-muted-foreground">{t("contact.sub")}</p>
              <div className="mt-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary shadow-glow" />
                hello.gravynt@gmail.com
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={160}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="relative z-10 border-t border-border">
        <div className="absolute inset-0 grid-bg-fine opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <a href="#top" aria-label="Gravynt" className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-primary shadow-glow" />
                <img src={gravyntLogo} alt="Gravynt" className="h-6 w-auto object-contain select-none" draggable={false} />
              </a>
              <p className="mt-3 max-w-sm text-sm text-muted-foreground">{t("footer.tag")}</p>
            </div>
            <nav className="flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              <a href="#systems" className="hover:text-foreground">{t("nav.systems")}</a>
              <a href="#capabilities" className="hover:text-foreground">{t("nav.capabilities")}</a>
              <a href="#process" className="hover:text-foreground">{t("nav.process")}</a>
              <a href="#work" className="hover:text-foreground">{t("nav.work")}</a>
              <a href="#contact" className="hover:text-foreground">{t("nav.contact")}</a>
            </nav>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground md:flex-row md:items-center">
            <span>{t("footer.rights")}</span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              GRV-01 · online
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
