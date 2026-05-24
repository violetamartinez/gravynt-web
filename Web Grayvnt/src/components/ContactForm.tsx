import { useState, type FormEvent } from "react";
import { z } from "zod";
import { useI18n } from "@/lib/i18n";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const { t } = useI18n();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const schema = z.object({
    name: z.string().trim().min(1, t("contact.err.name")).max(120),
    email: z.string().trim().email(t("contact.err.email")).max(255),
    company: z.string().trim().max(160).optional().or(z.literal("")),
    message: z.string().trim().min(5, t("contact.err.message")).max(4000),
  });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      company: String(fd.get("company") ?? ""),
      message: String(fd.get("message") ?? ""),
    };

    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as string;
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("loading");

    try {
      const res = await fetch("https://formsubmit.co/ajax/hello.gravynt@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: parsed.data.name,
          email: parsed.data.email,
          company: parsed.data.company || "—",
          message: parsed.data.message,
          _subject: `Gravynt · New inquiry from ${parsed.data.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      if (!res.ok) throw new Error("send failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card/40 p-10 text-center backdrop-blur-md">
        <div className="pointer-events-none absolute inset-0 bg-grad-glow opacity-60" />
        <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-primary/40 bg-primary/10 shadow-glow">
          <svg viewBox="0 0 52 52" className="h-8 w-8 text-primary">
            <circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="2" strokeOpacity="0.4" className="origin-center" style={{ animation: "draw-circle 700ms cubic-bezier(0.2,0.7,0.2,1) forwards" }} pathLength={1} strokeDasharray={1} strokeDashoffset={1} />
            <path d="M14 27 l8 8 l16 -18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1} style={{ animation: "draw-check 600ms 500ms cubic-bezier(0.2,0.7,0.2,1) forwards" }} />
          </svg>
        </div>
        <p className="relative mt-6 font-display text-lg font-semibold tracking-tight md:text-xl">
          {t("contact.success")}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-4 rounded-2xl border border-border bg-card/40 p-6 backdrop-blur-md md:p-8">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label={t("contact.name")} name="name" error={errors.name} required />
        <Field label={t("contact.email")} name="email" type="email" error={errors.email} required />
      </div>
      <Field label={t("contact.company")} name="company" error={errors.company} />
      <Field label={t("contact.message")} name="message" error={errors.message} required textarea />

      {status === "error" && (
        <p className="font-mono text-xs text-destructive">{t("contact.error")}</p>
      )}

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          hello.gravynt@gmail.com
        </p>
        <button
          type="submit"
          disabled={status === "loading"}
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-grad-aurora px-7 py-3.5 font-medium text-primary-foreground shadow-glow transition-opacity disabled:opacity-70"
        >
          <span className="relative z-10">
            {status === "loading" ? t("contact.sending") : t("contact.submit")}
          </span>
          {status === "loading" ? (
            <span className="relative z-10 h-3 w-3 animate-spin rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground" />
          ) : (
            <span className="relative z-10 transition-transform group-hover:translate-x-0.5">→</span>
          )}
        </button>
      </div>
    </form>
  );
}

function Field({
  label, name, type = "text", error, required, textarea,
}: {
  label: string; name: string; type?: string; error?: string; required?: boolean; textarea?: boolean;
}) {
  const base =
    "w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-primary/60 focus:ring-2 focus:ring-primary/20";
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        <span>{label}{required && <span className="ml-1 text-primary">*</span>}</span>
        {error && <span className="normal-case text-destructive">{error}</span>}
      </span>
      {textarea ? (
        <textarea name={name} rows={5} className={base} />
      ) : (
        <input name={name} type={type} className={base} autoComplete="off" />
      )}
    </label>
  );
}
