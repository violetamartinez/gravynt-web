/* Gravynt — vanilla JS */
(() => {
  // ===== i18n =====
  const DICT = {
    es: {
      "nav.systems":"Colaboración","nav.capabilities":"Cómo trabajamos","nav.process":"Proceso","nav.work":"Casos","nav.contact":"Contacto","nav.cta":"Iniciar conversación",
      "hero.eyebrow":"Equipo externo · Producto & tecnología",
      "hero.title.a":"Nos integramos a tu equipo","hero.title.b":"para evolucionar","hero.title.c":"tu ecosistema digital.",
      "hero.sub.a":"Somos un equipo senior de producto y tecnología que se incorpora a tu compañía","hero.sub.b":"en modelo white-label para escalar, optimizar y evolucionar lo que ya construiste.",
      "hero.cta.primary":"Iniciar una conversación","hero.cta.secondary":"Descubrir cómo trabajamos","hero.scroll":"Desplázate para descubrir",
      "trust.eyebrow":"// Posicionamiento","trust.title":"Un equipo embebido, no un proveedor de software.",
      "trust.sub":"Trabajamos como una extensión estratégica de tu equipo interno. Sin vender plataformas ni ecosistemas propios: aportamos pensamiento senior, ejecución premium y enfoque colaborativo para hacer evolucionar lo que tu compañía ya tiene.",
      "capabilities.eyebrow":"// Cómo trabajamos","capabilities.title":"Soporte de producto embebido en tu operación.",
      "capabilities.sub":"Nos sumamos a tu organización como un equipo externo senior, alineado con tus prioridades, tu marca y tu hoja de ruta. Cada colaboración se adapta al ritmo y la madurez de tu producto.",
      "arch.eyebrow":"// Visión integral","arch.title":"Entendemos tu ecosistema actual y diseñamos su próxima etapa.",
      "arch.sub":"Mapeamos cómo conviven hoy tus plataformas, equipos y operaciones internas, y trabajamos junto a los tuyos para hacerlos evolucionar de forma coherente.",
      "product.eyebrow":"// Modelo de colaboración","product.title":"Estrategia, producto, diseño e ingeniería en un solo equipo aliado.",
      "product.p1":"Nos sumamos a tus iniciativas para acompañar decisiones de producto, optimización operativa y experiencia. Tu equipo conserva el liderazgo; nosotros aportamos profundidad senior y ejecución.",
      "product.bullets.0":"Equipo embebido en tu día a día","product.bullets.1":"Modelo white-label, foco en tu marca","product.bullets.2":"Decisiones de producto compartidas","product.bullets.3":"Evolución continua de tu ecosistema",
      "snapshots.eyebrow":"// Colaboraciones","snapshots.title":"Acompañamos a equipos internos a llevar su producto al siguiente nivel.",
      "snapshots.metric.gmv":"Impacto en negocio","snapshots.metric.uptime":"Continuidad operativa","snapshots.metric.latency":"Mejora de performance",
      "process.eyebrow":"// Proceso","process.title":"Cómo nos integramos contigo, paso a paso.",
      "process.steps.0.t":"Inmersión","process.steps.0.d":"Entendemos tu negocio, tu equipo, tu producto actual y los objetivos estratégicos.",
      "process.steps.1.t":"Diagnóstico","process.steps.1.d":"Mapeamos oportunidades en tu ecosistema actual y priorizamos junto a tu equipo.",
      "process.steps.2.t":"Diseño compartido","process.steps.2.d":"Co-creamos UX, flujos y decisiones de producto alineadas con tu visión.",
      "process.steps.3.t":"Ejecución embebida","process.steps.3.d":"Nos sumamos a tus ceremonias y trabajamos como un equipo más, en modo white-label.",
      "process.steps.4.t":"Optimización","process.steps.4.d":"Iteramos sobre lo construido para mejorar performance, conversión y retención.",
      "process.steps.5.t":"Evolución","process.steps.5.d":"Acompañamos la madurez del producto y escalamos junto a tu organización.",
      "final.title":"Hagamos evolucionar tu ecosistema, juntos.",
      "contact.eyebrow":"// Contacto","contact.title":"Iniciemos una conversación.",
      "contact.sub":"Cuéntanos sobre tu compañía, tu producto y dónde necesitás potenciar. Te respondemos pronto.",
      "contact.name":"Nombre","contact.email":"Email","contact.company":"Compañía","contact.message":"¿Cómo podemos ayudar?",
      "contact.submit":"Enviar mensaje","contact.sending":"Enviando…",
      "contact.success":"Tu mensaje fue recibido. Te contactaremos pronto.",
      "contact.error":"Algo salió mal. Probá nuevamente o escribinos a hello.gravynt@gmail.com.",
      "contact.err.name":"Ingresá tu nombre.","contact.err.email":"Ingresá un email válido.","contact.err.message":"Contanos brevemente cómo podemos ayudar.",
      "footer.tag":"Equipo externo de producto y tecnología para escalar tu ecosistema.",
      "footer.rights":"© 2026 Gravynt. Todos los derechos reservados."
    },
    en: {
      "nav.systems":"Collaboration","nav.capabilities":"How we work","nav.process":"Process","nav.work":"Work","nav.contact":"Contact","nav.cta":"Start a conversation",
      "hero.eyebrow":"Embedded · Product & technology partner",
      "hero.title.a":"We embed into your team","hero.title.b":"to evolve","hero.title.c":"your digital ecosystem.",
      "hero.sub.a":"A senior product and technology team that integrates into your company","hero.sub.b":"in a white-label model to scale, optimize and evolve what you’ve already built.",
      "hero.cta.primary":"Start a conversation","hero.cta.secondary":"See how we work","hero.scroll":"Scroll to reveal",
      "trust.eyebrow":"// Positioning","trust.title":"An embedded partner, not a software vendor.",
      "trust.sub":"We work as a strategic extension of your internal team. No proprietary platform, no ecosystem to sell — just senior thinking, premium execution and a collaborative approach to evolve what your company already runs.",
      "capabilities.eyebrow":"// How we work","capabilities.title":"Embedded product support inside your operation.",
      "capabilities.sub":"We join your organization as a senior external team, aligned with your priorities, your brand and your roadmap. Every engagement adapts to the pace and maturity of your product.",
      "arch.eyebrow":"// Whole-ecosystem view","arch.title":"We understand your current ecosystem and design its next chapter.",
      "arch.sub":"We map how your existing platforms, teams and internal operations live together today, and work alongside your people to evolve them coherently.",
      "product.eyebrow":"// Collaboration model","product.title":"Strategy, product, design and engineering as one allied team.",
      "product.p1":"We plug into your initiatives to support product decisions, operational optimization and experience. Your team keeps ownership; we bring senior depth and execution.",
      "product.bullets.0":"Embedded in your day-to-day","product.bullets.1":"White-label, focused on your brand","product.bullets.2":"Shared product decisions","product.bullets.3":"Continuous ecosystem evolution",
      "snapshots.eyebrow":"// Collaborations","snapshots.title":"Helping internal teams take their product to the next level.",
      "snapshots.metric.gmv":"Business impact","snapshots.metric.uptime":"Operational continuity","snapshots.metric.latency":"Performance gain",
      "process.eyebrow":"// Process","process.title":"How we integrate with you, step by step.",
      "process.steps.0.t":"Immersion","process.steps.0.d":"We understand your business, your team, your current product and your strategic goals.",
      "process.steps.1.t":"Diagnosis","process.steps.1.d":"We map opportunities in your existing ecosystem and prioritize them with your team.",
      "process.steps.2.t":"Shared design","process.steps.2.d":"We co-create UX, flows and product decisions aligned with your vision.",
      "process.steps.3.t":"Embedded execution","process.steps.3.d":"We join your ceremonies and work as one more team, in a white-label mode.",
      "process.steps.4.t":"Optimization","process.steps.4.d":"We iterate on what’s built to improve performance, conversion and retention.",
      "process.steps.5.t":"Evolution","process.steps.5.d":"We support product maturity and scale alongside your organization.",
      "final.title":"Let’s evolve your ecosystem, together.",
      "contact.eyebrow":"// Contact","contact.title":"Let’s start a conversation.",
      "contact.sub":"Tell us about your company, your product and where you need to grow. We’ll reach out soon.",
      "contact.name":"Name","contact.email":"Email","contact.company":"Company","contact.message":"How can we help?",
      "contact.submit":"Send message","contact.sending":"Sending…",
      "contact.success":"Your message has been received. We’ll reach out soon.",
      "contact.error":"Something went wrong. Please try again or email hello.gravynt@gmail.com.",
      "contact.err.name":"Please enter your name.","contact.err.email":"Please enter a valid email.","contact.err.message":"Tell us briefly how we can help.",
      "footer.tag":"External product and technology team helping you scale your ecosystem.",
      "footer.rights":"© 2026 Gravynt. All rights reserved."
    },
    pt: {
      "nav.systems":"Colaboração","nav.capabilities":"Como trabalhamos","nav.process":"Processo","nav.work":"Cases","nav.contact":"Contato","nav.cta":"Iniciar conversa",
      "hero.eyebrow":"Time externo · Produto & tecnologia",
      "hero.title.a":"Integramos seu time","hero.title.b":"para evoluir","hero.title.c":"seu ecossistema digital.",
      "hero.sub.a":"Um time sênior de produto e tecnologia que se integra à sua empresa","hero.sub.b":"em modelo white-label para escalar, otimizar e evoluir o que você já construiu.",
      "hero.cta.primary":"Iniciar uma conversa","hero.cta.secondary":"Ver como trabalhamos","hero.scroll":"Role para descobrir",
      "trust.eyebrow":"// Posicionamento","trust.title":"Um parceiro embarcado, não um fornecedor de software.",
      "trust.sub":"Atuamos como uma extensão estratégica do seu time interno. Sem plataforma proprietária nem ecossistema para vender: trazemos pensamento sênior, execução premium e abordagem colaborativa para evoluir o que sua empresa já opera.",
      "capabilities.eyebrow":"// Como trabalhamos","capabilities.title":"Suporte de produto embarcado na sua operação.",
      "capabilities.sub":"Entramos na sua organização como um time externo sênior, alinhado às suas prioridades, sua marca e seu roadmap. Cada colaboração se adapta ao ritmo e à maturidade do seu produto.",
      "arch.eyebrow":"// Visão de ecossistema","arch.title":"Entendemos seu ecossistema atual e desenhamos seu próximo capítulo.",
      "arch.sub":"Mapeamos como suas plataformas, times e operações internas convivem hoje, e trabalhamos ao lado do seu pessoal para evoluí-los de forma coerente.",
      "product.eyebrow":"// Modelo de colaboração","product.title":"Estratégia, produto, design e engenharia como um único time aliado.",
      "product.p1":"Entramos nas suas iniciativas para apoiar decisões de produto, otimização operacional e experiência. Seu time mantém a liderança; trazemos profundidade sênior e execução.",
      "product.bullets.0":"Embarcados no seu dia a dia","product.bullets.1":"White-label, foco na sua marca","product.bullets.2":"Decisões de produto compartilhadas","product.bullets.3":"Evolução contínua do ecossistema",
      "snapshots.eyebrow":"// Colaborações","snapshots.title":"Ajudamos times internos a levar seu produto ao próximo nível.",
      "snapshots.metric.gmv":"Impacto no negócio","snapshots.metric.uptime":"Continuidade operacional","snapshots.metric.latency":"Ganho de performance",
      "process.eyebrow":"// Processo","process.title":"Como nos integramos a você, passo a passo.",
      "process.steps.0.t":"Imersão","process.steps.0.d":"Entendemos seu negócio, seu time, seu produto atual e seus objetivos estratégicos.",
      "process.steps.1.t":"Diagnóstico","process.steps.1.d":"Mapeamos oportunidades no seu ecossistema atual e priorizamos com seu time.",
      "process.steps.2.t":"Design compartilhado","process.steps.2.d":"Co-criamos UX, fluxos e decisões de produto alinhados à sua visão.",
      "process.steps.3.t":"Execução embarcada","process.steps.3.d":"Entramos nas suas cerimônias e atuamos como mais um time, em modo white-label.",
      "process.steps.4.t":"Otimização","process.steps.4.d":"Iteramos sobre o construído para melhorar performance, conversão e retenção.",
      "process.steps.5.t":"Evolução","process.steps.5.d":"Apoiamos a maturidade do produto e escalamos junto à sua organização.",
      "final.title":"Vamos evoluir seu ecossistema, juntos.",
      "contact.eyebrow":"// Contato","contact.title":"Vamos começar uma conversa.",
      "contact.sub":"Conte sobre sua empresa, seu produto e onde precisa crescer. Retornamos em breve.",
      "contact.name":"Nome","contact.email":"Email","contact.company":"Empresa","contact.message":"Como podemos ajudar?",
      "contact.submit":"Enviar mensagem","contact.sending":"Enviando…",
      "contact.success":"Sua mensagem foi recebida. Entraremos em contato em breve.",
      "contact.error":"Algo deu errado. Tente novamente ou escreva para hello.gravynt@gmail.com.",
      "contact.err.name":"Informe seu nome.","contact.err.email":"Informe um email válido.","contact.err.message":"Conte brevemente como podemos ajudar.",
      "footer.tag":"Time externo de produto e tecnologia para escalar seu ecossistema.",
      "footer.rights":"© 2026 Gravynt. Todos os direitos reservados."
    }
  };

  const CAPS = [
    {key:"marketplaces", es:["Evolución de marketplaces","Acompañamos a equipos de marketplace para refinar catálogo, búsqueda, ranking y confianza dentro de su plataforma."], en:["Marketplace evolution","We help marketplace teams refine catalog, search, ranking and trust mechanics inside their existing platform."], pt:["Evolução de marketplaces","Apoiamos times de marketplace a refinar catálogo, busca, ranking e confiança dentro da plataforma existente."]},
    {key:"fintech", es:["Experiencia fintech","Soporte embebido en onboarding, KYC, wallets y flujos transaccionales dentro de tu producto fintech."], en:["Fintech experience","Embedded support on onboarding, KYC, wallets and transactional flows inside your fintech product."], pt:["Experiência fintech","Suporte embarcado em onboarding, KYC, carteiras e fluxos transacionais no seu produto fintech."]},
    {key:"logistics", es:["Logística y operación","Reforzamos last-mile, ruteo y consolas operativas internas que tu equipo ya opera."], en:["Logistics & operations","We strengthen last-mile flows, routing and internal operations consoles your team already owns."], pt:["Logística & operação","Fortalecemos last-mile, roteamento e consoles operacionais internos que seu time já opera."]},
    {key:"multi", es:["Plataformas multiservicio","Trabajo de producto alineado entre cuentas, suscripciones y orquestación de tus servicios."], en:["Multi-service platforms","Aligned product work across accounts, subscriptions and orchestration between your services."], pt:["Plataformas multisserviço","Trabalho de produto alinhado entre contas, assinaturas e orquestração dos seus serviços."]},
    {key:"insurance", es:["Plataformas de seguros","Partnership embebido en cotización, siniestros y ciclo de pólizas en tu stack actual."], en:["Insurance platforms","Embedded product partnership across quoting, claims and policy lifecycle in your existing stack."], pt:["Plataformas de seguros","Parceria embarcada em cotação, sinistros e ciclo de apólices no seu stack atual."]},
    {key:"payments", es:["Colaboración en pagos","Trabajamos junto a tu equipo en gateways, ledgers y reconciliación como parte de tu roadmap interno."], en:["Payments collaboration","We work alongside your team on gateways, ledgers and reconciliation as part of your internal roadmap."], pt:["Colaboração em pagamentos","Trabalhamos com seu time em gateways, ledgers e conciliação como parte do roadmap interno."]},
    {key:"admin", es:["Tooling interno","Evolucionamos herramientas internas para que tu operación sea una ventaja medible."], en:["Internal tooling","We evolve internal tools so your operation becomes a measurable competitive edge."], pt:["Tooling interno","Evoluímos ferramentas internas para que sua operação seja uma vantagem mensurável."]},
    {key:"portals", es:["Experiencia de cliente","Self-service refinado que reduce soporte y aumenta retención de tus usuarios."], en:["Customer experience","Refined self-service surfaces that reduce support load and increase retention for your users."], pt:["Experiência do cliente","Self-service refinado que reduz suporte e aumenta retenção dos seus usuários."]},
  ];

  const TRUST_CELLS = [
    ["Marketplace","Infrastructure"],["Product","Systems"],["Scalable","Architecture"],["Payments","Logistics"],
    ["Identity","Trust"],["Growth","Retention"],["Experience","Design"],["Observability","Data"],
  ];
  const TICKER_WORDS = ["Marketplace","Fintech","Logistics","Multi-service","Insurance","Payments","Admin","Portals","Identity","Analytics"];

  const SM_NODES = [
    {id:"auth",x:12,y:22,en:"Auth",es:"Auth",pt:"Auth"},
    {id:"catalog",x:32,y:14,en:"Catalog",es:"Catálogo",pt:"Catálogo"},
    {id:"orders",x:52,y:22,en:"Orders",es:"Órdenes",pt:"Pedidos"},
    {id:"payments",x:74,y:16,en:"Payments",es:"Pagos",pt:"Pagamentos"},
    {id:"logistics",x:88,y:36,en:"Logistics",es:"Logística",pt:"Logística"},
    {id:"core",x:50,y:50,en:"GRV Core",es:"GRV Core",pt:"GRV Core"},
    {id:"analytics",x:14,y:58,en:"Analytics",es:"Analítica",pt:"Analytics"},
    {id:"notif",x:30,y:80,en:"Notifications",es:"Notificaciones",pt:"Notificações"},
    {id:"admin",x:56,y:84,en:"Admin",es:"Admin",pt:"Admin"},
    {id:"support",x:84,y:70,en:"Support",es:"Soporte",pt:"Suporte"},
  ];
  const SM_EDGES = [
    ["auth","core"],["catalog","core"],["orders","core"],["payments","core"],["logistics","core"],
    ["analytics","core"],["notif","core"],["admin","core"],["support","core"],
    ["catalog","orders"],["orders","payments"],["payments","logistics"],["admin","support"],["analytics","admin"],
  ];

  let lang = (localStorage.getItem("grv-lang")) || "es";
  if (!DICT[lang]) lang = "es";

  function t(k){ return (DICT[lang] && DICT[lang][k]) || k; }

  function applyI18n(){
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-err]").forEach(el => { el.textContent = ""; });
    renderCapabilities();
    renderBullets();
    renderProcess();
    renderSnapshots();
    renderSystemMapLabels();
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  }

  // ===== Renderers =====
  function renderTrust(){
    const g = document.getElementById("trustGrid");
    g.innerHTML = TRUST_CELLS.map(([a,b]) => `<div class="trust-cell"><div class="k">${a}</div><div class="v">${b}</div></div>`).join("");
  }
  function renderTicker(){
    const t = document.getElementById("tickerTrack");
    const seq = TICKER_WORDS.map(w => `<span class="it">${w}<i></i></span>`).join("");
    t.innerHTML = seq + seq;
  }
  function renderCapabilities(){
    const g = document.getElementById("capGrid");
    g.innerHTML = CAPS.map((c,i) => {
      const [title,desc] = c[lang];
      const idx = String(i+1).padStart(2,"0");
      return `<article class="cap">
        <div class="cap-glow"></div>
        <div class="cap-head"><span class="cap-idx">${idx}</span><span class="cap-led"></span></div>
        <h3 class="cap-title">${title}</h3>
        <p class="cap-desc">${desc}</p>
        <div class="cap-bar"><i></i></div>
      </article>`;
    }).join("");
  }
  function renderBullets(){
    const b = document.getElementById("bullets");
    b.innerHTML = [0,1,2,3].map(i => `
      <div class="bullet">
        <div class="l"><span class="n">0${i+1}</span><span class="t">${t("product.bullets."+i)}</span></div>
        <span class="r">→</span>
      </div>`).join("");
  }
  function renderSnapshots(){
    const g = document.getElementById("snapGrid");
    const cards = [
      {
        name:"Marketplaces",
        tag:"Marketplace · Payments · Loyalty · Logistics · Gamification",
        metrics:[["$248M",t("snapshots.metric.gmv")],["99.99%",t("snapshots.metric.uptime")],["42ms",t("snapshots.metric.latency")]]
      },
      {
        name:"Helix Logistics",
        sub:"Operational Systems",
        desc:"Designed for scale, continuity and complex internal operations.",
        tag:"Logistics · Operations",
        metrics:[["Millions","Of synchronized records"],["Enterprise-grade","Architecture"],["High performance","Cross-platform integrations"]]
      }
    ];
    g.innerHTML = cards.map((s,i) => {
      const pts = Array.from({length:30}).map((_,k) => {
        const x=(k+1)*10, y=30+Math.sin(k*0.7+i)*12+Math.sin(k*0.3)*6;
        return `L${x},${y}`;
      }).join(" ");
      return `<article class="snap">
        <div class="snap-glow"></div>
        <div class="snap-head">
          <div>
            <div class="snap-tag">${s.tag}</div>
            <div class="snap-name">${s.name}</div>
            ${s.sub ? `<div class="snap-sub">${s.sub}</div>` : ""}
          </div>
          <span class="snap-live">live</span>
        </div>
        ${s.desc ? `<p class="snap-desc">${s.desc}</p>` : ""}
        <div class="snap-panel">
          <div class="snap-metrics">
            ${s.metrics.map(([v,l]) => `<div class="snap-metric"><div class="v">${v}</div><div class="l">${l}</div></div>`).join("")}
          </div>
          <div class="snap-graph">
            <svg viewBox="0 0 300 60" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%">
              <defs>
                <linearGradient id="sg${i}" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.5" />
                  <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,40 ${pts} L300,60 L0,60 Z" fill="url(#sg${i})" />
              <path d="M0,40 ${pts}" fill="none" stroke="#7dd3fc" stroke-width="1.2" />
            </svg>
          </div>
        </div>
      </article>`;
    }).join("");
  }
  function renderProcess(){
    const wrap = document.getElementById("processTrack");
    const card = (i) => `<article class="phase">
      <div class="n">Phase / 0${i+1}</div>
      <h3 class="t">${t("process.steps."+i+".t")}</h3>
      <p class="d">${t("process.steps."+i+".d")}</p>
      <div class="f"><span class="dot-core"></span> GRV · partnership</div>
    </article>`;
    const seq = [0,1,2,3,4,5].map(card).join("");
    wrap.innerHTML = seq + seq;
  }
  function renderSystemMap(){
    const edges = document.getElementById("smEdges");
    const nodes = document.getElementById("smNodes");
    const byId = id => SM_NODES.find(n => n.id===id);
    edges.innerHTML = SM_EDGES.map(([a,b],i) => {
      const A=byId(a),B=byId(b);
      return `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" style="animation-delay:${i*.15}s" />`;
    }).join("");
    nodes.innerHTML = SM_NODES.map(n => `
      <g>
        <circle cx="${n.x}" cy="${n.y}" r="3.2" fill="url(#nodeGrad)" />
        <circle cx="${n.x}" cy="${n.y}" r="0.9" fill="#f0f6fc" />
        <circle cx="${n.x}" cy="${n.y}" r="1.6" fill="none" stroke="rgba(125,211,252,.5)" stroke-width=".12" />
      </g>`).join("");
    renderSystemMapLabels();
  }
  function renderSystemMapLabels(){
    const c = document.getElementById("smLabels");
    c.innerHTML = SM_NODES.map(n => `<span style="left:${n.x}%;top:${n.y}%">${n[lang]}</span>`).join("");
  }

  // ===== Hero canvas (lightweight 2D particles) =====
  function initHeroCanvas(){
    const c = document.getElementById("grv01");
    const ctx = c.getContext("2d");
    let w,h,dpr,particles=[],t0=performance.now(),mouse={x:0,y:0};
    function resize(){
      dpr = Math.min(window.devicePixelRatio||1, 1.75);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w*dpr; c.height = h*dpr;
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    function spawn(){
      const count = Math.min(180, Math.floor((w*h)/9000));
      particles = Array.from({length:count}, () => {
        const a = Math.random()*Math.PI*2;
        const r = Math.min(w,h)*0.35*(0.7+Math.random()*0.6);
        return {a, r, sp:0.0006 + Math.random()*0.0014, z: 0.5+Math.random()*1.5, ph: Math.random()*Math.PI*2};
      });
    }
    function onResize(){ resize(); spawn(); }
    window.addEventListener("resize", onResize, {passive:true});
    window.addEventListener("mousemove", e => {
      mouse.x = (e.clientX/window.innerWidth - .5);
      mouse.y = (e.clientY/window.innerHeight - .5);
    }, {passive:true});

    function frame(now){
      const dt = now - t0; t0 = now;
      ctx.clearRect(0,0,w,h);
      const cx = w/2 + mouse.x*30;
      const cy = h/2 + mouse.y*22;

      // wireframe rings
      ctx.save();
      ctx.translate(cx,cy);
      const tt = now*0.001;
      for (let r=0;r<3;r++){
        ctx.beginPath();
        const rad = Math.min(w,h)*(0.22+r*0.08);
        ctx.ellipse(0,0,rad,rad*0.42, tt*(0.3-r*0.05), 0, Math.PI*2);
        ctx.strokeStyle = `rgba(${r===1?167:125},${r===1?139:211},${r===1?250:252},${0.18-r*0.04})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      // core icosahedron-like wireframe
      const pts = 12;
      ctx.beginPath();
      const coreR = Math.min(w,h)*0.12 * (1+Math.sin(tt*1.5)*0.04);
      for (let i=0;i<pts;i++){
        const a = (i/pts)*Math.PI*2 + tt*0.5;
        const x = Math.cos(a)*coreR;
        const y = Math.sin(a)*coreR*0.95;
        i?ctx.lineTo(x,y):ctx.moveTo(x,y);
      }
      ctx.closePath();
      ctx.strokeStyle = "rgba(165,243,252,0.55)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // particles
      for (const p of particles){
        p.a += p.sp * dt;
        const x = cx + Math.cos(p.a + p.ph)*p.r*(0.9+Math.sin(tt*0.6+p.ph)*0.08);
        const y = cy + Math.sin(p.a + p.ph)*p.r*0.55;
        const s = p.z;
        ctx.beginPath();
        ctx.fillStyle = `rgba(125,211,252,${0.5+0.3*Math.sin(tt+p.ph)})`;
        ctx.arc(x,y,s,0,Math.PI*2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    let raf;
    onResize();
    raf = requestAnimationFrame(frame);
  }

  // ===== Reveal on scroll =====
  function initReveal(){
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)){ els.forEach(e=>e.classList.add("in")); return; }
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    els.forEach(e => io.observe(e));
  }

  // ===== Ambient glow parallax =====
  function initParallax(){
    const glow = document.getElementById("ambientGlow");
    window.addEventListener("mousemove", e => {
      const mx = (e.clientX/window.innerWidth - .5)*2;
      const my = (e.clientY/window.innerHeight - .5)*2;
      glow.style.transform = `translate(calc(-50% + ${mx*30}px), calc(-50% + ${my*30}px))`;
    }, {passive:true});
  }

  // ===== Contact form =====
  function initForm(){
    const form = document.getElementById("contactForm");
    const successCard = document.getElementById("successCard");
    const btn = document.getElementById("submitBtn");
    const errBox = document.getElementById("formError");

    function setErr(name, msg){
      const el = form.querySelector(`[data-err="${name}"]`);
      if (el) el.textContent = msg || "";
    }
    function clearErrs(){ ["name","email","message"].forEach(k => setErr(k,"")); errBox.hidden = true; }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearErrs();
      const fd = new FormData(form);
      const data = { name: fd.get("name").toString().trim(), email: fd.get("email").toString().trim(), company: fd.get("company").toString().trim(), message: fd.get("message").toString().trim() };
      let ok = true;
      if (!data.name){ setErr("name", t("contact.err.name")); ok = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)){ setErr("email", t("contact.err.email")); ok = false; }
      if (data.message.length < 5){ setErr("message", t("contact.err.message")); ok = false; }
      if (!ok) return;

      btn.disabled = true;
      const orig = btn.innerHTML;
      btn.innerHTML = `<span>${t("contact.sending")}</span><span class="spinner"></span>`;

      try{
        const res = await fetch("https://formsubmit.co/ajax/hello.gravynt@gmail.com", {
          method:"POST",
          headers:{ "Content-Type":"application/json", "Accept":"application/json" },
          body: JSON.stringify({
            name:data.name, email:data.email, company:data.company||"—", message:data.message,
            _subject:`Gravynt · New inquiry from ${data.name}`, _template:"table", _captcha:"false"
          })
        });
        if (!res.ok) throw new Error("send failed");
        form.hidden = true;
        successCard.hidden = false;
        form.reset();
      } catch {
        errBox.textContent = t("contact.error");
        errBox.hidden = false;
        btn.disabled = false;
        btn.innerHTML = orig;
      }
    });
  }

  // ===== Language switch =====
  function initLang(){
    document.querySelectorAll(".lang-btn").forEach(b => {
      b.addEventListener("click", () => {
        lang = b.dataset.lang;
        localStorage.setItem("grv-lang", lang);
        applyI18n();
      });
    });
  }

  // ===== Boot =====
  document.addEventListener("DOMContentLoaded", () => {
    renderTrust();
    renderTicker();
    renderSystemMap();
    applyI18n();
    initLang();
    initReveal();
    initParallax();
    initForm();
    initHeroCanvas();
  });
})();
