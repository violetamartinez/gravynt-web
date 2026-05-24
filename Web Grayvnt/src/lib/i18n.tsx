import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "es" | "en" | "pt";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "es", label: "ES" },
  { code: "en", label: "EN" },
  { code: "pt", label: "PT" },
];

type Dict = Record<string, string>;

const dict: Record<Lang, Dict> = {
  es: {
    "nav.systems": "Colaboración",
    "nav.capabilities": "Cómo trabajamos",
    "nav.process": "Proceso",
    "nav.work": "Casos",
    "nav.contact": "Contacto",
    "nav.cta": "Iniciar conversación",

    "hero.eyebrow": "Equipo externo · Producto & tecnología",
    "hero.title.a": "Nos integramos a tu equipo",
    "hero.title.b": "para evolucionar",
    "hero.title.c": "tu ecosistema digital.",
    "hero.sub.a": "Somos un equipo senior de producto y tecnología que se incorpora a tu compañía",
    "hero.sub.b": "en modelo white-label para escalar, optimizar y evolucionar lo que ya construiste.",
    "hero.cta.primary": "Iniciar una conversación",
    "hero.cta.secondary": "Descubrir cómo trabajamos",
    "hero.scroll": "Desplázate para descubrir",

    "trust.eyebrow": "// Posicionamiento",
    "trust.title": "Un equipo embebido, no un proveedor de software.",
    "trust.sub": "Trabajamos como una extensión estratégica de tu equipo interno. Sin vender plataformas ni ecosistemas propios: aportamos pensamiento senior, ejecución premium y enfoque colaborativo para hacer evolucionar lo que tu compañía ya tiene.",

    "capabilities.eyebrow": "// Cómo trabajamos",
    "capabilities.title": "Soporte de producto embebido en tu operación.",
    "capabilities.sub": "Nos sumamos a tu organización como un equipo externo senior, alineado con tus prioridades, tu marca y tu hoja de ruta. Cada colaboración se adapta al ritmo y la madurez de tu producto.",

    "arch.eyebrow": "// Visión integral",
    "arch.title": "Entendemos tu ecosistema actual y diseñamos su próxima etapa.",
    "arch.sub": "Mapeamos cómo conviven hoy tus plataformas, equipos y operaciones internas, y trabajamos junto a los tuyos para hacerlos evolucionar de forma coherente.",

    "product.eyebrow": "// Modelo de colaboración",
    "product.title": "Estrategia, producto, diseño e ingeniería en un solo equipo aliado.",
    "product.p1": "Nos sumamos a tus iniciativas para acompañar decisiones de producto, optimización operativa y experiencia. Tu equipo conserva el liderazgo; nosotros aportamos profundidad senior y ejecución.",
    "product.bullets.0": "Equipo embebido en tu día a día",
    "product.bullets.1": "Modelo white-label, foco en tu marca",
    "product.bullets.2": "Decisiones de producto compartidas",
    "product.bullets.3": "Evolución continua de tu ecosistema",

    "snapshots.eyebrow": "// Colaboraciones",
    "snapshots.title": "Acompañamos a equipos internos a llevar su producto al siguiente nivel.",
    "snapshots.metric.gmv": "Impacto en negocio",
    "snapshots.metric.uptime": "Continuidad operativa",
    "snapshots.metric.latency": "Mejora de performance",
    "snapshots.metric.users": "Usuarios alcanzados",

    "process.eyebrow": "// Proceso",
    "process.title": "Cómo nos integramos contigo, paso a paso.",
    "process.steps.0.t": "Inmersión",
    "process.steps.0.d": "Entendemos tu negocio, tu equipo, tu producto actual y los objetivos estratégicos.",
    "process.steps.1.t": "Diagnóstico",
    "process.steps.1.d": "Mapeamos oportunidades en tu ecosistema actual y priorizamos junto a tu equipo.",
    "process.steps.2.t": "Diseño compartido",
    "process.steps.2.d": "Co-creamos UX, flujos y decisiones de producto alineadas con tu visión.",
    "process.steps.3.t": "Ejecución embebida",
    "process.steps.3.d": "Nos sumamos a tus ceremonias y trabajamos como un equipo más, en modo white-label.",
    "process.steps.4.t": "Optimización",
    "process.steps.4.d": "Iteramos sobre lo construido para mejorar performance, conversión y retención.",
    "process.steps.5.t": "Evolución",
    "process.steps.5.d": "Acompañamos la madurez del producto y escalamos junto a tu organización.",

    "final.title": "Hagamos evolucionar tu ecosistema, juntos.",
    "final.cta": "Trabajar con Gravynt",

    "contact.eyebrow": "// Contacto",
    "contact.title": "Iniciemos una conversación.",
    "contact.sub": "Cuéntanos sobre tu compañía, tu producto y dónde necesitás potenciar. Te respondemos pronto.",
    "contact.name": "Nombre",
    "contact.email": "Email",
    "contact.company": "Compañía",
    "contact.message": "¿Cómo podemos ayudar?",
    "contact.submit": "Enviar mensaje",
    "contact.sending": "Enviando…",
    "contact.success": "Tu mensaje fue recibido. Te contactaremos pronto.",
    "contact.error": "Algo salió mal. Probá nuevamente o escribinos a hello.gravynt@gmail.com.",
    "contact.err.name": "Ingresá tu nombre.",
    "contact.err.email": "Ingresá un email válido.",
    "contact.err.message": "Contanos brevemente cómo podemos ayudar.",

    "footer.tag": "Equipo externo de producto y tecnología para escalar tu ecosistema.",
    "footer.rights": "© 2026 Gravynt. Todos los derechos reservados.",
  },
  en: {
    "nav.systems": "Collaboration",
    "nav.capabilities": "How we work",
    "nav.process": "Process",
    "nav.work": "Work",
    "nav.contact": "Contact",
    "nav.cta": "Start a conversation",

    "hero.eyebrow": "Embedded · Product & technology partner",
    "hero.title.a": "We embed into your team",
    "hero.title.b": "to evolve",
    "hero.title.c": "your digital ecosystem.",
    "hero.sub.a": "A senior product and technology team that integrates into your company",
    "hero.sub.b": "in a white-label model to scale, optimize and evolve what you’ve already built.",
    "hero.cta.primary": "Start a conversation",
    "hero.cta.secondary": "See how we work",
    "hero.scroll": "Scroll to reveal",

    "trust.eyebrow": "// Positioning",
    "trust.title": "An embedded partner, not a software vendor.",
    "trust.sub": "We work as a strategic extension of your internal team. No proprietary platform, no ecosystem to sell — just senior thinking, premium execution and a collaborative approach to evolve what your company already runs.",

    "capabilities.eyebrow": "// How we work",
    "capabilities.title": "Embedded product support inside your operation.",
    "capabilities.sub": "We join your organization as a senior external team, aligned with your priorities, your brand and your roadmap. Every engagement adapts to the pace and maturity of your product.",

    "arch.eyebrow": "// Whole-ecosystem view",
    "arch.title": "We understand your current ecosystem and design its next chapter.",
    "arch.sub": "We map how your existing platforms, teams and internal operations live together today, and work alongside your people to evolve them coherently.",

    "product.eyebrow": "// Collaboration model",
    "product.title": "Strategy, product, design and engineering as one allied team.",
    "product.p1": "We plug into your initiatives to support product decisions, operational optimization and experience. Your team keeps ownership; we bring senior depth and execution.",
    "product.bullets.0": "Embedded in your day-to-day",
    "product.bullets.1": "White-label, focused on your brand",
    "product.bullets.2": "Shared product decisions",
    "product.bullets.3": "Continuous ecosystem evolution",

    "snapshots.eyebrow": "// Collaborations",
    "snapshots.title": "Helping internal teams take their product to the next level.",
    "snapshots.metric.gmv": "Business impact",
    "snapshots.metric.uptime": "Operational continuity",
    "snapshots.metric.latency": "Performance gain",
    "snapshots.metric.users": "Users reached",

    "process.eyebrow": "// Process",
    "process.title": "How we integrate with you, step by step.",
    "process.steps.0.t": "Immersion",
    "process.steps.0.d": "We understand your business, your team, your current product and your strategic goals.",
    "process.steps.1.t": "Diagnosis",
    "process.steps.1.d": "We map opportunities in your existing ecosystem and prioritize them with your team.",
    "process.steps.2.t": "Shared design",
    "process.steps.2.d": "We co-create UX, flows and product decisions aligned with your vision.",
    "process.steps.3.t": "Embedded execution",
    "process.steps.3.d": "We join your ceremonies and work as one more team, in a white-label mode.",
    "process.steps.4.t": "Optimization",
    "process.steps.4.d": "We iterate on what’s built to improve performance, conversion and retention.",
    "process.steps.5.t": "Evolution",
    "process.steps.5.d": "We support product maturity and scale alongside your organization.",

    "final.title": "Let’s evolve your ecosystem, together.",
    "final.cta": "Work with Gravynt",

    "contact.eyebrow": "// Contact",
    "contact.title": "Let’s start a conversation.",
    "contact.sub": "Tell us about your company, your product and where you need to grow. We’ll reach out soon.",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.company": "Company",
    "contact.message": "How can we help?",
    "contact.submit": "Send message",
    "contact.sending": "Sending…",
    "contact.success": "Your message has been received. We’ll reach out soon.",
    "contact.error": "Something went wrong. Please try again or email hello.gravynt@gmail.com.",
    "contact.err.name": "Please enter your name.",
    "contact.err.email": "Please enter a valid email.",
    "contact.err.message": "Tell us briefly how we can help.",

    "footer.tag": "External product and technology team helping you scale your ecosystem.",
    "footer.rights": "© 2026 Gravynt. All rights reserved.",
  },
  pt: {
    "nav.systems": "Colaboração",
    "nav.capabilities": "Como trabalhamos",
    "nav.process": "Processo",
    "nav.work": "Cases",
    "nav.contact": "Contato",
    "nav.cta": "Iniciar conversa",

    "hero.eyebrow": "Time externo · Produto & tecnologia",
    "hero.title.a": "Integramos seu time",
    "hero.title.b": "para evoluir",
    "hero.title.c": "seu ecossistema digital.",
    "hero.sub.a": "Um time sênior de produto e tecnologia que se integra à sua empresa",
    "hero.sub.b": "em modelo white-label para escalar, otimizar e evoluir o que você já construiu.",
    "hero.cta.primary": "Iniciar uma conversa",
    "hero.cta.secondary": "Ver como trabalhamos",
    "hero.scroll": "Role para descobrir",

    "trust.eyebrow": "// Posicionamento",
    "trust.title": "Um parceiro embarcado, não um fornecedor de software.",
    "trust.sub": "Atuamos como uma extensão estratégica do seu time interno. Sem plataforma proprietária nem ecossistema para vender: trazemos pensamento sênior, execução premium e abordagem colaborativa para evoluir o que sua empresa já opera.",

    "capabilities.eyebrow": "// Como trabalhamos",
    "capabilities.title": "Suporte de produto embarcado na sua operação.",
    "capabilities.sub": "Entramos na sua organização como um time externo sênior, alinhado às suas prioridades, sua marca e seu roadmap. Cada colaboração se adapta ao ritmo e à maturidade do seu produto.",

    "arch.eyebrow": "// Visão de ecossistema",
    "arch.title": "Entendemos seu ecossistema atual e desenhamos seu próximo capítulo.",
    "arch.sub": "Mapeamos como suas plataformas, times e operações internas convivem hoje, e trabalhamos ao lado do seu pessoal para evoluí-los de forma coerente.",

    "product.eyebrow": "// Modelo de colaboração",
    "product.title": "Estratégia, produto, design e engenharia como um único time aliado.",
    "product.p1": "Entramos nas suas iniciativas para apoiar decisões de produto, otimização operacional e experiência. Seu time mantém a liderança; trazemos profundidade sênior e execução.",
    "product.bullets.0": "Embarcados no seu dia a dia",
    "product.bullets.1": "White-label, foco na sua marca",
    "product.bullets.2": "Decisões de produto compartilhadas",
    "product.bullets.3": "Evolução contínua do ecossistema",

    "snapshots.eyebrow": "// Colaborações",
    "snapshots.title": "Ajudamos times internos a levar seu produto ao próximo nível.",
    "snapshots.metric.gmv": "Impacto no negócio",
    "snapshots.metric.uptime": "Continuidade operacional",
    "snapshots.metric.latency": "Ganho de performance",
    "snapshots.metric.users": "Usuários alcançados",

    "process.eyebrow": "// Processo",
    "process.title": "Como nos integramos a você, passo a passo.",
    "process.steps.0.t": "Imersão",
    "process.steps.0.d": "Entendemos seu negócio, seu time, seu produto atual e seus objetivos estratégicos.",
    "process.steps.1.t": "Diagnóstico",
    "process.steps.1.d": "Mapeamos oportunidades no seu ecossistema atual e priorizamos com seu time.",
    "process.steps.2.t": "Design compartilhado",
    "process.steps.2.d": "Co-criamos UX, fluxos e decisões de produto alinhados à sua visão.",
    "process.steps.3.t": "Execução embarcada",
    "process.steps.3.d": "Entramos nas suas cerimônias e atuamos como mais um time, em modo white-label.",
    "process.steps.4.t": "Otimização",
    "process.steps.4.d": "Iteramos sobre o construído para melhorar performance, conversão e retenção.",
    "process.steps.5.t": "Evolução",
    "process.steps.5.d": "Apoiamos a maturidade do produto e escalamos junto à sua organização.",

    "final.title": "Vamos evoluir seu ecossistema, juntos.",
    "final.cta": "Trabalhar com a Gravynt",

    "contact.eyebrow": "// Contato",
    "contact.title": "Vamos começar uma conversa.",
    "contact.sub": "Conte sobre sua empresa, seu produto e onde precisa crescer. Retornamos em breve.",
    "contact.name": "Nome",
    "contact.email": "Email",
    "contact.company": "Empresa",
    "contact.message": "Como podemos ajudar?",
    "contact.submit": "Enviar mensagem",
    "contact.sending": "Enviando…",
    "contact.success": "Sua mensagem foi recebida. Entraremos em contato em breve.",
    "contact.error": "Algo deu errado. Tente novamente ou escreva para hello.gravynt@gmail.com.",
    "contact.err.name": "Informe seu nome.",
    "contact.err.email": "Informe um email válido.",
    "contact.err.message": "Conte brevemente como podemos ajudar.",

    "footer.tag": "Time externo de produto e tecnologia para escalar seu ecossistema.",
    "footer.rights": "© 2026 Gravynt. Todos os direitos reservados.",
  },
};

// capability cards — reframed as collaboration areas, not proprietary products
export const capabilities: { key: string; en: [string, string]; es: [string, string]; pt: [string, string] }[] = [
  { key: "marketplaces", en: ["Marketplace evolution", "We help marketplace teams refine catalog, search, ranking and trust mechanics inside their existing platform."], es: ["Evolución de marketplaces", "Acompañamos a equipos de marketplace para refinar catálogo, búsqueda, ranking y confianza dentro de su plataforma."], pt: ["Evolução de marketplaces", "Apoiamos times de marketplace a refinar catálogo, busca, ranking e confiança dentro da plataforma existente."] },
  { key: "fintech", en: ["Fintech experience", "Embedded support on onboarding, KYC, wallets and transactional flows inside your fintech product."], es: ["Experiencia fintech", "Soporte embebido en onboarding, KYC, wallets y flujos transaccionales dentro de tu producto fintech."], pt: ["Experiência fintech", "Suporte embarcado em onboarding, KYC, carteiras e fluxos transacionais no seu produto fintech."] },
  { key: "logistics", en: ["Logistics & operations", "We strengthen last-mile flows, routing and internal operations consoles your team already owns."], es: ["Logística y operación", "Reforzamos last-mile, ruteo y consolas operativas internas que tu equipo ya opera."], pt: ["Logística & operação", "Fortalecemos last-mile, roteamento e consoles operacionais internos que seu time já opera."] },
  { key: "multi", en: ["Multi-service platforms", "Aligned product work across accounts, subscriptions and orchestration between your services."], es: ["Plataformas multiservicio", "Trabajo de producto alineado entre cuentas, suscripciones y orquestación de tus servicios."], pt: ["Plataformas multisserviço", "Trabalho de produto alinhado entre contas, assinaturas e orquestração dos seus serviços."] },
  { key: "insurance", en: ["Insurance platforms", "Embedded product partnership across quoting, claims and policy lifecycle in your existing stack."], es: ["Plataformas de seguros", "Partnership embebido en cotización, siniestros y ciclo de pólizas en tu stack actual."], pt: ["Plataformas de seguros", "Parceria embarcada em cotação, sinistros e ciclo de apólices no seu stack atual."] },
  { key: "payments", en: ["Payments collaboration", "We work alongside your team on gateways, ledgers and reconciliation as part of your internal roadmap."], es: ["Colaboración en pagos", "Trabajamos junto a tu equipo en gateways, ledgers y reconciliación como parte de tu roadmap interno."], pt: ["Colaboração em pagamentos", "Trabalhamos com seu time em gateways, ledgers e conciliação como parte do roadmap interno."] },
  { key: "admin", en: ["Internal tooling", "We evolve internal tools so your operation becomes a measurable competitive edge."], es: ["Tooling interno", "Evolucionamos herramientas internas para que tu operación sea una ventaja medible."], pt: ["Tooling interno", "Evoluímos ferramentas internas para que sua operação seja uma vantagem mensurável."] },
  { key: "portals", en: ["Customer experience", "Refined self-service surfaces that reduce support load and increase retention for your users."], es: ["Experiencia de cliente", "Self-service refinado que reduce soporte y aumenta retención de tus usuarios."], pt: ["Experiência do cliente", "Self-service refinado que reduz suporte e aumenta retenção dos seus usuários."] },
];

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
};

const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    const stored = (typeof window !== "undefined" && (localStorage.getItem("grv-lang") as Lang)) || null;
    if (stored && ["es", "en", "pt"].includes(stored)) setLangState(stored);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("grv-lang", l); } catch {}
    if (typeof document !== "undefined") document.documentElement.lang = l;
  }, []);

  const t = useCallback((key: string) => dict[lang][key] ?? dict.en[key] ?? key, [lang]);

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
