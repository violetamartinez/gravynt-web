import { useI18n } from "@/lib/i18n";

type Node = { id: string; x: number; y: number; label: { en: string; es: string; pt: string } };
type Edge = [string, string];

const nodes: Node[] = [
  { id: "auth", x: 12, y: 22, label: { en: "Auth", es: "Auth", pt: "Auth" } },
  { id: "catalog", x: 32, y: 14, label: { en: "Catalog", es: "Catálogo", pt: "Catálogo" } },
  { id: "orders", x: 52, y: 22, label: { en: "Orders", es: "Órdenes", pt: "Pedidos" } },
  { id: "payments", x: 74, y: 16, label: { en: "Payments", es: "Pagos", pt: "Pagamentos" } },
  { id: "logistics", x: 88, y: 36, label: { en: "Logistics", es: "Logística", pt: "Logística" } },
  { id: "core", x: 50, y: 50, label: { en: "GRV Core", es: "GRV Core", pt: "GRV Core" } },
  { id: "analytics", x: 14, y: 58, label: { en: "Analytics", es: "Analítica", pt: "Analytics" } },
  { id: "notif", x: 30, y: 80, label: { en: "Notifications", es: "Notificaciones", pt: "Notificações" } },
  { id: "admin", x: 56, y: 84, label: { en: "Admin", es: "Admin", pt: "Admin" } },
  { id: "support", x: 84, y: 70, label: { en: "Support", es: "Soporte", pt: "Suporte" } },
];

const edges: Edge[] = [
  ["auth", "core"], ["catalog", "core"], ["orders", "core"],
  ["payments", "core"], ["logistics", "core"], ["analytics", "core"],
  ["notif", "core"], ["admin", "core"], ["support", "core"],
  ["catalog", "orders"], ["orders", "payments"], ["payments", "logistics"],
  ["admin", "support"], ["analytics", "admin"],
];

export function SystemMap() {
  const { lang } = useI18n();
  const byId = (id: string) => nodes.find((n) => n.id === id)!;

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-card/30 backdrop-blur-md">
      <div className="absolute inset-0 grid-bg-fine opacity-40" />
      <div className="absolute inset-0 bg-grad-glow opacity-30" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="edgeGrad" x1="0" x2="1">
            <stop offset="0%" stopColor="oklch(0.82 0.16 220)" stopOpacity="0.1" />
            <stop offset="50%" stopColor="oklch(0.82 0.16 220)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="oklch(0.70 0.20 290)" stopOpacity="0.1" />
          </linearGradient>
          <radialGradient id="nodeGrad">
            <stop offset="0%" stopColor="oklch(0.82 0.16 220)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="oklch(0.82 0.16 220)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {edges.map(([a, b], i) => {
          const A = byId(a), B = byId(b);
          return (
            <line
              key={i}
              x1={A.x} y1={A.y} x2={B.x} y2={B.y}
              stroke="url(#edgeGrad)"
              strokeWidth="0.18"
              strokeDasharray="2 1"
              className="animate-dash"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          );
        })}

        {nodes.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r={3.2} fill="url(#nodeGrad)" />
            <circle cx={n.x} cy={n.y} r={0.9} fill="oklch(0.95 0.02 220)" />
            <circle
              cx={n.x} cy={n.y} r={1.6}
              fill="none" stroke="oklch(0.82 0.16 220 / 0.5)" strokeWidth="0.12"
              className="animate-pulse-glow"
            />
          </g>
        ))}
      </svg>

      {nodes.map((n) => (
        <span
          key={n.id}
          className="pointer-events-none absolute -translate-x-1/2 translate-y-3 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground md:text-[10px]"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          {n.label[lang]}
        </span>
      ))}

      <div className="absolute left-4 top-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-glow" /> GRV-01 · orchestrating
      </div>
    </div>
  );
}
