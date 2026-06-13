import { useEffect, useMemo, useRef, useState } from "react";
import MetaHeader from "../../components/Screen/Landing/MetaHeader";
import Footer from "../../components/Screen/Landing/Footer";

/* ─────────── shared reveal hook ─────────── */
function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setOn(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, on];
}

/* ════════════════ HERO ════════════════ */
function FqHero() {
  const canvasRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { const t = setTimeout(() => setMounted(true), 60); return () => clearTimeout(t); }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    const resize = () => { canvas.width = canvas.offsetWidth * devicePixelRatio; canvas.height = canvas.offsetHeight * devicePixelRatio; };
    resize();
    window.addEventListener("resize", resize);
    const N = 56;
    const parts = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.16, vy: (Math.random() - 0.5) * 0.16,
      r: Math.random() * 1.4 + 0.4, g: Math.random() > 0.5,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * devicePixelRatio, 0, Math.PI * 2);
        ctx.fillStyle = p.g ? "rgba(244,197,66,0.45)" : "rgba(0,191,255,0.4)";
        ctx.shadowColor = p.g ? "rgba(244,197,66,0.35)" : "rgba(0,191,255,0.35)";
        ctx.shadowBlur = 6;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section className="fq-hero">
      <canvas ref={canvasRef} className="fq-hero-canvas" />
      <div aria-hidden className="fq-hero-grid" />
      <div aria-hidden className="fq-hero-vignette" />
      <div aria-hidden className="fq-hero-orb fq-hero-orb-l" />
      <div aria-hidden className="fq-hero-orb fq-hero-orb-r" />

      {/* Question mark / dialogue watermark */}
      <svg aria-hidden className="fq-hero-mark" viewBox="0 0 220 220" fill="none">
        <defs>
          <linearGradient id="fq-hero-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4C542" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00BFFF" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <circle cx="110" cy="110" r="90" stroke="url(#fq-hero-g)" strokeWidth="1.1" />
        <circle cx="110" cy="110" r="62" stroke="rgba(212,175,55,.18)" strokeWidth="0.8" />
        <path
          d="M88 92 c0-14 10-24 22-24 s22 9 22 22 c0 12-10 16-18 22 c-6 4-6 10-6 14"
          stroke="url(#fq-hero-g)" strokeWidth="3.5" strokeLinecap="round" fill="none"
        />
        <circle cx="108" cy="146" r="3.5" fill="#F4C542" />
      </svg>

      <div className="fq-hero-inner">
        <div className="fq-hero-eb" style={{ animation: mounted ? "fqFadeUp .8s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span className="fq-hero-eb-bk">[</span>
          <span className="fq-hero-eb-tx">FAQ · METASYNEXA · CAPITAL</span>
          <span className="fq-hero-eb-bk">]</span>
        </div>

        <h1 className="fq-hero-h1" style={{ animation: mounted ? "fqFadeUp 1s .15s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          Frequently Asked <em>Questions</em>
          <br /><span className="fq-hero-grad">About MetaSynexa Capital.</span>
        </h1>

        <p className="fq-hero-sub" style={{ animation: mounted ? "fqFadeUp 1s .35s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          This section provides clarity on the MetaSynexa Capital framework, participation models,
          operational systems, and corporate growth ecosystem. Our objective is to maintain
          transparency, operational clarity, and informed participation.
        </p>

        <p className="fq-hero-motto" style={{ animation: mounted ? "fqFadeUp 1s .5s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span>Transparency.</span>
          <span className="fq-hero-motto-sep">·</span>
          <span>Operational Clarity.</span>
          <span className="fq-hero-motto-sep">·</span>
          <span>Informed Participation.</span>
        </p>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@400;500;600&display=swap');

        @keyframes fqFadeUp { from { opacity:0; transform: translateY(28px); } to { opacity:1; transform: translateY(0); } }
        @keyframes fqGridShift { 0% { background-position: 0 0, 0 0; } 100% { background-position: 60px 60px, 60px 60px; } }
        @keyframes fqPulse { 0%,100% { opacity: .6; } 50% { opacity: 1; } }
        @keyframes fqSpin { to { transform: rotate(360deg); } }
        @keyframes fqPulseDot { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .5; transform: scale(.85); } }
        @keyframes fqFloat { 0%,100% { transform: translate(-50%, -50%) translateY(0); } 50% { transform: translate(-50%, -50%) translateY(-12px); } }

        .fq-hero { position: relative; width: 100%; min-height: 92vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(160deg,#020B1E 0%,#061325 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .fq-hero-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }
        .fq-hero-grid { position: absolute; inset: 0; z-index: 1; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%);
          animation: fqGridShift 30s linear infinite;
        }
        .fq-hero-vignette { position: absolute; inset: 0; z-index: 2; pointer-events: none; background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(2,11,30,.05) 0%, rgba(2,11,30,.4) 60%, rgba(2,11,30,.78) 100%); }
        .fq-hero-orb { position: absolute; border-radius: 50%; pointer-events: none; z-index: 1; filter: blur(60px); }
        .fq-hero-orb-l { top: 18%; left: -8%; width: 420px; height: 420px; background: radial-gradient(circle, rgba(212,175,55,.18) 0%, transparent 70%); }
        .fq-hero-orb-r { bottom: 14%; right: -8%; width: 460px; height: 460px; background: radial-gradient(circle, rgba(0,191,255,.16) 0%, transparent 70%); }
        .fq-hero-mark { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: clamp(360px, 50vw, 580px); height: auto; z-index: 1; pointer-events: none; opacity: .3; animation: fqFloat 11s ease-in-out infinite; filter: drop-shadow(0 0 30px rgba(244,197,66,.1)); }

        .fq-hero-inner { position: relative; z-index: 4; max-width: 1100px; padding: 0 clamp(1.25rem, 5vw, 4rem); text-align: center; }
        .fq-hero-eb { display: inline-flex; align-items: center; gap: 14px; padding: 8px 18px; margin-bottom: 2rem; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; background: linear-gradient(135deg, rgba(6,19,37,.7), rgba(2,11,30,.78)); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
        .fq-hero-eb-bk { font-family: 'DM Mono', monospace; color:#FFFFF #F4C542; font-size: .85rem; }
        .fq-hero-eb-tx { font-family: 'Cinzel', serif; font-size: .65rem; font-weight: 600; letter-spacing: .32em; color:#FFFFF #C0C0C0; }

        .fq-hero-h1 { font-family: 'Playfair Display', serif; font-weight: 600; font-size: clamp(2.2rem, 5.4vw, 4.4rem); line-height: 1.08; color:#FFFFF #F0EAD8; letter-spacing: -.01em; margin: 0 0 1.75rem; }
        .fq-hero-h1 em { font-style: italic; color:#FFFFF rgba(240,234,216,.78); }
        .fq-hero-grad { background: linear-gradient(135deg, #B8860B 0%, #D4AF37 35%, #F4C542 65%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .fq-hero-sub { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(1.05rem, 1.6vw, 1.28rem); line-height: 1.8; color:#FFFFF rgba(240,234,216,.65); max-width: 880px; margin: 0 auto 2rem; }

        .fq-hero-motto { display: inline-flex; align-items: center; gap: 14px; flex-wrap: wrap; justify-content: center; padding: 12px 24px; margin: 0 auto; border: 1px solid rgba(212,175,55,.4); border-radius: 4px; background: linear-gradient(135deg, rgba(244,197,66,.08), rgba(0,191,255,.06)); }
        .fq-hero-motto span { font-family: 'Cinzel', serif; font-size: .72rem; font-weight: 600; letter-spacing: .24em; text-transform: uppercase; color:#FFFFF #F0EAD8; }
        .fq-hero-motto-sep { color:#FFFFF #F4C542 !important; }
      `}</style>
    </section>
  );
}

/* ════════════════ FAQ ACCORDION ════════════════ */
const FAQ_DATA = [
  {
    cat: "Framework",
    q: "What is MetaSynexa Capital?",
    a: "MetaSynexa Capital is a private portfolio intelligence framework designed for structured capital participation through hybrid market intelligence, strategic portfolio management, and disciplined risk governance. It combines human market expertise and artificial intelligence to support strategic financial operations.",
  },
  {
    cat: "Framework",
    q: "How does MetaSynexa Capital work?",
    a: "MetaSynexa Capital operates through a structured participation model where approved Capital Members enter the framework through selected capital participation plans. Capital is managed under structured portfolio systems governed by internal strategy, market intelligence, and risk management protocols.",
  },
  {
    cat: "Framework",
    q: "Is MetaSynexa Capital a public investment platform?",
    a: "No. MetaSynexa Capital operates as a private portfolio participation framework for selected Capital Members under structured internal participation models. It is not positioned as a public investment solicitation platform.",
  },
  {
    cat: "Membership",
    q: "How many Capital Members can participate?",
    a: "The MetaSynexa Capital ecosystem is intentionally limited to 500 selected Capital Members. This controlled structure helps maintain operational quality, strategic flexibility, and disciplined portfolio management.",
  },
  {
    cat: "Framework",
    q: "What makes MetaSynexa Capital different?",
    aList: [
      "Human Trading Expertise",
      "Artificial Intelligence Market Analysis",
      "Structured Risk Governance",
      "Corporate Growth Ecosystem",
      "Leadership Development Framework",
    ],
    aIntro: "MetaSynexa Capital combines:",
    aFooter: "This integrated model creates a broader financial and professional ecosystem.",
  },
  {
    cat: "Performance",
    q: "Are returns guaranteed?",
    a: "No. MetaSynexa Capital operates under market-linked performance frameworks. All performance structures are non-guaranteed and subject to market conditions, operational execution, and broader financial environments.",
  },
  {
    cat: "Markets",
    q: "What markets does MetaSynexa Capital participate in?",
    a: "MetaSynexa Capital evaluates opportunities across global financial environments, including currency markets, digital asset markets, and other high-liquidity financial ecosystems. Market participation remains governed by internal strategic frameworks.",
  },
  {
    cat: "Operations",
    q: "What is the Dual Intelligence Trading Architecture?",
    a: "It is MetaSynexa Capital's hybrid operational framework where professional human traders and AI-supported analytical systems work together to strengthen market analysis, execution discipline, and strategic decision-making.",
  },
  {
    cat: "Participation",
    q: "What is the minimum participation amount?",
    a: "Participation eligibility depends on the selected capital framework. Minimum participation standards are defined within the Core Wealth Plan and Strategic Wealth Plan structures. Please review the Capital Plans page for details.",
  },
  {
    cat: "Growth",
    q: "Can I participate in corporate growth opportunities?",
    a: "Yes. MetaSynexa Capital provides structured corporate growth opportunities through its Corporate Growth Network and Corporate Career Framework. These systems support business development, leadership progression, and professional growth.",
  },
  {
    cat: "Career",
    q: "Is there a career path within MetaSynexa Capital?",
    a: "Yes. MetaSynexa Capital offers structured corporate leadership pathways, including progressive growth roles from Financial Associate to Chief Financial Director. Career progression remains performance-based and contribution-driven.",
  },
  {
    cat: "Governance",
    q: "How does risk governance work?",
    a: "Every operational market action follows internal risk governance systems designed to support capital discipline, exposure management, and structured operational oversight. Risk governance remains central to all financial operations.",
  },
  {
    cat: "Participation",
    q: "Can I withdraw or exit after my participation cycle?",
    a: "Participation frameworks operate under defined cycle structures. Completion, review, and renewal options remain subject to internal participation terms and operational policies. Specific details are governed by applicable participation conditions.",
  },
  {
    cat: "Operations",
    q: "Where does MetaSynexa Capital operate?",
    a: "MetaSynexa Capital operates through strategic operational teams based in India and Dubai, supported by AI-powered digital intelligence systems and global market participation frameworks.",
  },
  {
    cat: "Onboarding",
    q: "How can I become part of MetaSynexa Capital?",
    a: "You can begin by requesting a strategic consultation or connecting with our official team to understand participation eligibility, framework structure, and onboarding standards.",
  },
];

const CATEGORIES = ["All", "Framework", "Membership", "Participation", "Markets", "Operations", "Governance", "Growth", "Career", "Performance", "Onboarding"];

function FaqAccordion() {
  const [ref, on] = useReveal();
  const [openIdx, setOpenIdx] = useState(0);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_DATA
      .map((item, idx) => ({ ...item, idx }))
      .filter((it) => filter === "All" || it.cat === filter)
      .filter((it) => !q || it.q.toLowerCase().includes(q) || (it.a || "").toLowerCase().includes(q));
  }, [filter, query]);

  return (
    <section ref={ref} className="fq-list">
      <div aria-hidden className="fq-list-orb-1" />
      <div aria-hidden className="fq-list-orb-2" />
      <div aria-hidden className="fq-list-grid" />

      <div className="fq-list-inner">
        <div className="fq-list-head" style={{ animation: on ? "fqFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <div className="fq-list-eb-wrap">
            <span className="fq-list-eb-line" />
            <span className="fq-list-eb-tx">UNDERSTANDING THE FRAMEWORK</span>
            <span className="fq-list-eb-line" />
          </div>
          <h2 className="fq-list-h2">Answers to <span className="fq-list-grad">Common Questions.</span></h2>
        </div>

        {/* Controls */}
        <div className="fq-list-controls" style={{ animation: on ? "fqFadeUp .8s .12s ease both" : "none", opacity: on ? undefined : 0 }}>
          <div className="fq-search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="#C9A84C" strokeWidth="1.5" />
              <path d="M20 20 L16 16" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="Search the framework..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button className="fq-search-clear" onClick={() => setQuery("")} aria-label="Clear search">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </div>
          <div className="fq-chips">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                className={`fq-chip ${filter === c ? "active" : ""}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion */}
        <div className="fq-acc">
          {filtered.length === 0 && (
            <div className="fq-empty">
              <span className="fq-empty-mark">?</span>
              <p>No matching questions. Try a different keyword or category.</p>
            </div>
          )}

          {filtered.map((item, i) => {
            const isOpen = openIdx === item.idx;
            return (
              <article
                key={item.idx}
                className={`fq-item ${isOpen ? "open" : ""}`}
                style={{ animation: on ? `fqFadeUp .7s ${.18 + i * .04}s ease both` : "none", opacity: on ? undefined : 0 }}
              >
                <button
                  className="fq-q"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : item.idx)}
                >
                  <span className="fq-q-num">{String(item.idx + 1).padStart(2, "0")}</span>
                  <span className="fq-q-bar" />
                  <span className="fq-q-body">
                    <span className="fq-q-cat">{item.cat}</span>
                    <span className="fq-q-tx">{item.q}</span>
                  </span>
                  <span aria-hidden className="fq-q-toggle">
                    <span /><span />
                  </span>
                </button>

                <div className="fq-a-wrap">
                  <div className="fq-a">
                    {item.aIntro && <p className="fq-a-intro">{item.aIntro}</p>}
                    {item.aList && (
                      <ul className="fq-a-list">
                        {item.aList.map((b) => (
                          <li key={b}><i /> {b}</li>
                        ))}
                      </ul>
                    )}
                    {item.a && <p>{item.a}</p>}
                    {item.aFooter && <p className="fq-a-footer">{item.aFooter}</p>}
                  </div>
                </div>

                <span aria-hidden className="fq-item-spine" />
              </article>
            );
          })}
        </div>
      </div>

      <style>{`
        .fq-list { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .fq-list-orb-1 { position: absolute; top: 5%; left: -10%; width: 540px; height: 540px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.13), transparent 70%); }
        .fq-list-orb-2 { position: absolute; bottom: 5%; right: -10%; width: 560px; height: 560px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }
        .fq-list-grid { position: absolute; inset: 0; pointer-events: none; opacity: .3;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%); -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
        }

        .fq-list-inner { position: relative; z-index: 2; max-width: 1100px; margin: 0 auto; }
        .fq-list-head { text-align: center; margin-bottom: 2.5rem; }
        .fq-list-eb-wrap { display: flex; align-items: center; justify-content: center; gap: 14px; margin-bottom: 1.25rem; }
        .fq-list-eb-line { display: block; width: 60px; height: 1px; background: linear-gradient(90deg, transparent, rgba(212,175,55,.6), transparent); }
        .fq-list-eb-tx { font-family: 'Cinzel', serif; font-size: .7rem; font-weight: 600; letter-spacing: .34em; color:#FFFFF #C9A84C; }
        .fq-list-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color:#FFFFF #F0EAD8; line-height: 1.18; margin: 0; }
        .fq-list-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }

        /* CONTROLS */
        .fq-list-controls { display: grid; gap: 1rem; margin-bottom: 2.25rem; align-items: center; }
        @media (min-width: 820px) { .fq-list-controls { grid-template-columns: 320px 1fr; } }

        .fq-search { position: relative; display: flex; align-items: center; gap: 10px; padding: 0 14px;
          background: linear-gradient(160deg, rgba(6,19,37,.7), rgba(2,11,30,.85));
          border: 1px solid rgba(212,175,55,.28);
          border-radius: 8px;
          transition: border-color .25s ease, box-shadow .25s ease;
        }
        .fq-search:focus-within { border-color:#FFFFF rgba(0,191,255,.55); box-shadow: 0 0 18px rgba(0,191,255,.12); }
        .fq-search input { flex: 1; background: transparent; border: none; outline: none; padding: 11px 0; color:#FFFFF #F0EAD8; font-family: 'Outfit', sans-serif; font-size: .82rem; letter-spacing: .04em; }
        .fq-search input::placeholder { color:#FFFFF rgba(192,192,192,.55); font-style: italic; }
        .fq-search-clear { background: transparent; border: none; cursor: pointer; color:#FFFFF rgba(201,168,76,.7); display: inline-flex; align-items: center; justify-content: center; padding: 4px; transition: color .25s ease; }
        .fq-search-clear:hover { color:#FFFFF #00BFFF; }

        .fq-chips { display: flex; flex-wrap: wrap; gap: .4rem; justify-content: flex-start; }
        @media (min-width: 820px) { .fq-chips { justify-content: flex-end; } }
        .fq-chip { background: linear-gradient(160deg, rgba(6,19,37,.55), rgba(2,11,30,.7));
          border: 1px solid rgba(212,175,55,.22);
          color:#FFFFF #C0C0C0;
          padding: 7px 12px; border-radius: 999px;
          font-family: 'DM Mono', monospace; font-size: .58rem; font-weight: 500;
          letter-spacing: .18em; text-transform: uppercase;
          cursor: pointer;
          transition: border-color .25s ease, color .25s ease, background .25s ease, transform .25s ease;
        }
        .fq-chip:hover { border-color:#FFFFF rgba(0,191,255,.5); color:#FFFFF #00BFFF; transform: translateY(-1px); }
        .fq-chip.active { border-color:#FFFFF rgba(244,197,66,.6); color:#FFFFF #020B1E; background: linear-gradient(135deg, #D4AF37, #F4C542); box-shadow: 0 4px 14px rgba(212,175,55,.32); }

        /* ACCORDION */
        .fq-acc { display: grid; gap: .75rem; }

        .fq-empty { display: flex; align-items: center; gap: 14px; padding: 1.5rem 1.5rem; border-radius: 12px;
          background: linear-gradient(160deg, rgba(6,19,37,.6), rgba(2,11,30,.8));
          border: 1px dashed rgba(212,175,55,.32);
          font-family: 'Cormorant Garamond', serif; color:#FFFFF rgba(240,234,216,.62); font-style: italic; font-size: 1.05rem;
        }
        .fq-empty-mark { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; background: rgba(244,197,66,.12); border: 1px solid rgba(244,197,66,.45); color:#FFFFF #F4C542; font-family: 'Cinzel', serif; font-size: 1rem; flex-shrink: 0; }
        .fq-empty p { margin: 0; }

        .fq-item { position: relative; border-radius: 12px;
          background: linear-gradient(160deg, rgba(6,19,37,.6), rgba(2,11,30,.82));
          border: 1px solid rgba(212,175,55,.2);
          transition: border-color .3s ease, background .3s ease, box-shadow .3s ease;
          overflow: hidden;
        }
        .fq-item:hover { border-color:#FFFFF rgba(0,191,255,.45); }
        .fq-item.open { border-color:#FFFFF rgba(212,175,55,.45); background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.92)); box-shadow: 0 22px 48px rgba(2,11,30,.55), 0 0 22px rgba(244,197,66,.08); }
        .fq-item-spine { position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: linear-gradient(180deg, transparent, #F4C542, #00BFFF, transparent); opacity: 0; transition: opacity .3s ease; }
        .fq-item.open .fq-item-spine { opacity: .9; }

        .fq-q { width: 100%; display: grid; grid-template-columns: 44px 1px 1fr auto; align-items: center; gap: 1rem;
          padding: 1.15rem 1.4rem;
          background: transparent; border: none; cursor: pointer; text-align: left;
        }
        .fq-q-num { font-family: 'DM Mono', monospace; font-size: .76rem; letter-spacing: .14em; color:#FFFFF #F4C542; }
        .fq-q-bar { width: 1px; height: 28px; background: linear-gradient(180deg, rgba(212,175,55,.6), rgba(0,191,255,.3)); }
        .fq-q-body { display: flex; flex-direction: column; gap: .35rem; min-width: 0; }
        .fq-q-cat { font-family: 'DM Mono', monospace; font-size: .56rem; letter-spacing: .26em; color:#FFFFF #C9A84C; text-transform: uppercase; }
        .fq-q-tx { font-family: 'Playfair Display', serif; font-size: clamp(1.05rem, 1.6vw, 1.2rem); font-weight: 600; color:#FFFFF #F0EAD8; line-height: 1.35; }

        .fq-q-toggle { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; border: 1px solid rgba(212,175,55,.4); background: linear-gradient(160deg, rgba(6,19,37,.7), rgba(2,11,30,.85)); flex-shrink: 0; transition: border-color .3s ease, transform .3s ease, background .3s ease; }
        .fq-q-toggle span { position: absolute; background: #F4C542; transition: transform .3s ease, opacity .3s ease, background .3s ease; }
        .fq-q-toggle span:nth-child(1) { width: 12px; height: 1.5px; }
        .fq-q-toggle span:nth-child(2) { width: 1.5px; height: 12px; }
        .fq-item.open .fq-q-toggle { border-color:#FFFFF rgba(0,191,255,.6); background: linear-gradient(160deg, rgba(0,191,255,.18), rgba(2,11,30,.85)); transform: rotate(180deg); }
        .fq-item.open .fq-q-toggle span { background: #00BFFF; }
        .fq-item.open .fq-q-toggle span:nth-child(2) { opacity: 0; }

        .fq-a-wrap { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .35s ease; }
        .fq-item.open .fq-a-wrap { grid-template-rows: 1fr; }
        .fq-a { overflow: hidden; padding: 0 1.4rem 0 calc(44px + 1rem + 1px + 1rem); }
        .fq-item.open .fq-a { padding-bottom: 1.4rem; }
        .fq-a p { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.8; color:#FFFFF rgba(240,234,216,.68); font-weight: 300; margin: 0 0 .9rem; }
        .fq-a p:last-child { margin-bottom: 0; }
        .fq-a-intro { color:#FFFFF #F0EAD8 !important; font-weight: 400 !important; }
        .fq-a-footer { font-style: italic; color:#FFFFF rgba(240,234,216,.6) !important; }

        .fq-a-list { list-style: none; padding: 0; margin: 0 0 1rem; display: grid; gap: .55rem; }
        .fq-a-list li { display: flex; align-items: center; gap: 12px; padding: 9px 14px; border-radius: 8px;
          background: linear-gradient(160deg, rgba(6,19,37,.55), rgba(2,11,30,.75));
          border: 1px solid rgba(212,175,55,.2);
          font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color:#FFFFF #F0EAD8;
          transition: border-color .25s ease, transform .25s ease;
        }
        .fq-a-list li:hover { border-color:#FFFFF rgba(0,191,255,.5); transform: translateX(4px); }
        .fq-a-list li i { width: 5px; height: 5px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 6px rgba(244,197,66,.7); flex-shrink: 0; }

        @media (max-width: 640px) {
          .fq-q { grid-template-columns: 36px 1fr auto; padding: 1rem 1.1rem; gap: .85rem; }
          .fq-q-bar { display: none; }
          .fq-a { padding: 0 1.1rem 0 calc(36px + .85rem); }
          .fq-item.open .fq-a { padding-bottom: 1.1rem; }
        }
      `}</style>
    </section>
  );
}

/* ════════════════ FINAL SUPPORT + CTA ════════════════ */
function SupportCTA() {
  const [ref, on] = useReveal();
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    e.currentTarget.style.setProperty("--fqx", `${x}%`);
    e.currentTarget.style.setProperty("--fqy", `${y}%`);
  };

  return (
    <section ref={ref} className="fq-cta">
      <div aria-hidden className="fq-cta-orb-1" />
      <div aria-hidden className="fq-cta-orb-2" />
      <div aria-hidden className="fq-cta-grid" />

      <div className="fq-cta-inner" style={{ animation: on ? "fqFadeUp .9s ease both" : "none", opacity: on ? undefined : 0 }}>
        <span className="fq-cta-eb">FINAL SUPPORT SECTION</span>
        <h2 className="fq-cta-h2">Still Have <em>Questions?</em></h2>
        <p className="fq-cta-sub">
          Our strategic team is available to help you understand the MetaSynexa Capital framework,
          participation process, and corporate growth opportunities.
        </p>

        <div className="fq-cta-actions">
          <button className="fq-cta-btn-primary" onMouseMove={onMove}>
            <span aria-hidden className="fq-cta-spot" />
            Contact Our Team
            <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className="fq-cta-btn-ghost">
            Request Consultation
            <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        .fq-cta { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#020B1E 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .fq-cta-orb-1 { position: absolute; top: -10%; left: -10%; width: 540px; height: 540px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.16), transparent 70%); }
        .fq-cta-orb-2 { position: absolute; bottom: -15%; right: -10%; width: 580px; height: 580px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.15), transparent 70%); }
        .fq-cta-grid { position: absolute; inset: 0; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%);
        }

        .fq-cta-inner { position: relative; z-index: 2; max-width: 920px; margin: 0 auto; text-align: center; }
        .fq-cta-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color:#FFFFF #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.5rem; }
        .fq-cta-h2 { font-family: 'Playfair Display', serif; font-size: clamp(2.2rem, 4.6vw, 3.6rem); color:#FFFFF #F0EAD8; line-height: 1.15; margin: 0 0 1.5rem; }
        .fq-cta-h2 em { font-style: italic; color:#FFFFF #D4AF37; }
        .fq-cta-sub { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; line-height: 1.85; color:#FFFFF rgba(240,234,216,.65); font-weight: 300; max-width: 760px; margin: 0 auto 2.5rem; }

        .fq-cta-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
        .fq-cta-btn-primary, .fq-cta-btn-ghost { display: inline-flex; align-items: center; gap: 10px; padding: 16px 32px; border-radius: 6px; font-family: 'Cinzel', serif; font-size: .76rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; cursor: pointer; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease, color .25s ease; border: none; text-decoration: none; }
        .fq-cta-btn-primary { position: relative; overflow: hidden; background: linear-gradient(135deg, #B8860B 0%, #D4AF37 50%, #F4C542 100%); color:#FFFFF #020B1E; box-shadow: 0 6px 22px rgba(212,175,55,.32); }
        .fq-cta-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(244,197,66,.5), 0 0 22px rgba(0,191,255,.18); }
        .fq-cta-spot { position: absolute; inset: 0; pointer-events: none; opacity: 0; background: radial-gradient(140px circle at var(--fqx,50%) var(--fqy,50%), rgba(240,234,216,.3), transparent 60%); transition: opacity .3s ease; }
        .fq-cta-btn-primary:hover .fq-cta-spot { opacity: 1; }
        .fq-cta-btn-ghost { background: transparent; color:#FFFFF #F0EAD8; border: 1px solid rgba(212,175,55,.4); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
        .fq-cta-btn-ghost:hover { border-color:#FFFFF rgba(0,191,255,.6); transform: translateY(-2px); box-shadow: 0 8px 22px rgba(0,191,255,.2); color: #00BFFF; }
      `}</style>
    </section>
  );
}

/* ════════════════ PAGE ════════════════ */
export default function Faq() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <MetaHeader />
      <main>
        <FqHero />
        <FaqAccordion />
        <SupportCTA />
      </main>
      <Footer />
    </>
  );
}
