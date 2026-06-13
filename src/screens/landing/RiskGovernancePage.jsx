import { useEffect, useRef, useState } from "react";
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
function RgHero() {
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
    const N = 70;
    const parts = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.16, vy: (Math.random() - 0.5) * 0.16,
      r: Math.random() * 1.5 + 0.4, g: Math.random() > 0.5,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * devicePixelRatio, 0, Math.PI * 2);
        ctx.fillStyle = p.g ? "rgba(244,197,66,0.55)" : "rgba(0,191,255,0.45)";
        ctx.shadowColor = p.g ? "rgba(244,197,66,0.4)" : "rgba(0,191,255,0.4)";
        ctx.shadowBlur = 6;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section className="rg-hero">
      <canvas ref={canvasRef} className="rg-hero-canvas" />
      <div aria-hidden className="rg-hero-grid" />
      <div aria-hidden className="rg-hero-vignette" />
      <div aria-hidden className="rg-hero-orb rg-hero-orb-l" />
      <div aria-hidden className="rg-hero-orb rg-hero-orb-r" />
      {/* Shield watermark */}
      <svg aria-hidden className="rg-hero-shield" viewBox="0 0 200 240" fill="none">
        <defs>
          <linearGradient id="rg-hero-sh" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F4C542" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00BFFF" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path d="M100 8 L180 38 V126 C180 178 144 218 100 232 C56 218 20 178 20 126 V38 Z" stroke="url(#rg-hero-sh)" strokeWidth="1.2" fill="none" />
        <path d="M100 28 L162 52 V124 C162 168 134 198 100 210 C66 198 38 168 38 124 V52 Z" stroke="rgba(212,175,55,.18)" strokeWidth="0.9" fill="none" />
        <path d="M68 122 L92 146 L138 96" stroke="url(#rg-hero-sh)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>

      <div className="rg-hero-inner">
        <div className="rg-hero-eb" style={{ animation: mounted ? "rgFadeUp .8s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span className="rg-hero-eb-bk">[</span>
          <span className="rg-hero-eb-tx">RISK GOVERNANCE · METASYNEXA · CAPITAL</span>
          <span className="rg-hero-eb-bk">]</span>
        </div>

        <h1 className="rg-hero-h1" style={{ animation: mounted ? "rgFadeUp 1s .15s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          Risk Governance is the <em>foundation of</em>
          <br />every <span className="rg-hero-grad">financial decision.</span>
        </h1>

        <p className="rg-hero-sub" style={{ animation: mounted ? "rgFadeUp 1s .35s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          At MetaSynexa Capital, risk governance is not treated as a secondary function — it is the
          core operational foundation behind every market action, capital allocation decision, and
          portfolio strategy. We believe sustainable financial participation is built on disciplined
          risk management, strategic market intelligence, and controlled capital exposure.
        </p>

        <p className="rg-hero-motto" style={{ animation: mounted ? "rgFadeUp 1s .5s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span>Protection First.</span>
          <span className="rg-hero-motto-sep">·</span>
          <span>Performance Second.</span>
        </p>

        <div className="rg-hero-meta" style={{ animation: mounted ? "rgFadeUp 1s .65s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span><i /> 5-Layer Architecture</span>
          <span><i /> Human + AI Oversight</span>
          <span><i /> Capital Discipline</span>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@400;500;600&display=swap');

        @keyframes rgFadeUp { from { opacity:0; transform: translateY(28px); } to { opacity:1; transform: translateY(0); } }
        @keyframes rgGridShift { 0% { background-position: 0 0, 0 0; } 100% { background-position: 60px 60px, 60px 60px; } }
        @keyframes rgPulse { 0%,100% { opacity: .6; } 50% { opacity: 1; } }
        @keyframes rgSpin { to { transform: rotate(360deg); } }
        @keyframes rgPulseDot { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .5; transform: scale(.85); } }
        @keyframes rgShieldFloat { 0%,100% { transform: translate(-50%, -50%) translateY(0); } 50% { transform: translate(-50%, -50%) translateY(-10px); } }

        .rg-hero { position: relative; width: 100%; min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(160deg,#020B1E 0%,#061325 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .rg-hero-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }
        .rg-hero-grid { position: absolute; inset: 0; z-index: 1; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%);
          animation: rgGridShift 30s linear infinite;
        }
        .rg-hero-vignette { position: absolute; inset: 0; z-index: 2; pointer-events: none; background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(2,11,30,.05) 0%, rgba(2,11,30,.4) 60%, rgba(2,11,30,.78) 100%); }
        .rg-hero-orb { position: absolute; border-radius: 50%; pointer-events: none; z-index: 1; filter: blur(60px); }
        .rg-hero-orb-l { top: 18%; left: -8%; width: 420px; height: 420px; background: radial-gradient(circle, rgba(212,175,55,.18) 0%, transparent 70%); }
        .rg-hero-orb-r { bottom: 14%; right: -8%; width: 460px; height: 460px; background: radial-gradient(circle, rgba(0,191,255,.16) 0%, transparent 70%); }
        .rg-hero-shield { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: clamp(360px, 50vw, 580px); height: auto; z-index: 1; pointer-events: none; opacity: .35; animation: rgShieldFloat 9s ease-in-out infinite; filter: drop-shadow(0 0 30px rgba(244,197,66,.1)); }

        .rg-hero-inner { position: relative; z-index: 4; max-width: 1100px; padding: 0 clamp(1.25rem, 5vw, 4rem); text-align: center; }
        .rg-hero-eb { display: inline-flex; align-items: center; gap: 14px; padding: 8px 18px; margin-bottom: 2rem; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; background: linear-gradient(135deg, rgba(6,19,37,.7), rgba(2,11,30,.78)); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
        .rg-hero-eb-bk { font-family: 'DM Mono', monospace; color: #F4C542; font-size: .85rem; }
        .rg-hero-eb-tx { font-family: 'Cinzel', serif; font-size: .65rem; font-weight: 600; letter-spacing: .32em; color: #C0C0C0; }

        .rg-hero-h1 { font-family: 'Playfair Display', serif; font-weight: 600; font-size: clamp(2.2rem, 5.4vw, 4.4rem); line-height: 1.08; color: #FFFFFF; letter-spacing: -.01em; margin: 0 0 1.75rem; }
        .rg-hero-h1 em { font-style: italic; color: #FFFFFF; }
        .rg-hero-grad { background: linear-gradient(135deg, #B8860B 0%, #D4AF37 35%, #F4C542 65%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; font-style: italic; }
        .rg-hero-sub { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(1.05rem, 1.6vw, 1.28rem); line-height: 1.8; color: #FFFFFF; max-width: 880px; margin: 0 auto 2rem; }

        .rg-hero-motto { display: inline-flex; align-items: center; gap: 14px; flex-wrap: wrap; justify-content: center; padding: 12px 24px; margin: 0 auto 2rem; border: 1px solid rgba(212,175,55,.4); border-radius: 4px; background: linear-gradient(135deg, rgba(244,197,66,.08), rgba(0,191,255,.06)); }
        .rg-hero-motto span { font-family: 'Cinzel', serif; font-size: .75rem; font-weight: 600; letter-spacing: .26em; text-transform: uppercase; color: #FFFFFF; }
        .rg-hero-motto-sep { color: #F4C542 !important; }

        .rg-hero-meta { display: inline-flex; gap: 1.75rem; flex-wrap: wrap; justify-content: center; }
        .rg-hero-meta span { display: inline-flex; align-items: center; gap: 8px; font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .26em; text-transform: uppercase; color: #C0C0C0; }
        .rg-hero-meta i { width: 6px; height: 6px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.7); animation: rgPulse 2.4s ease-in-out infinite; }
        .rg-hero-meta span:nth-child(2) i { background: #00BFFF; box-shadow: 0 0 10px rgba(0,191,255,.7); animation-delay: .8s; }
        .rg-hero-meta span:nth-child(3) i { background: #D4AF37; box-shadow: 0 0 10px rgba(212,175,55,.7); animation-delay: 1.6s; }
      `}</style>
    </section>
  );
}

/* ════════════════ PHILOSOPHY ════════════════ */
function RiskPhilosophy() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="rg-ph">
      <div aria-hidden className="rg-ph-orb" />
      <div aria-hidden className="rg-ph-grid" />

      <div className="rg-ph-inner">
        <div className="rg-ph-head" style={{ animation: on ? "rgFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="rg-ph-eb">OUR RISK PHILOSOPHY</span>
          <h2 className="rg-ph-h2">Capital Discipline <em>Before</em> Capital Growth.</h2>
        </div>

        <div className="rg-ph-card" style={{ animation: on ? "rgFadeUp .9s .2s ease both" : "none", opacity: on ? undefined : 0 }}>
          <p className="rg-ph-statement">
            Financial growth without risk discipline creates <em>instability.</em>
          </p>
          <p>
            MetaSynexa Capital operates on a <strong>structured risk-first philosophy</strong> where every
            operational decision is evaluated through internal governance systems designed to
            protect capital integrity, control exposure, and support long-term strategic
            participation.
          </p>

          <div className="rg-ph-split">
            <div className="rg-ph-split-card rg-ph-not">
              <span className="rg-ph-split-tag">OUR OBJECTIVE IS NOT</span>
              <p>Aggressive market behavior</p>
            </div>
            <div className="rg-ph-split-card rg-ph-is">
              <span className="rg-ph-split-tag">OUR OBJECTIVE IS</span>
              <p>Disciplined market participation</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .rg-ph { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .rg-ph-orb { position: absolute; top: 25%; left: 50%; transform: translateX(-50%); width: 800px; height: 280px; pointer-events: none; filter: blur(85px); background: radial-gradient(ellipse, rgba(212,175,55,.13), transparent 70%); }
        .rg-ph-grid { position: absolute; inset: 0; pointer-events: none; opacity: .3;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%); -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
        }

        .rg-ph-inner { position: relative; z-index: 2; max-width: 1000px; margin: 0 auto; }
        .rg-ph-head { text-align: center; margin-bottom: 3rem; }
        .rg-ph-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .rg-ph-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color: #FFFFFF; line-height: 1.18; margin: 0; }
        .rg-ph-h2 em { font-style: italic; color: #D4AF37; }

        .rg-ph-card { padding: 3rem clamp(1.5rem, 4vw, 3rem); border-radius: 18px;
          background: linear-gradient(160deg, rgba(6,19,37,.85), rgba(2,11,30,.95));
          border: 1px solid rgba(212,175,55,.32);
          backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
          box-shadow: 0 36px 80px rgba(2,11,30,.6);
        }
        .rg-ph-statement { font-family: 'Playfair Display', serif !important; font-style: italic; font-size: clamp(1.4rem, 2.4vw, 1.85rem) !important; line-height: 1.45 !important; color: #FFFFFF !important; text-align: center; margin: 0 0 1.5rem !important; }
        .rg-ph-statement em { color: #F4C542; }
        .rg-ph-card p { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.8; color: #FFFFFF; font-weight: 300; margin: 0; }
        .rg-ph-card p strong { font-weight: 500; color: #FFFFFF; }

        .rg-ph-split { display: grid; gap: 1rem; grid-template-columns: 1fr; margin-top: 2rem; }
        @media (min-width: 700px) { .rg-ph-split { grid-template-columns: 1fr 1fr; } }
        .rg-ph-split-card { padding: 1.5rem 1.5rem; border-radius: 12px; text-align: center;
          background: linear-gradient(160deg, rgba(6,19,37,.7), rgba(2,11,30,.85));
          border: 1px solid rgba(212,175,55,.2);
        }
        .rg-ph-not { border-color: rgba(192,192,192,.25); position: relative; opacity: .8; }
        .rg-ph-not::before { content: '✕'; position: absolute; top: 12px; right: 14px; color: rgba(192,192,192,.4); font-size: .9rem; }
        .rg-ph-is { border-color: rgba(244,197,66,.4); box-shadow: 0 0 22px rgba(244,197,66,.1); position: relative; }
        .rg-ph-is::before { content: '✓'; position: absolute; top: 12px; right: 14px; color: #F4C542; font-size: 1rem; font-weight: bold; }
        .rg-ph-split-tag { display: inline-block; font-family: 'DM Mono', monospace; font-size: .58rem; letter-spacing: .26em; padding: 4px 10px; border-radius: 4px; margin-bottom: .85rem; }
        .rg-ph-not .rg-ph-split-tag { color: #C0C0C0; background: rgba(192,192,192,.08); border: 1px solid rgba(192,192,192,.25); }
        .rg-ph-is .rg-ph-split-tag { color: #F4C542; background: rgba(244,197,66,.1); border: 1px solid rgba(244,197,66,.4); }
        .rg-ph-split-card p { font-family: 'Playfair Display', serif !important; font-size: 1.2rem !important; font-weight: 600 !important; line-height: 1.4 !important; margin: 0 !important; }
        .rg-ph-not p { color: rgba(255,255,255,.7) !important; text-decoration: line-through; }
        .rg-ph-is p { color: #FFFFFF !important; }
      `}</style>
    </section>
  );
}

/* ════════════════ FIVE-LAYER ARCHITECTURE ════════════════ */
function FiveLayerArchitecture() {
  const [ref, on] = useReveal();

  const layers = [
    {
      n: "01", title: "Capital Protection Protocols",
      body: "Every capital participation framework operates under internal capital protection principles designed to maintain structured capital discipline throughout operational cycles. Capital preservation remains central to every portfolio framework.",
      bullets: ["Strategic capital discipline", "Controlled allocation frameworks", "Exposure-sensitive planning", "Structured operational review"],
      icon: "M12 2 L20 6 V14 C20 18 16 21 12 22 C8 21 4 18 4 14 V6 Z",
    },
    {
      n: "02", title: "Exposure Management Systems",
      body: "Market exposure is controlled through internal allocation systems designed to prevent excessive operational risk concentration. Exposure discipline helps improve operational sustainability.",
      bullets: ["Controlled market exposure", "Allocation discipline", "Strategic diversification logic", "Risk-balanced participation models"],
      icon: "M3 12 H7 L9 6 L13 18 L15 12 H21",
    },
    {
      n: "03", title: "Drawdown Control Mechanisms",
      body: "Managing downside risk is critical to disciplined financial participation. MetaSynexa Capital follows structured drawdown control systems designed to monitor operational exposure and maintain disciplined capital behavior during changing market conditions.",
      bullets: ["Controlled downside management", "Strategic correction frameworks", "Exposure recalibration systems", "Internal market response discipline"],
      icon: "M3 8 L9 14 L13 10 L21 18 M21 12 V18 H15",
    },
    {
      n: "04", title: "Trade Validation Framework",
      body: "Every market action operates under internal validation standards. Before strategic execution, market opportunities are evaluated through a structured decision framework. This process supports stronger execution discipline.",
      bullets: ["Market condition analysis", "Risk evaluation", "Strategic alignment review", "Probability assessment", "Human oversight validation"],
      icon: "M5 12 L10 17 L19 6 M5 6 H10 M5 18 H10",
    },
    {
      n: "05", title: "Human Approval Governance",
      body: "While artificial intelligence supports market intelligence, final strategic accountability remains under human operational oversight. Technology supports the process. Human intelligence governs the decision.",
      bullets: ["Human strategic judgment", "Operational accountability", "Decision discipline", "Execution governance"],
      icon: "M12 2 a4 4 0 1 1 0 8 a4 4 0 0 1 0 -8 M4 22 C4 17 8 14 12 14 C16 14 20 17 20 22",
    },
  ];

  return (
    <section ref={ref} className="rg-fl">
      <div aria-hidden className="rg-fl-orb-1" />
      <div aria-hidden className="rg-fl-orb-2" />
      <div aria-hidden className="rg-fl-grid" />

      <div className="rg-fl-inner">
        <div className="rg-fl-head" style={{ animation: on ? "rgFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <div className="rg-fl-eb-wrap">
            <span className="rg-fl-eb-line" />
            <span className="rg-fl-eb-tx">CORE RISK FRAMEWORK</span>
            <span className="rg-fl-eb-line" />
          </div>
          <h2 className="rg-fl-h2">The <em>Five-Layer</em> Risk Governance <span className="rg-fl-grad">Architecture.</span></h2>
        </div>

        <div className="rg-fl-list">
          {layers.map((l, i) => (
            <article key={l.n} className="rg-fl-layer" style={{ animation: on ? `rgFadeUp .9s ${.2 + i * .12}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <header className="rg-fl-layer-head">
                <div className="rg-fl-glyph-wrap">
                  <span aria-hidden className="rg-fl-glyph-ring" />
                  <div className="rg-fl-glyph">
                    <svg viewBox="0 0 24 24" fill="none" width="24" height="24">
                      <path d={l.icon} stroke="url(#rg-fl-grad)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      <defs><linearGradient id="rg-fl-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F4C542" /><stop offset="100%" stopColor="#00BFFF" /></linearGradient></defs>
                    </svg>
                  </div>
                </div>
                <div className="rg-fl-layer-meta">
                  <span className="rg-fl-layer-tag">LAYER {l.n}</span>
                  <h3>{l.title}</h3>
                </div>
                <span className="rg-fl-layer-num">{l.n}</span>
              </header>

              <p className="rg-fl-body">{l.body}</p>

              <div className="rg-fl-bullets">
                {l.bullets.map((b) => (
                  <span key={b} className="rg-fl-chip"><i /> {b}</span>
                ))}
              </div>

              <span aria-hidden className="rg-fl-spine" />
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .rg-fl { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .rg-fl-orb-1 { position: absolute; top: 5%; left: -10%; width: 540px; height: 540px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.13), transparent 70%); }
        .rg-fl-orb-2 { position: absolute; bottom: 5%; right: -10%; width: 560px; height: 560px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }
        .rg-fl-grid { position: absolute; inset: 0; pointer-events: none; opacity: .3;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%); -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
        }

        .rg-fl-inner { position: relative; z-index: 2; max-width: 1100px; margin: 0 auto; }
        .rg-fl-head { text-align: center; margin-bottom: 4rem; }
        .rg-fl-eb-wrap { display: flex; align-items: center; justify-content: center; gap: 14px; margin-bottom: 1.25rem; }
        .rg-fl-eb-line { display: block; width: 60px; height: 1px; background: linear-gradient(90deg, transparent, rgba(212,175,55,.6), transparent); }
        .rg-fl-eb-tx { font-family: 'Cinzel', serif; font-size: .7rem; font-weight: 600; letter-spacing: .34em; color: #C9A84C; }
        .rg-fl-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color: #FFFFFF; line-height: 1.18; margin: 0; }
        .rg-fl-h2 em { font-style: italic; color: #D4AF37; }
        .rg-fl-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; font-style: italic; }

        .rg-fl-list { display: grid; gap: 1.5rem; }

        .rg-fl-layer { position: relative; padding: 2rem 1.85rem 1.85rem; border-radius: 14px;
          background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.92));
          border: 1px solid rgba(212,175,55,.22);
          backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 26px 60px rgba(2,11,30,.55);
          transition: border-color .3s ease, transform .35s ease, box-shadow .35s ease;
          overflow: hidden;
        }
        .rg-fl-layer:hover { border-color: rgba(0,191,255,.55); transform: translateY(-4px); box-shadow: 0 32px 70px rgba(2,11,30,.65), 0 0 28px rgba(0,191,255,.18); }
        .rg-fl-spine { position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: linear-gradient(180deg, transparent, #F4C542, #00BFFF, transparent); opacity: .4; }
        .rg-fl-layer:hover .rg-fl-spine { opacity: .9; }

        .rg-fl-layer-head { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 1.25rem; margin-bottom: 1.25rem; padding-bottom: 1.25rem; border-bottom: 1px dashed rgba(212,175,55,.18); }

        .rg-fl-glyph-wrap { position: relative; width: 60px; height: 60px; flex-shrink: 0; }
        .rg-fl-glyph-ring { position: absolute; inset: -3px; border-radius: 50%; background: conic-gradient(from 0deg, transparent, rgba(212,175,55,.7), transparent 60%); mask: radial-gradient(circle, transparent 60%, black 62%); -webkit-mask: radial-gradient(circle, transparent 60%, black 62%); animation: rgSpin 6s linear infinite; }
        .rg-fl-glyph { position: relative; width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98)); border: 1px solid rgba(212,175,55,.5); }

        .rg-fl-layer-tag { display: inline-block; font-family: 'DM Mono', monospace; font-size: .62rem; letter-spacing: .26em; color: #F4C542; margin-bottom: .35rem; }
        .rg-fl-layer-meta h3 { font-family: 'Playfair Display', serif; font-size: clamp(1.2rem, 1.9vw, 1.45rem); font-weight: 600; color: #FFFFFF; line-height: 1.3; margin: 0; }
        .rg-fl-layer-num { font-family: 'Playfair Display', serif; font-style: italic; font-size: 3rem; line-height: 1; color: transparent; -webkit-text-stroke: 1px rgba(212,175,55,.35); user-select: none; }

        .rg-fl-body { font-family: 'Cormorant Garamond', serif; font-size: 1.06rem; line-height: 1.75; color: #FFFFFF; font-weight: 300; margin: 0 0 1.25rem; }

        .rg-fl-bullets { display: flex; flex-wrap: wrap; gap: .5rem; }
        .rg-fl-chip { display: inline-flex; align-items: center; gap: 8px; padding: 7px 12px; border-radius: 6px; background: linear-gradient(160deg, rgba(6,19,37,.6), rgba(2,11,30,.78)); border: 1px solid rgba(212,175,55,.2); font-family: 'Cinzel', serif; font-size: .62rem; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; color: #C0C0C0; transition: border-color .25s ease, color .25s ease; }
        .rg-fl-chip:hover { border-color: rgba(0,191,255,.5); color: #00BFFF; }
        .rg-fl-chip i { width: 4px; height: 4px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 5px rgba(244,197,66,.6); }
      `}</style>
    </section>
  );
}

/* ════════════════ DUAL INTELLIGENCE ════════════════ */
function DualIntelligenceRisk() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="rg-di">
      <div aria-hidden className="rg-di-orb-l" />
      <div aria-hidden className="rg-di-orb-r" />

      <div className="rg-di-inner">
        <div className="rg-di-head" style={{ animation: on ? "rgFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="rg-di-eb">DUAL INTELLIGENCE RISK MODEL</span>
          <h2 className="rg-di-h2"><em>Human Oversight</em> + <span className="rg-di-cyan">AI Intelligence.</span></h2>
          <p className="rg-di-lede">
            MetaSynexa Capital operates under a hybrid market intelligence framework designed to
            strengthen both opportunity analysis and risk governance. Together, this framework
            supports more disciplined market participation under structured governance.
          </p>
        </div>

        <div className="rg-di-split">
          <article className="rg-di-pane rg-di-pane-h" style={{ animation: on ? "rgFadeUp .9s .2s ease both" : "none", opacity: on ? undefined : 0 }}>
            <header>
              <span className="rg-di-tag rg-di-tag-gold">HUMAN · TRADING TEAMS</span>
              <h3>Strategic Oversight</h3>
            </header>
            <p>
              Strategic market evaluation, <strong>risk-sensitive decision-making,</strong> and execution
              oversight under senior practitioner judgment refined across cycles.
            </p>
            <ul className="rg-di-list">
              <li><i /> Market Evaluation</li>
              <li><i /> Risk Decisions</li>
              <li><i /> Execution Oversight</li>
              <li><i /> Strategic Judgment</li>
            </ul>
          </article>

          <div aria-hidden className="rg-di-bridge"><span /><span className="rg-di-bridge-core">⟁</span><span /></div>

          <article className="rg-di-pane rg-di-pane-a" style={{ animation: on ? "rgFadeUp .9s .35s ease both" : "none", opacity: on ? undefined : 0 }}>
            <header>
              <span className="rg-di-tag rg-di-tag-cyan">AI · INTELLIGENCE SYSTEMS</span>
              <h3>Analytical Precision</h3>
            </header>
            <p>
              <strong>Pattern recognition,</strong> probability modeling, analytical market scanning, and
              signal intelligence operating in real-time across the operating substrate.
            </p>
            <ul className="rg-di-list">
              <li><i /> Pattern Recognition</li>
              <li><i /> Probability Modeling</li>
              <li><i /> Market Scanning</li>
              <li><i /> Signal Intelligence</li>
            </ul>
          </article>
        </div>
      </div>

      <style>{`
        .rg-di { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .rg-di-orb-l { position: absolute; top: 10%; left: -8%; width: 480px; height: 480px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.12), transparent 70%); }
        .rg-di-orb-r { position: absolute; bottom: -10%; right: -8%; width: 520px; height: 520px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }

        .rg-di-inner { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; }
        .rg-di-head { text-align: center; margin-bottom: 3.5rem; max-width: 880px; margin-left: auto; margin-right: auto; }
        .rg-di-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .rg-di-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.9rem); color: #FFFFFF; line-height: 1.18; margin: 0 auto 1.25rem; }
        .rg-di-h2 em { font-style: italic; color: #D4AF37; }
        .rg-di-cyan { background: linear-gradient(135deg, #1E90FF 0%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; font-style: italic; }
        .rg-di-lede { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.85; color: #FFFFFF; font-weight: 300; max-width: 780px; margin: 0 auto; }

        .rg-di-split { display: grid; gap: 2rem; align-items: stretch; grid-template-columns: 1fr; }
        @media (min-width: 1000px) { .rg-di-split { grid-template-columns: 1fr auto 1fr; gap: 1.5rem; } }

        .rg-di-pane { position: relative; padding: 2.25rem 1.85rem; border-radius: 16px;
          background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.88));
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(212,175,55,.22);
          box-shadow: 0 26px 60px rgba(2,11,30,.55), inset 0 1px 0 rgba(240,234,216,.04);
        }
        .rg-di-pane-h { border-color: rgba(212,175,55,.32); }
        .rg-di-pane-a { border-color: rgba(0,191,255,.32); }

        .rg-di-pane header { margin-bottom: 1.5rem; }
        .rg-di-tag { display: inline-block; font-family: 'DM Mono', monospace; font-size: .58rem; letter-spacing: .26em; padding: 4px 10px; border-radius: 4px; margin-bottom: 1rem; }
        .rg-di-tag-gold { background: rgba(212,175,55,.12); color: #F4C542; border: 1px solid rgba(212,175,55,.4); }
        .rg-di-tag-cyan { background: rgba(0,191,255,.12); color: #00BFFF; border: 1px solid rgba(0,191,255,.4); }

        .rg-di-pane h3 { font-family: 'Playfair Display', serif; font-size: 1.7rem; font-weight: 600; color: #FFFFFF; margin: 0; }
        .rg-di-pane p { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.75; color: #FFFFFF; font-weight: 300; margin: 0 0 1.75rem; }
        .rg-di-pane p strong { font-weight: 500; color: #FFFFFF; }

        .rg-di-list { list-style: none; padding: 0; margin: 0; display: grid; gap: .75rem; grid-template-columns: 1fr 1fr; }
        .rg-di-list li { display: flex; align-items: center; gap: 10px; font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; color: #C0C0C0; }
        .rg-di-list i { width: 5px; height: 5px; border-radius: 50%; }
        .rg-di-pane-h .rg-di-list i { background: #F4C542; box-shadow: 0 0 6px rgba(244,197,66,.6); }
        .rg-di-pane-a .rg-di-list i { background: #00BFFF; box-shadow: 0 0 6px rgba(0,191,255,.6); }

        .rg-di-bridge { display: none; flex-direction: column; align-items: center; gap: 8px; color: #C9A84C; }
        @media (min-width: 1000px) { .rg-di-bridge { display: flex; justify-content: center; } }
        .rg-di-bridge span:first-child, .rg-di-bridge span:last-child { width: 1px; flex: 1; background: linear-gradient(180deg, transparent, rgba(212,175,55,.5), rgba(0,191,255,.5), transparent); }
        .rg-di-bridge-core { font-family: serif; font-size: 1.5rem; background: linear-gradient(135deg, #F4C542, #00BFFF); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; padding: 8px 0; }
      `}</style>
    </section>
  );
}

/* ════════════════ OPERATIONAL GOVERNANCE STANDARDS ════════════════ */
function GovernanceStandards() {
  const [ref, on] = useReveal();
  const standards = [
    "Structured portfolio review systems",
    "Market behavior monitoring",
    "Strategic allocation discipline",
    "Internal compliance review",
    "Operational process validation",
    "Controlled performance oversight",
  ];

  return (
    <section ref={ref} className="rg-st">
      <div aria-hidden className="rg-st-orb" />

      <div className="rg-st-inner">
        <div className="rg-st-head">
          <div style={{ animation: on ? "rgFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
            <span className="rg-st-eb">OPERATIONAL GOVERNANCE STANDARDS</span>
            <h2 className="rg-st-h2">Internal Standards That <em>Strengthen Stability.</em></h2>
          </div>
          <p className="rg-st-lede" style={{ animation: on ? "rgFadeUp .8s .15s ease both" : "none", opacity: on ? undefined : 0 }}>
            Our internal governance framework operates continuously across capital, operations,
            and reporting — composing the boundary within which strategy executes.
          </p>
        </div>

        <div className="rg-st-grid">
          {standards.map((s, i) => (
            <div key={s} className="rg-st-row" style={{ animation: on ? `rgFadeUp .8s ${.2 + i * .07}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <span className="rg-st-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="rg-st-bar" />
              <span className="rg-st-text">{s}</span>
              <span aria-hidden className="rg-st-status">
                <span className="rg-st-dot" /> ACTIVE
              </span>
            </div>
          ))}
        </div>

        <p className="rg-st-quote" style={{ animation: on ? "rgFadeUp .9s .9s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="rg-st-quote-mark">“</span>
          Governance strengthens consistency. Consistency strengthens sustainability.
          <span className="rg-st-quote-mark">”</span>
        </p>
      </div>

      <style>{`
        .rg-st { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .rg-st-orb { position: absolute; top: 25%; right: -10%; width: 520px; height: 520px; border-radius: 50%; filter: blur(75px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.13), transparent 70%); }

        .rg-st-inner { position: relative; z-index: 2; max-width: 1100px; margin: 0 auto; }
        .rg-st-head { display: grid; gap: 2.5rem; margin-bottom: 3rem; align-items: end; }
        @media (min-width: 900px) { .rg-st-head { grid-template-columns: 1.1fr 1fr; } }

        .rg-st-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .rg-st-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color: #FFFFFF; line-height: 1.18; margin: 0; }
        .rg-st-h2 em { font-style: italic; color: #D4AF37; }
        .rg-st-lede { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.85; color: #FFFFFF; font-weight: 300; margin: 0; }

        .rg-st-grid { display: grid; gap: .65rem; }
        .rg-st-row { display: grid; grid-template-columns: 36px 1px 1fr auto; align-items: center; gap: 1rem; padding: 1.1rem 1.5rem;
          background: linear-gradient(160deg, rgba(6,19,37,.55), rgba(2,11,30,.78));
          border: 1px solid rgba(212,175,55,.18); border-radius: 10px;
          transition: border-color .3s ease, transform .3s ease, background .3s ease;
        }
        .rg-st-row:hover { border-color: rgba(0,191,255,.5); transform: translateX(6px); background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.92)); }
        .rg-st-num { font-family: 'DM Mono', monospace; font-size: .72rem; letter-spacing: .14em; color: #F4C542; }
        .rg-st-bar { width: 1px; height: 22px; background: linear-gradient(180deg, rgba(212,175,55,.6), rgba(0,191,255,.3)); }
        .rg-st-text { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.5; color: #FFFFFF; font-weight: 400; }
        .rg-st-status { display: inline-flex; align-items: center; gap: 8px; font-family: 'DM Mono', monospace; font-size: .58rem; letter-spacing: .24em; color: #C0C0C0; white-space: nowrap; }
        @media (max-width: 700px) { .rg-st-status { display: none; } }
        .rg-st-dot { width: 6px; height: 6px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 8px rgba(34,197,94,.7); animation: rgPulseDot 2s ease-in-out infinite; }

        .rg-st-quote { text-align: center; margin: 3rem auto 0; max-width: 780px; font-family: 'Playfair Display', serif; font-style: italic; font-size: clamp(1.2rem, 1.9vw, 1.5rem); line-height: 1.6; color: #FFFFFF; }
        .rg-st-quote-mark { color: #F4C542; font-size: 1.5em; opacity: .6; padding: 0 .25em; }
      `}</style>
    </section>
  );
}

/* ════════════════ DISCLOSURE ════════════════ */
function RiskDisclosure() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="rg-ds">
      <div aria-hidden className="rg-ds-orb" />

      <div className="rg-ds-inner" style={{ animation: on ? "rgFadeUp .9s ease both" : "none", opacity: on ? undefined : 0 }}>
        <div className="rg-ds-card">
          <header>
            <div className="rg-ds-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#F4C542" strokeWidth="1.5" />
                <path d="M12 7v6M12 17h.01" stroke="#F4C542" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <span className="rg-ds-eb">RISK DISCLOSURE FRAMEWORK</span>
              <h2>Market Participation <em>Involves Risk.</em></h2>
            </div>
          </header>

          <div className="rg-ds-body">
            <p>
              Financial markets remain <strong>dynamic and unpredictable.</strong>
            </p>
            <p>
              MetaSynexa Capital follows disciplined operational systems designed to support
              structured participation, but market volatility, performance variability, and external
              economic factors remain part of financial market environments.
            </p>
            <p className="rg-ds-warn">
              <span className="rg-ds-warn-mark">!</span>
              Participation outcomes remain market-linked and non-guaranteed. Participants should
              review all framework disclosures before participation.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .rg-ds { position: relative; padding: clamp(4rem, 7vw, 6rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .rg-ds-orb { position: absolute; top: 30%; left: 50%; transform: translateX(-50%); width: 700px; height: 240px; pointer-events: none; filter: blur(85px); background: radial-gradient(ellipse, rgba(244,197,66,.1), transparent 70%); }

        .rg-ds-inner { position: relative; z-index: 2; max-width: 1000px; margin: 0 auto; }
        .rg-ds-card { padding: 2.5rem 2rem; border-radius: 16px;
          background: linear-gradient(160deg, rgba(6,19,37,.85), rgba(2,11,30,.95));
          border: 1px solid rgba(244,197,66,.35);
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 28px 60px rgba(2,11,30,.55), 0 0 28px rgba(244,197,66,.08);
        }
        .rg-ds-card header { display: flex; align-items: center; gap: 1.25rem; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px dashed rgba(244,197,66,.22); }
        .rg-ds-icon { display: inline-flex; align-items: center; justify-content: center; width: 56px; height: 56px; border-radius: 50%; flex-shrink: 0; background: linear-gradient(160deg, rgba(244,197,66,.15), rgba(2,11,30,.95)); border: 1px solid rgba(244,197,66,.5); box-shadow: inset 0 0 12px rgba(244,197,66,.15); }

        .rg-ds-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .62rem; letter-spacing: .3em; color: #F4C542; padding: 4px 12px; border: 1px solid rgba(244,197,66,.4); border-radius: 4px; background: rgba(244,197,66,.08); margin-bottom: .65rem; }
        .rg-ds-card h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.5rem, 2.6vw, 2rem); font-weight: 600; color: #FFFFFF; margin: 0; line-height: 1.25; }
        .rg-ds-card h2 em { font-style: italic; color: #D4AF37; }

        .rg-ds-body p { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.85; color: #FFFFFF; font-weight: 300; margin: 0 0 1.25rem; }
        .rg-ds-body p strong { font-weight: 500; color: #FFFFFF; }

        .rg-ds-warn { display: flex; align-items: flex-start; gap: 14px; padding: 1.25rem 1.5rem; margin: 0 !important; border-radius: 10px;
          background: linear-gradient(160deg, rgba(244,197,66,.08), rgba(2,11,30,.6));
          border: 1px solid rgba(244,197,66,.3);
          font-family: 'Cinzel', serif !important; font-size: .8rem !important; font-weight: 600 !important; letter-spacing: .12em; line-height: 1.6 !important; color: #F4C542 !important; text-transform: uppercase;
        }
        .rg-ds-warn-mark { display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; background: rgba(244,197,66,.2); border: 1px solid rgba(244,197,66,.5); color: #F4C542; font-family: 'DM Mono', monospace; font-size: .85rem; flex-shrink: 0; }
      `}</style>
    </section>
  );
}

/* ════════════════ CLOSING + CTA ════════════════ */
function ClosingCTA() {
  const [ref, on] = useReveal();
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    e.currentTarget.style.setProperty("--rgx", `${x}%`);
    e.currentTarget.style.setProperty("--rgy", `${y}%`);
  };

  return (
    <section ref={ref} className="rg-cta">
      <div aria-hidden className="rg-cta-orb-1" />
      <div aria-hidden className="rg-cta-orb-2" />
      <div aria-hidden className="rg-cta-grid" />

      <div className="rg-cta-inner" style={{ animation: on ? "rgFadeUp .9s ease both" : "none", opacity: on ? undefined : 0 }}>
        <span className="rg-cta-eb">CLOSING STATEMENT</span>
        <h2 className="rg-cta-h2"><em>Governance</em> Creates <span className="rg-cta-grad">Confidence.</span></h2>
        <p className="rg-cta-sub">
          At MetaSynexa Capital, trust is built through structure, discipline, and accountability.
          Our risk governance systems are designed to support a stronger operational framework
          where strategic participation is governed by intelligence, discipline, and controlled
          execution.
        </p>
        <p className="rg-cta-quote">
          <em>We believe disciplined systems build sustainable financial ecosystems.</em>
        </p>

        <div className="rg-cta-divider" />

        <h3 className="rg-cta-h3">Explore a Financial Framework Built on <em>Governance.</em></h3>
        <p className="rg-cta-sub2">
          Connect with MetaSynexa Capital to understand how structured governance supports
          disciplined capital participation.
        </p>

        <div className="rg-cta-actions">
          <button className="rg-cta-btn-primary" onMouseMove={onMove}>
            <span aria-hidden className="rg-cta-spot" />
            Request Strategic Consultation
            <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className="rg-cta-btn-ghost">
            View Capital Framework
            <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        .rg-cta { position: relative; padding: clamp(5rem, 9vw, 8rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#020B1E 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .rg-cta-orb-1 { position: absolute; top: -10%; left: -10%; width: 540px; height: 540px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.16), transparent 70%); }
        .rg-cta-orb-2 { position: absolute; bottom: -15%; right: -10%; width: 580px; height: 580px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.15), transparent 70%); }
        .rg-cta-grid { position: absolute; inset: 0; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%);
        }

        .rg-cta-inner { position: relative; z-index: 2; max-width: 920px; margin: 0 auto; text-align: center; }
        .rg-cta-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.5rem; }
        .rg-cta-h2 { font-family: 'Playfair Display', serif; font-size: clamp(2.2rem, 4.6vw, 3.6rem); color: #FFFFFF; line-height: 1.15; margin: 0 0 1.5rem; }
        .rg-cta-h2 em { font-style: italic; color: #D4AF37; }
        .rg-cta-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; font-style: italic; }
        .rg-cta-sub { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; line-height: 1.85; color: #FFFFFF; font-weight: 300; max-width: 760px; margin: 0 auto 1.5rem; }
        .rg-cta-quote { font-family: 'Playfair Display', serif; font-size: clamp(1.2rem, 1.8vw, 1.45rem); line-height: 1.6; color: #FFFFFF; max-width: 700px; margin: 0 auto; }
        .rg-cta-quote em { font-style: italic; }

        .rg-cta-divider { width: 100px; height: 1px; margin: 3rem auto; background: linear-gradient(90deg, transparent, #D4AF37, #00BFFF, transparent); }

        .rg-cta-h3 { font-family: 'Playfair Display', serif; font-size: clamp(1.6rem, 2.6vw, 2rem); font-weight: 600; color: #FFFFFF; margin: 0 0 1rem; line-height: 1.3; }
        .rg-cta-h3 em { font-style: italic; color: #D4AF37; }
        .rg-cta-sub2 { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.75; color: #FFFFFF; font-weight: 300; max-width: 700px; margin: 0 auto 2.5rem; }

        .rg-cta-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
        .rg-cta-btn-primary, .rg-cta-btn-ghost { display: inline-flex; align-items: center; gap: 10px; padding: 16px 32px; border-radius: 6px; font-family: 'Cinzel', serif; font-size: .76rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; cursor: pointer; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease, color .25s ease; border: none; }
        .rg-cta-btn-primary { position: relative; overflow: hidden; background: linear-gradient(135deg, #B8860B 0%, #D4AF37 50%, #F4C542 100%); color: #020B1E; box-shadow: 0 6px 22px rgba(212,175,55,.32); }
        .rg-cta-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(244,197,66,.5), 0 0 22px rgba(0,191,255,.18); }
        .rg-cta-spot { position: absolute; inset: 0; pointer-events: none; opacity: 0; background: radial-gradient(140px circle at var(--rgx,50%) var(--rgy,50%), rgba(240,234,216,.3), transparent 60%); transition: opacity .3s ease; }
        .rg-cta-btn-primary:hover .rg-cta-spot { opacity: 1; }
        .rg-cta-btn-ghost { background: transparent; color: #FFFFFF; border: 1px solid rgba(212,175,55,.4); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
        .rg-cta-btn-ghost:hover { border-color: rgba(0,191,255,.6); transform: translateY(-2px); box-shadow: 0 8px 22px rgba(0,191,255,.2); color: #00BFFF; }
      `}</style>
    </section>
  );
}

/* ════════════════ PAGE ════════════════ */
export default function RiskGovernancePage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <MetaHeader />
      <main>
        <RgHero />
        <RiskPhilosophy />
        <FiveLayerArchitecture />
        <DualIntelligenceRisk />
        <GovernanceStandards />
        <RiskDisclosure />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
