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
function CapitalHero() {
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
    <section className="cp-hero">
      <canvas ref={canvasRef} className="cp-hero-canvas" />
      <div aria-hidden className="cp-hero-grid" />
      <div aria-hidden className="cp-hero-vignette" />
      <div aria-hidden className="cp-hero-orb cp-hero-orb-l" />
      <div aria-hidden className="cp-hero-orb cp-hero-orb-r" />

      <div className="cp-hero-inner">
        <div className="cp-hero-eb" style={{ animation: mounted ? "cpFadeUp .8s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span className="cp-hero-eb-bk">[</span>
          <span className="cp-hero-eb-tx">CAPITAL PLANS · METASYNEXA · CAPITAL</span>
          <span className="cp-hero-eb-bk">]</span>
        </div>

        <h1 className="cp-hero-h1" style={{ animation: mounted ? "cpFadeUp 1s .15s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          Structured <em>Capital</em>
          <br /><span className="cp-hero-grad">Participation Framework.</span>
        </h1>

        <p className="cp-hero-sub" style={{ animation: mounted ? "cpFadeUp 1s .35s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          MetaSynexa Capital offers structured capital participation models designed to support
          disciplined financial engagement across different capital capacities and strategic growth
          objectives. Each framework is built under a structured operational model where capital
          discipline, market intelligence, and controlled risk governance remain central.
        </p>

        <div className="cp-hero-meta" style={{ animation: mounted ? "cpFadeUp 1s .55s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span><i /> Capital Discipline</span>
          <span><i /> Market Intelligence</span>
          <span><i /> Risk Governance</span>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@400;500;600&display=swap');

        @keyframes cpFadeUp { from { opacity:0; transform: translateY(28px); } to { opacity:1; transform: translateY(0); } }
        @keyframes cpGridShift { 0% { background-position: 0 0, 0 0; } 100% { background-position: 60px 60px, 60px 60px; } }
        @keyframes cpPulse { 0%,100% { opacity: .6; } 50% { opacity: 1; } }
        @keyframes cpSpin { to { transform: rotate(360deg); } }
        @keyframes cpPulseDot { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .5; transform: scale(.85); } }

        .cp-hero { position: relative; width: 100%; min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(160deg,#020B1E 0%,#061325 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cp-hero-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }
        .cp-hero-grid { position: absolute; inset: 0; z-index: 1; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%);
          animation: cpGridShift 30s linear infinite;
        }
        .cp-hero-vignette { position: absolute; inset: 0; z-index: 2; pointer-events: none; background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(2,11,30,.05) 0%, rgba(2,11,30,.4) 60%, rgba(2,11,30,.78) 100%); }
        .cp-hero-orb { position: absolute; border-radius: 50%; pointer-events: none; z-index: 1; filter: blur(60px); }
        .cp-hero-orb-l { top: 18%; left: -8%; width: 420px; height: 420px; background: radial-gradient(circle, rgba(212,175,55,.18) 0%, transparent 70%); }
        .cp-hero-orb-r { bottom: 14%; right: -8%; width: 460px; height: 460px; background: radial-gradient(circle, rgba(0,191,255,.16) 0%, transparent 70%); }

        .cp-hero-inner { position: relative; z-index: 4; max-width: 1100px; padding: 0 clamp(1.25rem, 5vw, 4rem); text-align: center; }
        .cp-hero-eb { display: inline-flex; align-items: center; gap: 14px; padding: 8px 18px; margin-bottom: 2rem; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; background: linear-gradient(135deg, rgba(6,19,37,.7), rgba(2,11,30,.78)); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
        .cp-hero-eb-bk { font-family: 'DM Mono', monospace; color: #F4C542; font-size: .85rem; }
        .cp-hero-eb-tx { font-family: 'Cinzel', serif; font-size: .65rem; font-weight: 600; letter-spacing: .32em; color: #ffff; }

        .cp-hero-h1 { font-family: 'Playfair Display', serif; font-weight: 600; font-size: clamp(2.2rem, 5.4vw, 4.5rem); line-height: 1.08; color: #FFFFFF; letter-spacing: -.01em; margin: 0 0 1.75rem; }
        .cp-hero-h1 em { font-style: italic; color:#ffff; }
        .cp-hero-grad { background: linear-gradient(135deg, #B8860B 0%, #D4AF37 35%, #F4C542 65%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; font-style: italic; }
        .cp-hero-sub { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(1.05rem, 1.6vw, 1.28rem); line-height: 1.8; color:#fff; max-width: 820px; margin: 0 auto 2.5rem; }

        .cp-hero-meta { display: inline-flex; gap: 1.75rem; flex-wrap: wrap; justify-content: center; }
        .cp-hero-meta span { display: inline-flex; align-items: center; gap: 8px; font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .26em; text-transform: uppercase; color: #ffff; }
        .cp-hero-meta i { width: 6px; height: 6px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.7); animation: cpPulse 2.4s ease-in-out infinite; }
        .cp-hero-meta span:nth-child(2) i { background: #00BFFF; box-shadow: 0 0 10px rgba(0,191,255,.7); animation-delay: .8s; }
        .cp-hero-meta span:nth-child(3) i { background: #D4AF37; box-shadow: 0 0 10px rgba(212,175,55,.7); animation-delay: 1.6s; }
      `}</style>
    </section>
  );
}

/* ════════════════ PLAN PHILOSOPHY ════════════════ */
function PlanPhilosophy() {
  const [ref, on] = useReveal();
  const principles = [
    { num: "I", k: "Capital Discipline", v: "Structured allocation models designed for strategic participation.", g: "M12 2 L21 7 V17 L12 22 L3 17 V7 Z" },
    { num: "II", k: "Market Intelligence", v: "Human expertise integrated with AI-supported analytical systems.", g: "M3 12 L8 7 L13 12 L21 4 M14 4 H21 V11" },
    { num: "III", k: "Risk Governance", v: "Controlled exposure management under structured internal protocols.", g: "M12 2 L20 6 V14 C20 18 16 21 12 22 C8 21 4 18 4 14 V6 Z M9 12 L11 14 L15 10" },
  ];

  return (
    <section ref={ref} className="cp-pp">
      <div aria-hidden className="cp-pp-orb-1" />
      <div aria-hidden className="cp-pp-orb-2" />

      <div className="cp-pp-inner">
        <div className="cp-pp-eb-wrap" style={{ animation: on ? "cpFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cp-pp-eb-line" />
          <span className="cp-pp-eb-tx">PLAN PHILOSOPHY</span>
          <span className="cp-pp-eb-line" />
        </div>

        <h2 className="cp-pp-h2" style={{ animation: on ? "cpFadeUp .9s .1s ease both" : "none", opacity: on ? undefined : 0 }}>
          Structured Participation. <em>Disciplined Execution.</em>
        </h2>
        <p className="cp-pp-lede" style={{ animation: on ? "cpFadeUp .9s .2s ease both" : "none", opacity: on ? undefined : 0 }}>
          Every capital framework at MetaSynexa Capital is designed around three operational
          principles. All participation models operate under market-linked performance principles
          and structured portfolio frameworks.
        </p>

        <div className="cp-pp-grid">
          {principles.map((p, i) => (
            <article key={p.k} className="cp-pp-card" style={{ animation: on ? `cpFadeUp .9s ${.3 + i * .12}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <span aria-hidden className="cp-pp-cn tl" />
              <span aria-hidden className="cp-pp-cn tr" />
              <span aria-hidden className="cp-pp-cn bl" />
              <span aria-hidden className="cp-pp-cn br" />
              <span className="cp-pp-num">{p.num}</span>

              <div className="cp-pp-glyph-wrap">
                <span aria-hidden className="cp-pp-glyph-ring" />
                <div className="cp-pp-glyph">
                  <svg viewBox="0 0 24 24" fill="none" width="24" height="24">
                    <path d={p.g} stroke="url(#cp-pp-grad)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    <defs><linearGradient id="cp-pp-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F4C542" /><stop offset="100%" stopColor="#00BFFF" /></linearGradient></defs>
                  </svg>
                </div>
              </div>

              <h3>{p.k}</h3>
              <p>{p.v}</p>
              <span aria-hidden className="cp-pp-rule" />
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .cp-pp { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cp-pp-orb-1 { position: absolute; top: -8%; right: -10%; width: 480px; height: 480px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.12), transparent 70%); }
        .cp-pp-orb-2 { position: absolute; bottom: -12%; left: -10%; width: 520px; height: 520px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.13), transparent 72%); }

        .cp-pp-inner { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; }
        .cp-pp-eb-wrap { display: flex; align-items: center; justify-content: center; gap: 14px; margin-bottom: 1.25rem; }
        .cp-pp-eb-line { display: block; width: 60px; height: 1px; background: linear-gradient(90deg, transparent, rgba(212,175,55,.6), transparent); }
        .cp-pp-eb-tx { font-family: 'Cinzel', serif; font-size: .7rem; font-weight: 600; letter-spacing: .34em; color: #FFFFFF; }

        .cp-pp-h2 { text-align: center; font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color: #ffff; line-height: 1.18; margin: 0 0 1.25rem; }
        .cp-pp-h2 em { font-style: italic; color: #ffff; }
        .cp-pp-lede { text-align: center; font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.85; color: #FFFFFF; font-weight: 300; max-width: 780px; margin: 0 auto 3.5rem; }

        .cp-pp-grid { display: grid; gap: 1.75rem; grid-template-columns: 1fr; }
        @media (min-width: 900px) { .cp-pp-grid { grid-template-columns: repeat(3, 1fr); } }

        .cp-pp-card { position: relative; padding: 2.5rem 1.75rem 1.75rem; border-radius: 14px;
          background: linear-gradient(160deg, rgba(6,19,37,.7), rgba(2,11,30,.85));
          border: 1px solid rgba(212,175,55,.22);
          backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 22px 60px rgba(2,11,30,.55), inset 0 1px 0 rgba(240,234,216,.04);
          overflow: hidden;
          transition: border-color .35s ease, transform .4s ease, box-shadow .35s ease;
        }
        .cp-pp-card:hover { border-color: rgba(0,191,255,.55); transform: translateY(-6px); box-shadow: 0 32px 70px rgba(2,11,30,.7), 0 0 32px rgba(0,191,255,.18); }
        .cp-pp-cn { position: absolute; width: 16px; height: 16px; border-color: rgba(212,175,55,.45); transition: border-color .3s ease; }
        .cp-pp-cn.tl { top: 12px; left: 12px; border-top: 1px solid; border-left: 1px solid; }
        .cp-pp-cn.tr { top: 12px; right: 12px; border-top: 1px solid; border-right: 1px solid; }
        .cp-pp-cn.bl { bottom: 12px; left: 12px; border-bottom: 1px solid; border-left: 1px solid; }
        .cp-pp-cn.br { bottom: 12px; right: 12px; border-bottom: 1px solid; border-right: 1px solid; }
        .cp-pp-card:hover .cp-pp-cn { border-color: rgba(0,191,255,.7); }

        .cp-pp-num { position: absolute; top: 16px; right: 22px; font-family: 'Playfair Display', serif; font-style: italic; font-size: 3.4rem; line-height: 1; user-select: none; color: transparent; -webkit-text-stroke: 1px rgba(212,175,55,.28); }

        .cp-pp-glyph-wrap { position: relative; width: 64px; height: 64px; margin-bottom: 1.5rem; }
        .cp-pp-glyph-ring { position: absolute; inset: -4px; border-radius: 50%; background: conic-gradient(from 0deg, transparent, rgba(212,175,55,.7), transparent 60%); mask: radial-gradient(circle, transparent 60%, black 62%); -webkit-mask: radial-gradient(circle, transparent 60%, black 62%); animation: cpSpin 6s linear infinite; }
        .cp-pp-glyph { position: relative; width: 64px; height: 64px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98)); border: 1px solid rgba(212,175,55,.45); }

        .cp-pp-card h3 { font-family: 'Playfair Display', serif; font-size: 1.45rem; font-weight: 600; color: #ffff; margin: 0 0 .85rem; line-height: 1.3; }
        .cp-pp-card p { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; line-height: 1.7; color:#ffff; margin: 0 0 1.5rem; font-weight: 300; }
        .cp-pp-rule { display: block; height: 1px; width: 60px; background: linear-gradient(90deg, #D4AF37, transparent); }
      `}</style>
    </section>
  );
}

/* ════════════════ PLAN CARD (Reusable) ════════════════ */
function PlanCard({ tier, title, subtitle, description, fee, allocation, target, targetNote, cycle, capLabel, capValue, suited, accent, on, delay }) {
  const isPrimary = accent === "gold";
  return (
    <article className={`cp-plan ${isPrimary ? "cp-plan-gold" : "cp-plan-cyan"}`} style={{ animation: on ? `cpFadeUp 1s ${delay}s ease both` : "none", opacity: on ? undefined : 0 }}>
      <header className="cp-plan-head">
        <div className="cp-plan-tier-wrap">
          <span className="cp-plan-tier">{tier}</span>
          {isPrimary ? null : <span className="cp-plan-flag">ADVANCED TIER</span>}
        </div>
        <h3 className="cp-plan-title">{title}</h3>
        <p className="cp-plan-sub">{subtitle}</p>
      </header>

      <p className="cp-plan-desc">{description}</p>

      <div className="cp-plan-stats">
        <div className="cp-plan-stat">
          <span className="cp-plan-stat-label">Portfolio Activation Fee</span>
          <span className="cp-plan-stat-value">{fee}</span>
          <span className="cp-plan-stat-meta">One-Time</span>
        </div>
        <div className="cp-plan-stat">
          <span className="cp-plan-stat-label">Capital Allocation Range</span>
          <span className="cp-plan-stat-value">{allocation}</span>
          <span className="cp-plan-stat-meta">Strategic Range</span>
        </div>
        <div className="cp-plan-stat cp-plan-stat-wide">
          <span className="cp-plan-stat-label">Target Performance Range</span>
          <span className="cp-plan-stat-value">{target}</span>
          <span className="cp-plan-stat-meta">{targetNote}</span>
        </div>
        <div className="cp-plan-stat">
          <span className="cp-plan-stat-label">Participation Cycle</span>
          <span className="cp-plan-stat-value">{cycle}</span>
          <span className="cp-plan-stat-meta">Engagement Window</span>
        </div>
        <div className="cp-plan-stat">
          <span className="cp-plan-stat-label">{capLabel}</span>
          <span className="cp-plan-stat-value">{capValue}</span>
          <span className="cp-plan-stat-meta">Total Payout Cap</span>
        </div>
      </div>

      <footer className="cp-plan-foot">
        <span className="cp-plan-suited-label">BEST SUITED FOR</span>
        <p className="cp-plan-suited-text">{suited}</p>
      </footer>

      <span aria-hidden className="cp-plan-spine" />
    </article>
  );
}

/* ════════════════ PLANS SHOWCASE ════════════════ */
function PlansShowcase() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="cp-ps">
      <div aria-hidden className="cp-ps-orb-1" />
      <div aria-hidden className="cp-ps-orb-2" />
      <div aria-hidden className="cp-ps-grid-bg" />

      <div className="cp-ps-inner">
        <div className="cp-ps-head" style={{ animation: on ? "cpFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cp-ps-eb">PARTICIPATION FRAMEWORKS</span>
          <h2 className="cp-ps-h2">Two structured tiers, <em>one disciplined ecosystem.</em></h2>
        </div>

        <div className="cp-ps-grid">
          <PlanCard
            tier="01 · CORE"
            title="Core Wealth Plan"
            subtitle="Entry-Level Strategic Capital Participation"
            description="The Core Wealth Plan is designed for individuals seeking structured entry-level access to the MetaSynexa Capital portfolio framework. This model supports disciplined capital participation through controlled allocation strategies and structured portfolio management systems."
            fee="USD 25"
            allocation="USD 500 – 2,000"
            target="3% – 4% Monthly"
            targetNote="Market-linked, non-guaranteed"
            cycle="26 Months"
            capLabel="Maximum Capital Growth Limit"
            capValue="Up to 2X Principal"
            suited="Individuals seeking disciplined entry-level portfolio participation."
            accent="gold"
            on={on}
            delay={0.2}
          />
          <PlanCard
            tier="02 · STRATEGIC"
            title="Strategic Wealth Plan"
            subtitle="Advanced Capital Participation Framework"
            description="The Strategic Wealth Plan is designed for growth-oriented capital participants seeking broader portfolio engagement and enhanced strategic market exposure. This framework supports larger capital participation under disciplined portfolio systems with expanded market strategy capabilities."
            fee="USD 50"
            allocation="USD 2,500 – 5,000"
            target="5% – 6% Monthly"
            targetNote="Market-linked, non-guaranteed"
            cycle="18 Months"
            capLabel="Maximum Capital Growth Limit"
            capValue="Up to 2X Principal"
            suited="Growth-oriented capital participants seeking advanced structured participation."
            accent="cyan"
            on={on}
            delay={0.35}
          />
        </div>
      </div>

      <style>{`
        .cp-ps { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cp-ps-orb-1 { position: absolute; top: 5%; left: -10%; width: 540px; height: 540px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.15), transparent 70%); }
        .cp-ps-orb-2 { position: absolute; bottom: 5%; right: -10%; width: 560px; height: 560px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.15), transparent 70%); }
        .cp-ps-grid-bg { position: absolute; inset: 0; pointer-events: none; opacity: .35;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%); -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
        }

        .cp-ps-inner { position: relative; z-index: 2; max-width: 1280px; margin: 0 auto; }
        .cp-ps-head { text-align: center; margin-bottom: 3.5rem; }
        .cp-ps-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #fff; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .cp-ps-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color: #fff; line-height: 1.18; margin: 0; }
        .cp-ps-h2 em { font-style: italic; color: #ffff; }

        .cp-ps-grid { display: grid; gap: 2rem; grid-template-columns: 1fr; align-items: stretch; }
        @media (min-width: 1000px) { .cp-ps-grid { grid-template-columns: 1fr 1fr; } }

        /* PLAN CARD */
        .cp-plan { position: relative; padding: 2.5rem 2rem; border-radius: 18px; display: flex; flex-direction: column;
          background: linear-gradient(160deg, rgba(6,19,37,.85), rgba(2,11,30,.95));
          border: 1px solid rgba(212,175,55,.28);
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 32px 70px rgba(2,11,30,.6), inset 0 1px 0 rgba(240,234,216,.05);
          transition: border-color .3s ease, transform .35s ease, box-shadow .35s ease;
          overflow: hidden;
        }
        .cp-plan-gold { border-color: rgba(212,175,55,.35); }
        .cp-plan-cyan { border-color: rgba(0,191,255,.35); }
        .cp-plan:hover { transform: translateY(-6px); }
        .cp-plan-gold:hover { border-color: rgba(244,197,66,.6); box-shadow: 0 40px 80px rgba(2,11,30,.7), 0 0 36px rgba(244,197,66,.22); }
        .cp-plan-cyan:hover { border-color: rgba(0,191,255,.7); box-shadow: 0 40px 80px rgba(2,11,30,.7), 0 0 36px rgba(0,191,255,.25); }
        .cp-plan-spine { position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: linear-gradient(180deg, transparent, #F4C542, #00BFFF, transparent); opacity: .5; }
        .cp-plan-cyan .cp-plan-spine { background: linear-gradient(180deg, transparent, #00BFFF, #F4C542, transparent); }

        .cp-plan-head { margin-bottom: 1.25rem; }
        .cp-plan-tier-wrap { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; }
        .cp-plan-tier { font-family: 'DM Mono', monospace; font-size: .7rem; letter-spacing: .26em; padding: 5px 12px; border-radius: 4px; }
        .cp-plan-gold .cp-plan-tier { color: #F4C542; background: rgba(244,197,66,.1); border: 1px solid rgba(244,197,66,.4); }
        .cp-plan-cyan .cp-plan-tier { color: #00BFFF; background: rgba(0,191,255,.1); border: 1px solid rgba(0,191,255,.4); }
        .cp-plan-flag { font-family: 'Cinzel', serif; font-size: .55rem; letter-spacing: .26em; color: #fff; padding: 4px 10px; border: 1px solid rgba(0,191,255,.4); border-radius: 4px; background: rgba(0,191,255,.06); }

        .cp-plan-title { font-family: 'Playfair Display', serif; font-size: clamp(1.6rem, 2.4vw, 2rem); font-weight: 600; color: #FFFFFF; margin: 0 0 .35rem; line-height: 1.2; }
        .cp-plan-sub { font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; margin: 0; }
        .cp-plan-gold .cp-plan-sub { color: #FFFFFF; }
        .cp-plan-cyan .cp-plan-sub { color: #00BFFF; }

        .cp-plan-desc { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; line-height: 1.75; color: #FFFFFF; font-weight: 300; margin: 0 0 1.75rem; padding-bottom: 1.75rem; border-bottom: 1px dashed rgba(212,175,55,.18); }

        .cp-plan-stats { display: grid; gap: 1rem; grid-template-columns: 1fr 1fr; margin-bottom: 1.75rem; }
        .cp-plan-stat-wide { grid-column: 1 / -1; }
        .cp-plan-stat { padding: 1.1rem 1.1rem; border-radius: 10px;
          background: linear-gradient(160deg, rgba(6,19,37,.6), rgba(2,11,30,.78));
          border: 1px solid rgba(212,175,55,.16);
          transition: border-color .3s ease, background .3s ease;
        }
        .cp-plan-stat:hover { border-color: rgba(212,175,55,.35); background: linear-gradient(160deg, rgba(6,19,37,.75), rgba(2,11,30,.88)); }
        .cp-plan-cyan .cp-plan-stat:hover { border-color: rgba(0,191,255,.4); }
        .cp-plan-stat-label { display: block; font-family: 'DM Mono', monospace; font-size: .58rem; letter-spacing: .22em; color: #FFFFFF; margin-bottom: .55rem; text-transform: uppercase; }
        .cp-plan-stat-value { display: block; font-family: 'Playfair Display', serif; font-size: clamp(1.05rem, 1.8vw, 1.4rem); font-weight: 600; color: #FFFFFF; line-height: 1.2; margin-bottom: .25rem; }
        .cp-plan-gold .cp-plan-stat-wide .cp-plan-stat-value,
        .cp-plan-gold .cp-plan-stat-value { background: linear-gradient(135deg, #F0EAD8 0%, #F4C542 60%, #D4AF37 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
        .cp-plan-cyan .cp-plan-stat-value { background: linear-gradient(135deg, #F0EAD8 0%, #00BFFF 60%, #1E90FF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
        .cp-plan-stat-meta { display: block; font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: .82rem; color: #FFFFFF; }

        .cp-plan-foot { margin-top: auto; padding-top: 1.25rem; border-top: 1px dashed rgba(212,175,55,.18); }
        .cp-plan-suited-label { display: block; font-family: 'DM Mono', monospace; font-size: .58rem; letter-spacing: .26em; color: #FFFFFF; margin-bottom: .55rem; }
        .cp-plan-cyan .cp-plan-suited-label { color: #FFFFFF; }
        .cp-plan-suited-text { font-family: 'Cormorant Garamond', serif; font-size: 1.02rem; line-height: 1.55; color: #FFFFFF; font-weight: 300; font-style: italic; margin: 0; }
      `}</style>
    </section>
  );
}

/* ════════════════ COMPARISON ════════════════ */
function PlanComparison() {
  const [ref, on] = useReveal();
  const core = ["Lower capital entry", "Longer participation cycle", "Structured entry-level access", "Controlled strategic participation"];
  const strategic = ["Higher capital participation", "Shorter strategic cycle", "Broader portfolio exposure", "Growth-focused participation framework"];

  return (
    <section ref={ref} className="cp-cm">
      <div aria-hidden className="cp-cm-orb" />

      <div className="cp-cm-inner">
        <div className="cp-cm-head" style={{ animation: on ? "cpFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cp-cm-eb">PLAN COMPARISON</span>
          <h2 className="cp-cm-h2">Compare <em>Participation Frameworks.</em></h2>
        </div>

        <div className="cp-cm-grid">
          <article className="cp-cm-card cp-cm-card-gold" style={{ animation: on ? "cpFadeUp .9s .2s ease both" : "none", opacity: on ? undefined : 0 }}>
            <header>
              <span className="cp-cm-card-tag">CORE WEALTH PLAN</span>
              <span className="cp-cm-dot" />
            </header>
            <ul>
              {core.map((c) => (<li key={c}><span className="cp-cm-li-dot" /> {c}</li>))}
            </ul>
          </article>

          <div aria-hidden className="cp-cm-bridge"><span /><span className="cp-cm-bridge-vs">VS</span><span /></div>

          <article className="cp-cm-card cp-cm-card-cyan" style={{ animation: on ? "cpFadeUp .9s .35s ease both" : "none", opacity: on ? undefined : 0 }}>
            <header>
              <span className="cp-cm-card-tag">STRATEGIC WEALTH PLAN</span>
              <span className="cp-cm-dot" />
            </header>
            <ul>
              {strategic.map((s) => (<li key={s}><span className="cp-cm-li-dot" /> {s}</li>))}
            </ul>
          </article>
        </div>
      </div>

      <style>{`
        .cp-cm { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cp-cm-orb { position: absolute; top: 25%; left: 50%; transform: translateX(-50%); width: 800px; height: 280px; pointer-events: none; filter: blur(85px); background: radial-gradient(ellipse, rgba(0,191,255,.13), transparent 70%); }

        .cp-cm-inner { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; }
        .cp-cm-head { text-align: center; margin-bottom: 3.5rem; }
        .cp-cm-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #FFFFFF; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .cp-cm-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color: #FFFFFF; line-height: 1.18; margin: 0; }
        .cp-cm-h2 em { font-style: italic; color: #D4AF37; }

        .cp-cm-grid { display: grid; gap: 2rem; grid-template-columns: 1fr; align-items: stretch; }
        @media (min-width: 1000px) { .cp-cm-grid { grid-template-columns: 1fr auto 1fr; gap: 1.5rem; } }

        .cp-cm-card { padding: 2rem 1.85rem; border-radius: 14px;
          background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.92));
          backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 26px 60px rgba(2,11,30,.55);
          transition: border-color .3s ease, transform .35s ease, box-shadow .35s ease;
        }
        .cp-cm-card-gold { border: 1px solid rgba(212,175,55,.35); }
        .cp-cm-card-cyan { border: 1px solid rgba(0,191,255,.35); }
        .cp-cm-card-gold:hover { border-color: rgba(244,197,66,.6); transform: translateY(-4px); box-shadow: 0 32px 70px rgba(2,11,30,.7), 0 0 28px rgba(244,197,66,.18); }
        .cp-cm-card-cyan:hover { border-color: rgba(0,191,255,.7); transform: translateY(-4px); box-shadow: 0 32px 70px rgba(2,11,30,.7), 0 0 28px rgba(0,191,255,.22); }

        .cp-cm-card header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px dashed rgba(212,175,55,.2); }
        .cp-cm-card-tag { font-family: 'Cinzel', serif; font-size: .8rem; font-weight: 600; letter-spacing: .22em; }
        .cp-cm-card-gold .cp-cm-card-tag { color: #F4C542; }
        .cp-cm-card-cyan .cp-cm-card-tag { color: #00BFFF; }
        .cp-cm-dot { width: 8px; height: 8px; border-radius: 50%; animation: cpPulseDot 2s ease-in-out infinite; }
        .cp-cm-card-gold .cp-cm-dot { background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.7); }
        .cp-cm-card-cyan .cp-cm-dot { background: #00BFFF; box-shadow: 0 0 10px rgba(0,191,255,.7); }

        .cp-cm-card ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 1rem; }
        .cp-cm-card li { display: flex; align-items: center; gap: 12px; font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.5; color: #FFFFFF; font-weight: 400; }
        .cp-cm-li-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
        .cp-cm-card-gold .cp-cm-li-dot { background: #F4C542; box-shadow: 0 0 6px rgba(244,197,66,.6); }
        .cp-cm-card-cyan .cp-cm-li-dot { background: #00BFFF; box-shadow: 0 0 6px rgba(0,191,255,.6); }

        .cp-cm-bridge { display: none; flex-direction: column; align-items: center; gap: 8px; }
        @media (min-width: 1000px) { .cp-cm-bridge { display: flex; justify-content: center; } }
        .cp-cm-bridge span:first-child, .cp-cm-bridge span:last-child { width: 1px; flex: 1; background: linear-gradient(180deg, transparent, rgba(212,175,55,.5), rgba(0,191,255,.5), transparent); }
        .cp-cm-bridge-vs { font-family: 'Cinzel', serif; font-size: .7rem; font-weight: 600; letter-spacing: .26em; padding: 10px 14px; border-radius: 999px; background: linear-gradient(135deg, rgba(6,19,37,.95), rgba(2,11,30,.98)); border: 1px solid rgba(212,175,55,.4); color: #F4C542; }
      `}</style>
    </section>
  );
}

/* ════════════════ PARTICIPATION STANDARDS ════════════════ */
function ParticipationStandards() {
  const [ref, on] = useReveal();
  const standards = [
    "Value structured financial systems",
    "Understand market-linked performance frameworks",
    "Prefer disciplined portfolio participation",
    "Seek long-term strategic financial growth",
    "Value governed risk frameworks",
  ];

  return (
    <section ref={ref} className="cp-pa">
      <div aria-hidden className="cp-pa-orb" />

      <div className="cp-pa-inner">
        <div className="cp-pa-head">
          <div style={{ animation: on ? "cpFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
            <span className="cp-pa-eb">PARTICIPATION STANDARDS</span>
            <h2 className="cp-pa-h2">Who Can <em>Participate.</em></h2>
          </div>
          <p className="cp-pa-lede" style={{ animation: on ? "cpFadeUp .8s .15s ease both" : "none", opacity: on ? undefined : 0 }}>
            MetaSynexa Capital participation is designed for individuals who align with disciplined
            financial frameworks. Participation remains subject to internal verification and
            framework eligibility standards.
          </p>
        </div>

        <div className="cp-pa-list">
          {standards.map((s, i) => (
            <div key={s} className="cp-pa-row" style={{ animation: on ? `cpFadeUp .8s ${.2 + i * .08}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <span className="cp-pa-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="cp-pa-bar" />
              <span className="cp-pa-text">{s}</span>
              <span className="cp-pa-check">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4 10-12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .cp-pa { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cp-pa-orb { position: absolute; top: 20%; right: -10%; width: 520px; height: 520px; border-radius: 50%; filter: blur(75px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.13), transparent 70%); }

        .cp-pa-inner { position: relative; z-index: 2; max-width: 1100px; margin: 0 auto; }
        .cp-pa-head { display: grid; gap: 2.5rem; margin-bottom: 3rem; align-items: end; }
        @media (min-width: 900px) { .cp-pa-head { grid-template-columns: 1.1fr 1fr; } }

        .cp-pa-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #FFFFFF; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .cp-pa-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color: #FFFFFF; line-height: 1.18; margin: 0; }
        .cp-pa-h2 em { font-style: italic; color: #D4AF37; }
        .cp-pa-lede { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.85; color: #FFFFFF; font-weight: 300; margin: 0; }

        .cp-pa-list { display: grid; gap: .65rem; }
        .cp-pa-row { display: grid; grid-template-columns: 36px 1px 1fr auto; align-items: center; gap: 1rem; padding: 1.1rem 1.5rem;
          background: linear-gradient(160deg, rgba(6,19,37,.55), rgba(2,11,30,.78));
          border: 1px solid rgba(212,175,55,.18); border-radius: 10px;
          transition: border-color .3s ease, transform .3s ease, background .3s ease;
        }
        .cp-pa-row:hover { border-color: rgba(0,191,255,.5); transform: translateX(6px); background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.92)); }
        .cp-pa-num { font-family: 'DM Mono', monospace; font-size: .72rem; letter-spacing: .14em; color: #F4C542; }
        .cp-pa-bar { width: 1px; height: 22px; background: linear-gradient(180deg, rgba(212,175,55,.6), rgba(0,191,255,.3)); }
        .cp-pa-text { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.5; color: #FFFFFF; font-weight: 400; }
        .cp-pa-check { color: #F4C542; display: inline-flex; transition: color .3s ease; }
        .cp-pa-row:hover .cp-pa-check { color: #00BFFF; }
      `}</style>
    </section>
  );
}

/* ════════════════ DISCLOSURE ════════════════ */
function ImportantDisclosure() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="cp-ds">
      <div aria-hidden className="cp-ds-orb" />

      <div className="cp-ds-inner" style={{ animation: on ? "cpFadeUp .9s ease both" : "none", opacity: on ? undefined : 0 }}>
        <div className="cp-ds-card">
          <header>
            <div className="cp-ds-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#F4C542" strokeWidth="1.5" />
                <path d="M12 7v6M12 17h.01" stroke="#F4C542" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <span className="cp-ds-eb">IMPORTANT DISCLOSURE</span>
              <h2>Performance Is <em>Market-Linked.</em></h2>
            </div>
          </header>

          <div className="cp-ds-body">
            <p>
              All participation models operate under <strong>market-linked performance principles.</strong>
              Target performance ranges are based on strategic operational models and market
              participation frameworks, but actual performance outcomes may vary depending on
              market conditions, operational execution, and broader financial environments.
            </p>
            <p className="cp-ds-warn">
              <span className="cp-ds-warn-mark">!</span>
              MetaSynexa Capital does not guarantee fixed returns or assured financial outcomes.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .cp-ds { position: relative; padding: clamp(4rem, 7vw, 6rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cp-ds-orb { position: absolute; top: 30%; left: 50%; transform: translateX(-50%); width: 700px; height: 240px; pointer-events: none; filter: blur(85px); background: radial-gradient(ellipse, rgba(212,175,55,.1), transparent 70%); }

        .cp-ds-inner { position: relative; z-index: 2; max-width: 1000px; margin: 0 auto; }
        .cp-ds-card { padding: 2.5rem 2rem; border-radius: 16px;
          background: linear-gradient(160deg, rgba(6,19,37,.85), rgba(2,11,30,.95));
          border: 1px solid rgba(212,175,55,.35);
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 28px 60px rgba(2,11,30,.55), 0 0 28px rgba(244,197,66,.08);
        }
        .cp-ds-card header { display: flex; align-items: center; gap: 1.25rem; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px dashed rgba(212,175,55,.22); }
        .cp-ds-icon { display: inline-flex; align-items: center; justify-content: center; width: 56px; height: 56px; border-radius: 50%; flex-shrink: 0; background: linear-gradient(160deg, rgba(244,197,66,.15), rgba(2,11,30,.95)); border: 1px solid rgba(244,197,66,.5); box-shadow: inset 0 0 12px rgba(244,197,66,.15); }

        .cp-ds-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .62rem; letter-spacing: .3em; color: #F4C542; padding: 4px 12px; border: 1px solid rgba(244,197,66,.4); border-radius: 4px; background: rgba(244,197,66,.08); margin-bottom: .65rem; }
        .cp-ds-card h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.5rem, 2.6vw, 2rem); font-weight: 600; color: #FFFFFF; margin: 0; line-height: 1.25; }
        .cp-ds-card h2 em { font-style: italic; color: #D4AF37; }

        .cp-ds-body p { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.85; color: #FFFFFF; font-weight: 300; margin: 0 0 1.25rem; }
        .cp-ds-body p strong { font-weight: 500; color: #FFFFFF; }

        .cp-ds-warn { display: flex; align-items: flex-start; gap: 14px; padding: 1.25rem 1.5rem; margin: 0; border-radius: 10px;
          background: linear-gradient(160deg, rgba(244,197,66,.08), rgba(2,11,30,.6));
          border: 1px solid rgba(244,197,66,.3);
          font-family: 'Cinzel', serif !important; font-size: .82rem !important; font-weight: 600 !important; letter-spacing: .14em; line-height: 1.6 !important; color: #F4C542 !important; text-transform: uppercase;
        }
        .cp-ds-warn-mark { display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; background: rgba(244,197,66,.2); border: 1px solid rgba(244,197,66,.5); color: #F4C542; font-family: 'DM Mono', monospace; font-size: .85rem; flex-shrink: 0; }
      `}</style>
    </section>
  );
}

/* ════════════════ CTA ════════════════ */
function CapitalCTA() {
  const [ref, on] = useReveal();
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    e.currentTarget.style.setProperty("--cpx", `${x}%`);
    e.currentTarget.style.setProperty("--cpy", `${y}%`);
  };

  return (
    <section ref={ref} className="cp-cta">
      <div aria-hidden className="cp-cta-orb-1" />
      <div aria-hidden className="cp-cta-orb-2" />
      <div aria-hidden className="cp-cta-grid" />

      <div className="cp-cta-inner" style={{ animation: on ? "cpFadeUp .9s ease both" : "none", opacity: on ? undefined : 0 }}>
        <span className="cp-cta-eb">CALL TO ACTION</span>
        <h2 className="cp-cta-h2">Explore <em>Structured</em> <span className="cp-cta-grad">Capital Participation.</span></h2>
        <p className="cp-cta-sub">
          Choose a participation framework aligned with your financial objectives and become part
          of a disciplined private capital ecosystem built for structured market participation.
        </p>

        <div className="cp-cta-actions">
          <button className="cp-cta-btn-primary" onMouseMove={onMove}>
            <span aria-hidden className="cp-cta-spot" />
            Become a Capital Member
            <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className="cp-cta-btn-ghost">
            Speak to Our Team
            <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        .cp-cta { position: relative; padding: clamp(5rem, 9vw, 8rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#020B1E 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cp-cta-orb-1 { position: absolute; top: -10%; left: -10%; width: 540px; height: 540px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.16), transparent 70%); }
        .cp-cta-orb-2 { position: absolute; bottom: -15%; right: -10%; width: 580px; height: 580px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.15), transparent 70%); }
        .cp-cta-grid { position: absolute; inset: 0; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%);
        }

        .cp-cta-inner { position: relative; z-index: 2; max-width: 920px; margin: 0 auto; text-align: center; }
        .cp-cta-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #FFFFFF; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.5rem; }
        .cp-cta-h2 { font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4.4vw, 3.4rem); color: #FFFFFF; line-height: 1.16; margin: 0 0 1.5rem; }
        .cp-cta-h2 em { font-style: italic; color: #D4AF37; }
        .cp-cta-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; font-style: italic; }
        .cp-cta-sub { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; line-height: 1.85; color: #FFFFFF; font-weight: 300; max-width: 760px; margin: 0 auto 2.5rem; }

        .cp-cta-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
        .cp-cta-btn-primary, .cp-cta-btn-ghost { display: inline-flex; align-items: center; gap: 10px; padding: 16px 32px; border-radius: 6px; font-family: 'Cinzel', serif; font-size: .76rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; cursor: pointer; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease, color .25s ease; border: none; }
        .cp-cta-btn-primary { position: relative; overflow: hidden; background: linear-gradient(135deg, #B8860B 0%, #D4AF37 50%, #F4C542 100%); color: #020B1E; box-shadow: 0 6px 22px rgba(212,175,55,.32); }
        .cp-cta-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(244,197,66,.5), 0 0 22px rgba(0,191,255,.18); }
        .cp-cta-spot { position: absolute; inset: 0; pointer-events: none; opacity: 0; background: radial-gradient(140px circle at var(--cpx,50%) var(--cpy,50%), rgba(240,234,216,.3), transparent 60%); transition: opacity .3s ease; }
        .cp-cta-btn-primary:hover .cp-cta-spot { opacity: 1; }
        .cp-cta-btn-ghost { background: transparent; color: #FFFFFF; border: 1px solid rgba(212,175,55,.4); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
        .cp-cta-btn-ghost:hover { border-color: rgba(0,191,255,.6); transform: translateY(-2px); box-shadow: 0 8px 22px rgba(0,191,255,.2); color: #00BFFF; }
      `}</style>
    </section>
  );
}

/* ════════════════ PAGE ════════════════ */
export default function CapitalPlans() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <MetaHeader />
      <main>
        <CapitalHero />
        <PlanPhilosophy />
        <PlansShowcase />
        <PlanComparison />
        <ParticipationStandards />
        <ImportantDisclosure />
        <CapitalCTA />
      </main>
      <Footer />
    </>
  );
}
