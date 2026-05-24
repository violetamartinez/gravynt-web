import { LANGS, useI18n } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { lang, setLang } = useI18n();
  return (
    <div className="relative inline-flex items-center gap-0.5 rounded-full border border-border bg-card/40 p-1 backdrop-blur-md">
      {LANGS.map((l) => {
        const active = l.code === lang;
        return (
          <button
            key={l.code}
            onClick={() => setLang(l.code)}
            aria-pressed={active}
            className={`relative z-10 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
              active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {active && (
              <span className="absolute inset-0 -z-10 rounded-full bg-grad-aurora shadow-glow animate-lang" />
            )}
            {l.label}
          </button>
        );
      })}
    </div>
  );
}
