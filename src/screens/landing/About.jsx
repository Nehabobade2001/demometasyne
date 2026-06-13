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
function AboutHero() {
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
    const N = 80;
    const parts = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.6 + 0.4, g: Math.random() > 0.5,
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
    <section className="ab-hero">
      <canvas ref={canvasRef} className="ab-hero-canvas" />
      <div aria-hidden className="ab-hero-grid" />
      <div aria-hidden className="ab-hero-vignette" />
      <div aria-hidden className="ab-hero-orb ab-hero-orb-l" />
      <div aria-hidden className="ab-hero-orb ab-hero-orb-r" />

      <div className="ab-hero-inner">
        <div className="ab-hero-eb" style={{ animation: mounted ? "abFadeUp .8s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span className="ab-hero-eb-bk">[</span>
          <span className="ab-hero-eb-tx">ABOUT · METASYNEXA · CAPITAL</span>
          <span className="ab-hero-eb-bk">]</span>
        </div>

        <h1 className="ab-hero-h1" style={{ animation: mounted ? "abFadeUp 1s .15s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          Building the Future of
          <br /><em>Private</em> <span className="ab-hero-grad">Capital Intelligence.</span>
        </h1>

        <p className="ab-hero-sub" style={{ animation: mounted ? "abFadeUp 1s .35s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          MetaSynexa Capital is a private portfolio intelligence framework developed to create
          a more structured, disciplined, and strategically governed ecosystem for modern capital
          participation. Built on a hybrid operational architecture, it integrates physical trading
          expertise, artificial intelligence, and corporate growth systems into one unified
          financial framework.
        </p>

        <div className="ab-hero-meta" style={{ animation: mounted ? "abFadeUp 1s .55s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span><i /> India · Dubai Operations</span>
          <span><i /> Hybrid Architecture</span>
          <span><i /> Limited-Capacity Framework</span>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@400;500;600&display=swap');

        @keyframes abFadeUp { from { opacity:0; transform: translateY(28px); } to { opacity:1; transform: translateY(0); } }
        @keyframes abGridShift { 0% { background-position: 0 0, 0 0; } 100% { background-position: 60px 60px, 60px 60px; } }
        @keyframes abPulse { 0%,100% { opacity: .6; } 50% { opacity: 1; } }
        @keyframes abSpin { to { transform: rotate(360deg); } }
        @keyframes abPulseDot { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .5; transform: scale(.85); } }

        .ab-hero { position: relative; width: 100%; min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(160deg,#020B1E 0%,#061325 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ab-hero-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }
        .ab-hero-grid { position: absolute; inset: 0; z-index: 1; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%);
          animation: abGridShift 30s linear infinite;
        }
        .ab-hero-vignette { position: absolute; inset: 0; z-index: 2; pointer-events: none; background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(2,11,30,.05) 0%, rgba(2,11,30,.4) 60%, rgba(2,11,30,.78) 100%); }
        .ab-hero-orb { position: absolute; border-radius: 50%; pointer-events: none; z-index: 1; filter: blur(60px); }
        .ab-hero-orb-l { top: 18%; left: -8%; width: 420px; height: 420px; background: radial-gradient(circle, rgba(212,175,55,.18) 0%, transparent 70%); }
        .ab-hero-orb-r { bottom: 14%; right: -8%; width: 460px; height: 460px; background: radial-gradient(circle, rgba(0,191,255,.16) 0%, transparent 70%); }

        .ab-hero-inner { position: relative; z-index: 4; max-width: 1100px; padding: 0 clamp(1.25rem, 5vw, 4rem); text-align: center; }
        .ab-hero-eb { display: inline-flex; align-items: center; gap: 14px; padding: 8px 18px; margin-bottom: 2rem; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; background: linear-gradient(135deg, rgba(6,19,37,.7), rgba(2,11,30,.78)); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
        .ab-hero-eb-bk { font-family: 'DM Mono', monospace; color: #F4C542; font-size: .85rem; }
        .ab-hero-eb-tx { font-family: 'Cinzel', serif; font-size: .65rem; font-weight: 600; letter-spacing: .32em; color: #C0C0C0; }

        .ab-hero-h1 { font-family: 'Playfair Display', serif; font-weight: 600; font-size: clamp(2.4rem, 6vw, 5rem); line-height: 1.04; color: #F0EAD8; letter-spacing: -.01em; margin: 0 0 1.75rem; }
        .ab-hero-h1 em { font-style: italic; color: rgba(240,234,216,.78); }
        .ab-hero-grad { background: linear-gradient(135deg, #B8860B 0%, #D4AF37 35%, #F4C542 65%, #D4AF37 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; font-style: italic; }
        .ab-hero-sub { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(1.05rem, 1.6vw, 1.32rem); line-height: 1.75; color: rgba(240,234,216,.65); max-width: 820px; margin: 0 auto 2.5rem; }

        .ab-hero-meta { display: inline-flex; gap: 1.75rem; flex-wrap: wrap; justify-content: center; }
        .ab-hero-meta span { display: inline-flex; align-items: center; gap: 8px; font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .26em; text-transform: uppercase; color: #C0C0C0; }
        .ab-hero-meta i { width: 6px; height: 6px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.7); animation: abPulse 2.4s ease-in-out infinite; }
        .ab-hero-meta span:nth-child(2) i { background: #00BFFF; box-shadow: 0 0 10px rgba(0,191,255,.7); animation-delay: .8s; }
        .ab-hero-meta span:nth-child(3) i { background: #D4AF37; box-shadow: 0 0 10px rgba(212,175,55,.7); animation-delay: 1.6s; }
      `}</style>
    </section>
  );
}

/* ════════════════ WHO WE ARE ════════════════ */
function WhoWeAre() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="ab-ww">
      <div aria-hidden className="ab-ww-orb-1" />
      <div aria-hidden className="ab-ww-orb-2" />

      <div className="ab-ww-inner">
        <div className="ab-ww-grid">
          <div className="ab-ww-side" style={{ animation: on ? "abFadeUp .9s ease both" : "none", opacity: on ? undefined : 0 }}>
            <span className="ab-ww-eb">WHO WE ARE</span>
            <h2 className="ab-ww-h2">A Private Financial <em>Intelligence Ecosystem</em></h2>
            <span aria-hidden className="ab-ww-rule" />
          </div>

          <div className="ab-ww-body" style={{ animation: on ? "abFadeUp .9s .15s ease both" : "none", opacity: on ? undefined : 0 }}>
            <p>
              MetaSynexa Capital operates as a <strong>premium private portfolio management framework</strong> structured around strategic capital discipline, risk-governed market participation, and performance-focused financial systems.
            </p>
            <p>
              Our framework is intentionally designed for limited-capacity participation to maintain operational control, portfolio quality, and disciplined execution standards.
            </p>
            <p>
              By limiting participation to a selected ecosystem of <em>Capital Members</em>, we maintain strategic flexibility, stronger operational oversight, and focused financial management.
            </p>

            <div className="ab-ww-tags">
              <span>STRATEGIC CAPITAL DISCIPLINE</span>
              <span>RISK-GOVERNED PARTICIPATION</span>
              <span>PERFORMANCE-FOCUSED SYSTEMS</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ab-ww { position: relative; padding: clamp(2.5rem, 5vw, 4rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ab-ww-orb-1 { position: absolute; top: -10%; left: -8%; width: 480px; height: 480px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.13), transparent 70%); }
        .ab-ww-orb-2 { position: absolute; bottom: -10%; right: -8%; width: 500px; height: 500px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.13), transparent 70%); }

        .ab-ww-inner { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; }
        .ab-ww-grid { display: grid; gap: 3rem; grid-template-columns: 1fr; }
        @media (min-width: 900px) { .ab-ww-grid { grid-template-columns: 1fr 1.4fr; gap: 4rem; align-items: start; } }

        .ab-ww-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .ab-ww-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.4vw, 2.8rem); color: #F0EAD8; line-height: 1.18; margin: 0 0 1.5rem; }
        .ab-ww-h2 em { font-style: italic; color: #D4AF37; }
        .ab-ww-rule { display: block; height: 1px; width: 100px; background: linear-gradient(90deg, #D4AF37, #00BFFF, transparent); }

        .ab-ww-body p { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; line-height: 1.85; color: rgba(240,234,216,.66); font-weight: 300; margin: 0 0 1.25rem; }
        .ab-ww-body p strong { font-weight: 500; color: #F0EAD8; }
        .ab-ww-body p em { font-style: italic; color: #F4C542; }

        .ab-ww-tags { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 2rem; padding-top: 1.5rem; border-top: 1px dashed rgba(212,175,55,.18); }
        .ab-ww-tags span { display: inline-flex; align-items: center; padding: 6px 14px; border-radius: 4px; background: rgba(6,19,37,.6); border: 1px solid rgba(212,175,55,.22); font-family: 'DM Mono', monospace; font-size: .58rem; letter-spacing: .22em; color: #C0C0C0; }
      `}</style>
    </section>
  );
}

/* ════════════════ FOUNDATION — 3 PILLARS ════════════════ */
function Foundation() {
  const [ref, on] = useReveal();
  const pillars = [
    { num: "I", title: "Portfolio Management System", body: "A structured portfolio framework designed to support strategic capital allocation and disciplined financial participation." },
    { num: "II", title: "Dual Intelligence Trading Architecture", body: "A hybrid execution model combining professional market expertise with artificial intelligence-driven market intelligence." },
    { num: "III", title: "Corporate Growth Ecosystem", body: "A structured business development and leadership framework designed for professional growth and long-term corporate expansion." },
  ];

  return (
    <section ref={ref} className="ab-pi">
      <div aria-hidden className="ab-pi-orb ab-pi-orb-1" />
      <div aria-hidden className="ab-pi-orb ab-pi-orb-2" />

      <div className="ab-pi-inner">
        <div className="ab-pi-eb-wrap" style={{ animation: on ? "abFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="ab-pi-eb-line" />
          <span className="ab-pi-eb-tx">OUR FOUNDATION</span>
          <span className="ab-pi-eb-line" />
        </div>

        <h2 className="ab-pi-h2" style={{ animation: on ? "abFadeUp .9s .1s ease both" : "none", opacity: on ? undefined : 0 }}>
          Built on <em>Three Strategic Pillars.</em>
        </h2>

        <div className="ab-pi-grid">
          {pillars.map((p, i) => (
            <article key={p.title} className="ab-pi-card" style={{ animation: on ? `abFadeUp .9s ${.25 + i * .12}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <span aria-hidden className="ab-pi-cn tl" />
              <span aria-hidden className="ab-pi-cn tr" />
              <span aria-hidden className="ab-pi-cn bl" />
              <span aria-hidden className="ab-pi-cn br" />

              <span className="ab-pi-num">{p.num}</span>

              <div className="ab-pi-glyph-wrap">
                <span aria-hidden className="ab-pi-glyph-ring" />
                <div className="ab-pi-glyph">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2 L21 7 V17 L12 22 L3 17 V7 Z" stroke="url(#ab-pi-grad)" strokeWidth="1.4" />
                    <circle cx="12" cy="12" r="3" stroke="url(#ab-pi-grad)" strokeWidth="1.2" />
                    <defs><linearGradient id="ab-pi-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F4C542" /><stop offset="100%" stopColor="#00BFFF" /></linearGradient></defs>
                  </svg>
                </div>
              </div>

              <h3 className="ab-pi-title">{p.title}</h3>
              <p className="ab-pi-body">{p.body}</p>
              <span aria-hidden className="ab-pi-rule" />
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .ab-pi { position: relative; padding: clamp(2.5rem, 5vw, 4rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ab-pi-orb { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(8px); }
        .ab-pi-orb-1 { top: -8%; right: -10%; width: 480px; height: 480px; background: radial-gradient(circle, rgba(212,175,55,.12), transparent 70%); }
        .ab-pi-orb-2 { bottom: -12%; left: -10%; width: 520px; height: 520px; background: radial-gradient(circle, rgba(0,191,255,.13), transparent 72%); }

        .ab-pi-inner { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; }
        .ab-pi-eb-wrap { display: flex; align-items: center; justify-content: center; gap: 14px; margin-bottom: 1.25rem; }
        .ab-pi-eb-line { display: block; width: 60px; height: 1px; background: linear-gradient(90deg, transparent, rgba(212,175,55,.6), transparent); }
        .ab-pi-eb-tx { font-family: 'Cinzel', serif; font-size: .7rem; font-weight: 600; letter-spacing: .34em; color: #C9A84C; }

        .ab-pi-h2 { text-align: center; font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.8vw, 3rem); color: #F0EAD8; line-height: 1.18; margin: 0 0 3.5rem; }
        .ab-pi-h2 em { font-style: italic; color: #D4AF37; }

        .ab-pi-grid { display: grid; gap: 1.75rem; grid-template-columns: 1fr; }
        @media (min-width: 900px) { .ab-pi-grid { grid-template-columns: repeat(3, 1fr); } }

        .ab-pi-card { position: relative; padding: 2.5rem 1.75rem 1.75rem; border-radius: 14px;
          background: linear-gradient(160deg, rgba(6,19,37,.7), rgba(2,11,30,.85));
          border: 1px solid rgba(212,175,55,.22);
          backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 22px 60px rgba(2,11,30,.55), inset 0 1px 0 rgba(240,234,216,.04);
          overflow: hidden;
          transition: border-color .35s ease, transform .4s ease, box-shadow .35s ease;
        }
        .ab-pi-card:hover { border-color: rgba(0,191,255,.55); transform: translateY(-6px); box-shadow: 0 32px 70px rgba(2,11,30,.7), 0 0 32px rgba(0,191,255,.18); }
        .ab-pi-cn { position: absolute; width: 16px; height: 16px; border-color: rgba(212,175,55,.45); transition: border-color .3s ease; }
        .ab-pi-cn.tl { top: 12px; left: 12px; border-top: 1px solid; border-left: 1px solid; }
        .ab-pi-cn.tr { top: 12px; right: 12px; border-top: 1px solid; border-right: 1px solid; }
        .ab-pi-cn.bl { bottom: 12px; left: 12px; border-bottom: 1px solid; border-left: 1px solid; }
        .ab-pi-cn.br { bottom: 12px; right: 12px; border-bottom: 1px solid; border-right: 1px solid; }
        .ab-pi-card:hover .ab-pi-cn { border-color: rgba(0,191,255,.7); }

        .ab-pi-num { position: absolute; top: 16px; right: 22px; font-family: 'Playfair Display', serif; font-style: italic; font-size: 3.4rem; line-height: 1; user-select: none; color: transparent; -webkit-text-stroke: 1px rgba(212,175,55,.28); }

        .ab-pi-glyph-wrap { position: relative; width: 64px; height: 64px; margin-bottom: 1.5rem; }
        .ab-pi-glyph-ring { position: absolute; inset: -4px; border-radius: 50%; background: conic-gradient(from 0deg, transparent, rgba(212,175,55,.7), transparent 60%); mask: radial-gradient(circle, transparent 60%, black 62%); -webkit-mask: radial-gradient(circle, transparent 60%, black 62%); animation: abSpin 6s linear infinite; }
        .ab-pi-glyph { position: relative; width: 64px; height: 64px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98)); border: 1px solid rgba(212,175,55,.45); }

        .ab-pi-title { font-family: 'Playfair Display', serif; font-size: 1.4rem; font-weight: 600; color: #F0EAD8; margin: 0 0 .85rem; line-height: 1.3; }
        .ab-pi-body { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; line-height: 1.7; color: rgba(240,234,216,.62); margin: 0 0 1.5rem; font-weight: 300; }
        .ab-pi-rule { display: block; height: 1px; width: 60px; background: linear-gradient(90deg, #D4AF37, transparent); }
      `}</style>
    </section>
  );
}

/* ════════════════ PHILOSOPHY — Discipline Before Opportunity ════════════════ */
function Philosophy() {
  const [ref, on] = useReveal();
  const principles = [
    "Strategic decision-making",
    "Risk-first execution",
    "Structured capital deployment",
    "Human-supervised market intelligence",
    "Performance-focused participation",
  ];

  return (
    <section ref={ref} className="ab-ph">
      <div aria-hidden className="ab-ph-orb" />
      <div aria-hidden className="ab-ph-grid-bg" />

      <div className="ab-ph-inner">
        <div className="ab-ph-head" style={{ animation: on ? "abFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="ab-ph-eb">OUR OPERATING PHILOSOPHY</span>
          <h2 className="ab-ph-h2">Discipline Before <em>Opportunity.</em></h2>
          <p className="ab-ph-lede">
            At MetaSynexa Capital, we believe financial growth should never come before capital
            discipline. Every operational decision, portfolio movement, and market participation
            framework is designed around a disciplined strategic process where capital
            preservation remains central to long-term sustainability.
          </p>
        </div>

        <div className="ab-ph-list">
          {principles.map((p, i) => (
            <div key={p} className="ab-ph-row" style={{ animation: on ? `abFadeUp .8s ${.2 + i * .08}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <span className="ab-ph-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="ab-ph-bar" />
              <span className="ab-ph-text">{p}</span>
              <span className="ab-ph-dot" />
            </div>
          ))}
        </div>

        <p className="ab-ph-quote" style={{ animation: on ? "abFadeUp .9s .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="ab-ph-quote-mark">“</span>
          We believe disciplined systems create sustainable outcomes.
          <span className="ab-ph-quote-mark">”</span>
        </p>
      </div>

      <style>{`
        .ab-ph { position: relative; padding: clamp(2.5rem, 5vw, 4rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ab-ph-orb { position: absolute; top: 20%; left: 50%; transform: translateX(-50%); width: 800px; height: 300px; pointer-events: none; filter: blur(90px); background: radial-gradient(ellipse, rgba(212,175,55,.13), transparent 70%); }
        .ab-ph-grid-bg { position: absolute; inset: 0; pointer-events: none; opacity: .35;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%); -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
        }

        .ab-ph-inner { position: relative; z-index: 2; max-width: 1000px; margin: 0 auto; }
        .ab-ph-head { text-align: center; margin-bottom: 3rem; }
        .ab-ph-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .ab-ph-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.8vw, 3rem); color: #F0EAD8; line-height: 1.18; margin: 0 0 1.25rem; }
        .ab-ph-h2 em { font-style: italic; color: #D4AF37; }
        .ab-ph-lede { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.85; color: rgba(240,234,216,.62); font-weight: 300; max-width: 780px; margin: 0 auto; }

        .ab-ph-list { display: flex; flex-direction: column; gap: .65rem; max-width: 720px; margin: 0 auto; }
        .ab-ph-row { display: flex; align-items: center; gap: 1.25rem; padding: 1.1rem 1.5rem;
          background: linear-gradient(160deg, rgba(6,19,37,.55), rgba(2,11,30,.75));
          border: 1px solid rgba(212,175,55,.18); border-radius: 8px;
          transition: border-color .3s ease, transform .3s ease, background .3s ease;
        }
        .ab-ph-row:hover { border-color: rgba(0,191,255,.5); transform: translateX(6px); background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.92)); }
        .ab-ph-num { font-family: 'DM Mono', monospace; font-size: .72rem; letter-spacing: .14em; color: #F4C542; width: 28px; flex-shrink: 0; }
        .ab-ph-bar { width: 1px; height: 22px; background: linear-gradient(180deg, rgba(212,175,55,.6), rgba(0,191,255,.3)); flex-shrink: 0; }
        .ab-ph-text { flex: 1; font-family: 'Cinzel', serif; font-size: .82rem; font-weight: 500; letter-spacing: .12em; color: #F0EAD8; text-transform: uppercase; }
        .ab-ph-dot { width: 6px; height: 6px; border-radius: 50%; background: #00BFFF; box-shadow: 0 0 8px rgba(0,191,255,.6); flex-shrink: 0; animation: abPulseDot 2.4s ease-in-out infinite; }

        .ab-ph-quote { text-align: center; margin: 3.5rem auto 0; max-width: 720px; font-family: 'Playfair Display', serif; font-style: italic; font-size: clamp(1.2rem, 1.9vw, 1.55rem); line-height: 1.6; color: #F0EAD8; }
        .ab-ph-quote-mark { color: #F4C542; font-size: 1.4em; opacity: .6; padding: 0 .25em; }
      `}</style>
    </section>
  );
}

/* ════════════════ OPERATIONAL STRUCTURE — Physical | Digital ════════════════ */
function OperationalStructure() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="ab-int">
      <div aria-hidden className="ab-int-orb-l" />
      <div aria-hidden className="ab-int-orb-r" />

      <div className="ab-int-inner">
        <div className="ab-int-head" style={{ animation: on ? "abFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="ab-int-eb">OPERATIONAL STRUCTURE</span>
          <h2 className="ab-int-h2">Hybrid Infrastructure for <span className="ab-int-cyan">Modern Financial Markets.</span></h2>
          <p className="ab-int-lede">
            MetaSynexa Capital operates through a hybrid operational infrastructure combining
            physical and digital intelligence systems. Together, these systems strengthen market
            adaptability and execution discipline.
          </p>
        </div>

        <div className="ab-int-split">
          <article className="ab-int-pane ab-int-pane-h" style={{ animation: on ? "abFadeUp .9s .2s ease both" : "none", opacity: on ? undefined : 0 }}>
            <header>
              <span className="ab-int-tag ab-int-tag-gold">PHYSICAL · OPERATIONS</span>
              <h3>Strategic Trading Floor</h3>
            </header>
            <p>
              Strategic trading teams based in <strong>India and Dubai</strong> support market execution,
              strategic analysis, and operational management across the framework.
            </p>
            <ul className="ab-int-list">
              <li><i /> Market Execution</li>
              <li><i /> Strategic Analysis</li>
              <li><i /> Operational Management</li>
              <li><i /> Cycle Memory</li>
            </ul>
          </article>

          <div aria-hidden className="ab-int-bridge">
            <span /><span className="ab-int-bridge-core">⟁</span><span />
          </div>

          <article className="ab-int-pane ab-int-pane-a" style={{ animation: on ? "abFadeUp .9s .35s ease both" : "none", opacity: on ? undefined : 0 }}>
            <header>
              <span className="ab-int-tag ab-int-tag-cyan">DIGITAL · INTELLIGENCE</span>
              <h3>AI Analytical Engine</h3>
            </header>
            <p>
              Our <strong>AI-powered analytical infrastructure</strong> supports market scanning,
              probability analysis, pattern recognition, and signal intelligence in real-time.
            </p>
            <ul className="ab-int-list">
              <li><i /> Market Scanning</li>
              <li><i /> Probability Analysis</li>
              <li><i /> Pattern Recognition</li>
              <li><i /> Signal Intelligence</li>
            </ul>
          </article>
        </div>
      </div>

      <style>{`
        .ab-int { position: relative; padding: clamp(2.5rem, 5vw, 4rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ab-int-orb-l { position: absolute; top: 10%; left: -8%; width: 480px; height: 480px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.12), transparent 70%); }
        .ab-int-orb-r { position: absolute; bottom: -10%; right: -8%; width: 520px; height: 520px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }

        .ab-int-inner { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; }
        .ab-int-head { text-align: center; margin-bottom: 3.5rem; max-width: 880px; margin-left: auto; margin-right: auto; }
        .ab-int-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .ab-int-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.9rem); color: #F0EAD8; line-height: 1.18; margin: 0 auto 1.25rem; }
        .ab-int-h2 em { font-style: italic; color: #D4AF37; }
        .ab-int-cyan { background: linear-gradient(135deg, #1E90FF 0%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; font-style: italic; }
        .ab-int-lede { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.85; color: rgba(240,234,216,.62); font-weight: 300; max-width: 780px; margin: 0 auto; }

        .ab-int-split { display: grid; gap: 2rem; align-items: stretch; grid-template-columns: 1fr; }
        @media (min-width: 1000px) { .ab-int-split { grid-template-columns: 1fr auto 1fr; gap: 1.5rem; } }

        .ab-int-pane { position: relative; padding: 2.25rem 1.85rem; border-radius: 16px;
          background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.88));
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(212,175,55,.22);
          box-shadow: 0 26px 60px rgba(2,11,30,.55), inset 0 1px 0 rgba(240,234,216,.04);
        }
        .ab-int-pane-h { border-color: rgba(212,175,55,.32); }
        .ab-int-pane-a { border-color: rgba(0,191,255,.32); }

        .ab-int-pane header { margin-bottom: 1.5rem; }
        .ab-int-tag { display: inline-block; font-family: 'DM Mono', monospace; font-size: .58rem; letter-spacing: .26em; padding: 4px 10px; border-radius: 4px; margin-bottom: 1rem; }
        .ab-int-tag-gold { background: rgba(212,175,55,.12); color: #F4C542; border: 1px solid rgba(212,175,55,.4); }
        .ab-int-tag-cyan { background: rgba(0,191,255,.12); color: #00BFFF; border: 1px solid rgba(0,191,255,.4); }

        .ab-int-pane h3 { font-family: 'Playfair Display', serif; font-size: 1.7rem; font-weight: 600; color: #F0EAD8; margin: 0; }
        .ab-int-pane p { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.75; color: rgba(240,234,216,.64); font-weight: 300; margin: 0 0 1.75rem; }
        .ab-int-pane p strong { font-weight: 500; color: #F0EAD8; }

        .ab-int-list { list-style: none; padding: 0; margin: 0; display: grid; gap: .75rem; grid-template-columns: 1fr 1fr; }
        .ab-int-list li { display: flex; align-items: center; gap: 10px; font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; color: #C0C0C0; }
        .ab-int-list i { width: 5px; height: 5px; border-radius: 50%; }
        .ab-int-pane-h .ab-int-list i { background: #F4C542; box-shadow: 0 0 6px rgba(244,197,66,.6); }
        .ab-int-pane-a .ab-int-list i { background: #00BFFF; box-shadow: 0 0 6px rgba(0,191,255,.6); }

        .ab-int-bridge { display: none; flex-direction: column; align-items: center; gap: 8px; color: #C9A84C; }
        @media (min-width: 1000px) { .ab-int-bridge { display: flex; justify-content: center; } }
        .ab-int-bridge span:first-child, .ab-int-bridge span:last-child { width: 1px; flex: 1; background: linear-gradient(180deg, transparent, rgba(212,175,55,.5), rgba(0,191,255,.5), transparent); }
        .ab-int-bridge-core { font-family: serif; font-size: 1.5rem; background: linear-gradient(135deg, #F4C542, #00BFFF); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; padding: 8px 0; }
      `}</style>
    </section>
  );
}

/* ════════════════ VISION & MISSION ════════════════ */
function VisionMission() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="ab-vm">
      <div aria-hidden className="ab-vm-orb-1" />
      <div aria-hidden className="ab-vm-orb-2" />

      <div className="ab-vm-inner">
        <div className="ab-vm-grid">
          <article className="ab-vm-card ab-vm-vision" style={{ animation: on ? "abFadeUp .9s .15s ease both" : "none", opacity: on ? undefined : 0 }}>
            <header>
              <span className="ab-vm-tag">OUR VISION</span>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="#F4C542" strokeWidth="1.4" />
                <circle cx="12" cy="12" r="3" stroke="#F4C542" strokeWidth="1.4" fill="rgba(244,197,66,.2)" />
              </svg>
            </header>
            <h3>Building a Global Capital Intelligence Ecosystem</h3>
            <p>
              To create a globally respected private capital intelligence framework powered by
              <em> strategic human expertise, advanced artificial intelligence,</em> and disciplined risk
              governance.
            </p>
            <p className="ab-vm-meta">
              Our long-term vision is to establish MetaSynexa Capital as a recognized
              institutional-grade private financial ecosystem built on trust, discipline, and innovation.
            </p>
          </article>

          <article className="ab-vm-card ab-vm-mission" style={{ animation: on ? "abFadeUp .9s .3s ease both" : "none", opacity: on ? undefined : 0 }}>
            <header>
              <span className="ab-vm-tag ab-vm-tag-cyan">OUR MISSION</span>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path d="M12 2 L21 7 V17 L12 22 L3 17 V7 Z" stroke="#00BFFF" strokeWidth="1.4" />
                <path d="M8 12 L11 15 L16 9" stroke="#00BFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </header>
            <h3>Structured Financial Participation Through Intelligent Systems</h3>
            <p>
              To deliver <em>disciplined, technology-driven,</em> and strategically governed portfolio
              participation frameworks designed to support sustainable financial growth, operational
              excellence, and long-term corporate development.
            </p>
            <p className="ab-vm-meta">
              Our framework is engineered for capital members who value structure, intelligence,
              and discretion above all.
            </p>
          </article>
        </div>
      </div>

      <style>{`
        .ab-vm { position: relative; padding: clamp(2.5rem, 5vw, 4rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ab-vm-orb-1 { position: absolute; top: 10%; left: -10%; width: 460px; height: 460px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.14), transparent 70%); }
        .ab-vm-orb-2 { position: absolute; bottom: 5%; right: -10%; width: 480px; height: 480px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }

        .ab-vm-inner { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; }
        .ab-vm-grid { display: grid; gap: 2rem; grid-template-columns: 1fr; }
        @media (min-width: 900px) { .ab-vm-grid { grid-template-columns: 1fr 1fr; } }

        .ab-vm-card { position: relative; padding: 2.5rem 2rem; border-radius: 16px;
          background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.9));
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(212,175,55,.25);
          box-shadow: 0 28px 60px rgba(2,11,30,.55), inset 0 1px 0 rgba(240,234,216,.04);
          transition: border-color .3s ease, transform .35s ease, box-shadow .35s ease;
        }
        .ab-vm-vision:hover { border-color: rgba(244,197,66,.55); transform: translateY(-4px); box-shadow: 0 36px 70px rgba(2,11,30,.7), 0 0 28px rgba(244,197,66,.18); }
        .ab-vm-mission:hover { border-color: rgba(0,191,255,.55); transform: translateY(-4px); box-shadow: 0 36px 70px rgba(2,11,30,.7), 0 0 28px rgba(0,191,255,.2); }

        .ab-vm-card header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
        .ab-vm-tag { font-family: 'DM Mono', monospace; font-size: .62rem; letter-spacing: .3em; color: #F4C542; padding: 4px 12px; border: 1px solid rgba(212,175,55,.4); border-radius: 4px; background: rgba(244,197,66,.08); }
        .ab-vm-tag-cyan { color: #00BFFF; border-color: rgba(0,191,255,.4); background: rgba(0,191,255,.08); }

        .ab-vm-card h3 { font-family: 'Playfair Display', serif; font-size: clamp(1.4rem, 2.2vw, 1.75rem); font-weight: 600; color: #F0EAD8; line-height: 1.3; margin: 0 0 1.25rem; }
        .ab-vm-card p { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.8; color: rgba(240,234,216,.66); font-weight: 300; margin: 0 0 1.25rem; }
        .ab-vm-card p em { font-style: italic; color: #D4AF37; }
        .ab-vm-mission p em { color: #00BFFF; }
        .ab-vm-meta { font-size: 1rem !important; color: rgba(240,234,216,.5) !important; padding-top: 1rem; border-top: 1px dashed rgba(212,175,55,.18); }
      `}</style>
    </section>
  );
}

/* ════════════════ FOUNDER MESSAGE ════════════════ */
function FounderMessage() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="ab-fm">
      <div aria-hidden className="ab-fm-orb" />
      <div aria-hidden className="ab-fm-grid-bg" />

      <div className="ab-fm-inner">
        <div className="ab-fm-head" style={{ animation: on ? "abFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="ab-fm-eb">FOUNDER &amp; DIRECTOR'S MESSAGE</span>
          <h2 className="ab-fm-h2">A Message from the <em>Founder.</em></h2>
        </div>

        <div className="ab-fm-card" style={{ animation: on ? "abFadeUp .9s .2s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span aria-hidden className="ab-fm-quote-mark">“</span>

          <p>
            MetaSynexa Capital was built with a clear purpose — to create a structured financial
            ecosystem where <em>discipline, market intelligence, and strategic execution</em> work
            together to create better financial participation models.
          </p>
          <p>
            In modern financial markets, opportunity without discipline creates instability.
            That is why MetaSynexa Capital was designed around a stronger foundation — one
            where human expertise and artificial intelligence work together under structured
            governance systems.
          </p>
          <p>
            Our commitment is not simply to build a financial framework, but to build an ecosystem
            where capital participation and professional growth can operate together with
            <strong> integrity, structure, and long-term vision.</strong>
          </p>
          <p>
            We believe the future of financial participation will be driven by intelligence,
            governance, and disciplined execution — and MetaSynexa Capital is built for that future.
          </p>

          <footer className="ab-fm-sig">
            <span className="ab-fm-sig-line" />
            <div>
              <div className="ab-fm-sig-name">Founder &amp; Director</div>
              <div className="ab-fm-sig-role">MetaSynexa Capital</div>
            </div>
          </footer>
        </div>
      </div>

      <style>{`
        .ab-fm { position: relative; padding: clamp(2.5rem, 5vw, 4rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ab-fm-orb { position: absolute; top: 30%; right: -10%; width: 600px; height: 600px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.14), transparent 70%); }
        .ab-fm-grid-bg { position: absolute; inset: 0; pointer-events: none; opacity: .35;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%); -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
        }

        .ab-fm-inner { position: relative; z-index: 2; max-width: 920px; margin: 0 auto; }
        .ab-fm-head { text-align: center; margin-bottom: 2.5rem; }
        .ab-fm-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .ab-fm-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color: #F0EAD8; line-height: 1.18; margin: 0; }
        .ab-fm-h2 em { font-style: italic; color: #D4AF37; }

        .ab-fm-card { position: relative; padding: 3rem clamp(1.5rem, 4vw, 3rem) 2.5rem;
          background: linear-gradient(160deg, rgba(6,19,37,.85), rgba(2,11,30,.95));
          border: 1px solid rgba(212,175,55,.28);
          border-radius: 18px;
          backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
          box-shadow: 0 36px 80px rgba(2,11,30,.6), inset 0 1px 0 rgba(240,234,216,.05);
        }
        .ab-fm-quote-mark { position: absolute; top: -10px; left: 24px; font-family: 'Playfair Display', serif; font-style: italic; font-size: 8rem; line-height: 1; color: rgba(244,197,66,.18); user-select: none; }

        .ab-fm-card p { font-family: 'Cormorant Garamond', serif; font-size: clamp(1.05rem, 1.5vw, 1.18rem); line-height: 1.85; color: rgba(240,234,216,.7); font-weight: 300; margin: 0 0 1.25rem; }
        .ab-fm-card p em { font-style: italic; color: #D4AF37; }
        .ab-fm-card p strong { font-weight: 500; color: #F0EAD8; }

        .ab-fm-sig { display: flex; align-items: center; gap: 1.25rem; margin-top: 2rem; padding-top: 1.5rem; border-top: 1px dashed rgba(212,175,55,.22); }
        .ab-fm-sig-line { width: 60px; height: 1px; background: linear-gradient(90deg, #D4AF37, transparent); }
        .ab-fm-sig-name { font-family: 'Playfair Display', serif; font-style: italic; font-size: 1.15rem; color: #F0EAD8; }
        .ab-fm-sig-role { font-family: 'DM Mono', monospace; font-size: .6rem; letter-spacing: .26em; color: #C9A84C; margin-top: 4px; }
      `}</style>
    </section>
  );
}

/* ════════════════ CORPORATE VALUES ════════════════ */
function CorporateValues() {
  const [ref, on] = useReveal();
  const values = [
    { name: "Discipline", desc: "We prioritize structured execution over emotional decision-making.", g: "M12 2 L21 7 V17 L12 22 L3 17 V7 Z" },
    { name: "Integrity", desc: "We operate through transparent and accountable systems.", g: "M12 2 L20 6 V14 C20 18 16 21 12 22 C8 21 4 18 4 14 V6 Z" },
    { name: "Innovation", desc: "We integrate modern intelligence systems for stronger market analysis.", g: "M6 12 L10 8 L18 16 L14 20 Z M14 6 L18 10" },
    { name: "Governance", desc: "We maintain strict internal operational controls.", g: "M4 8 H20 V18 H4 Z M8 12 H16 M8 15 H14" },
    { name: "Growth", desc: "We support both capital growth and corporate career development.", g: "M4 18 L9 13 L13 17 L20 6 M14 6 H20 V12" },
  ];

  return (
    <section ref={ref} className="ab-cv">
      <div aria-hidden className="ab-cv-orb" />

      <div className="ab-cv-inner">
        <div className="ab-cv-head" style={{ animation: on ? "abFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="ab-cv-eb">CORPORATE VALUES</span>
          <h2 className="ab-cv-h2">The Principles That <em>Define MetaSynexa Capital.</em></h2>
        </div>

        <div className="ab-cv-grid">
          {values.map((v, i) => (
            <article key={v.name} className="ab-cv-card" style={{ animation: on ? `abFadeUp .9s ${.2 + i * .08}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <div className="ab-cv-glyph">
                <svg viewBox="0 0 24 24" fill="none" width="24" height="24">
                  <path d={v.g} stroke="url(#ab-cv-grad)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  <defs><linearGradient id="ab-cv-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F4C542" /><stop offset="100%" stopColor="#00BFFF" /></linearGradient></defs>
                </svg>
              </div>
              <h3>{v.name}</h3>
              <p>{v.desc}</p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .ab-cv { position: relative; padding: clamp(2.5rem, 5vw, 4rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ab-cv-orb { position: absolute; top: 20%; left: 50%; transform: translateX(-50%); width: 760px; height: 240px; pointer-events: none; filter: blur(80px); background: radial-gradient(ellipse, rgba(0,191,255,.13), transparent 70%); }

        .ab-cv-inner { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; }
        .ab-cv-head { text-align: center; margin-bottom: 3.5rem; }
        .ab-cv-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .ab-cv-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color: #F0EAD8; line-height: 1.18; margin: 0; }
        .ab-cv-h2 em { font-style: italic; color: #D4AF37; }

        .ab-cv-grid { display: grid; gap: 1.25rem; grid-template-columns: 1fr; }
        @media (min-width: 700px) { .ab-cv-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1000px) { .ab-cv-grid { grid-template-columns: repeat(5, 1fr); } }

        .ab-cv-card { padding: 1.85rem 1.5rem; border-radius: 12px; text-align: center;
          background: linear-gradient(160deg, rgba(6,19,37,.7), rgba(2,11,30,.85));
          border: 1px solid rgba(212,175,55,.22);
          backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
          transition: border-color .3s ease, transform .35s ease, box-shadow .3s ease;
        }
        .ab-cv-card:hover { border-color: rgba(0,191,255,.55); transform: translateY(-6px); box-shadow: 0 22px 50px rgba(2,11,30,.6), 0 0 24px rgba(0,191,255,.18); }
        .ab-cv-glyph { display: inline-flex; align-items: center; justify-content: center; width: 56px; height: 56px; border-radius: 50%; margin: 0 auto 1.25rem;
          background: linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98));
          border: 1px solid rgba(212,175,55,.45);
          box-shadow: inset 0 0 12px rgba(244,197,66,.1);
        }
        .ab-cv-card h3 { font-family: 'Playfair Display', serif; font-size: 1.25rem; font-weight: 600; color: #F0EAD8; margin: 0 0 .65rem; letter-spacing: .02em; }
        .ab-cv-card p { font-family: 'Cormorant Garamond', serif; font-size: .98rem; line-height: 1.65; color: rgba(240,234,216,.6); font-weight: 300; margin: 0; }
      `}</style>
    </section>
  );
}

/* ════════════════ CLOSING CTA — Explore Capital Framework ════════════════ */
function ClosingCTA() {
  const [ref, on] = useReveal();
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    e.currentTarget.style.setProperty("--ctax", `${x}%`);
    e.currentTarget.style.setProperty("--ctay", `${y}%`);
  };

  return (
    <section ref={ref} className="ab-cta">
      <div aria-hidden className="ab-cta-orb-1" />
      <div aria-hidden className="ab-cta-orb-2" />
      <div aria-hidden className="ab-cta-grid" />

      <div className="ab-cta-inner" style={{ animation: on ? "abFadeUp .9s ease both" : "none", opacity: on ? undefined : 0 }}>
        <span className="ab-cta-eb">CLOSING STATEMENT</span>
        <h2 className="ab-cta-h2">
          Built for capital that values <em>discipline,</em>
          <br /><span className="ab-cta-grad">strategy, and structured growth.</span>
        </h2>
        <p className="ab-cta-sub">
          MetaSynexa Capital is built for individuals who value disciplined financial systems,
          strategic market participation, and long-term structured growth. Our objective is simple
          — to build a stronger, smarter, and more disciplined financial ecosystem for the future.
        </p>

        <div className="ab-cta-actions">
          <button className="ab-cta-btn-primary" onMouseMove={onMove}>
            <span aria-hidden className="ab-cta-spot" />
            Explore Capital Framework
            <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        .ab-cta { position: relative; padding: clamp(2.5rem, 5vw, 4.5rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#020B1E 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ab-cta-orb-1 { position: absolute; top: -10%; left: -10%; width: 540px; height: 540px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.16), transparent 70%); }
        .ab-cta-orb-2 { position: absolute; bottom: -15%; right: -10%; width: 580px; height: 580px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.15), transparent 70%); }
        .ab-cta-grid { position: absolute; inset: 0; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%);
        }

        .ab-cta-inner { position: relative; z-index: 2; max-width: 920px; margin: 0 auto; text-align: center; }
        .ab-cta-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.5rem; }
        .ab-cta-h2 { font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4.4vw, 3.4rem); color: #F0EAD8; line-height: 1.16; margin: 0 0 1.5rem; }
        .ab-cta-h2 em { font-style: italic; color: #D4AF37; }
        .ab-cta-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; font-style: italic; }
        .ab-cta-sub { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; line-height: 1.85; color: rgba(240,234,216,.62); font-weight: 300; max-width: 760px; margin: 0 auto 2.5rem; }

        .ab-cta-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
        .ab-cta-btn-primary { display: inline-flex; align-items: center; gap: 10px; padding: 16px 32px; border-radius: 6px; font-family: 'Cinzel', serif; font-size: .76rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; cursor: pointer; transition: transform .25s ease, box-shadow .25s ease; border: none; position: relative; overflow: hidden; background: linear-gradient(135deg, #B8860B 0%, #D4AF37 50%, #F4C542 100%); color: #020B1E; box-shadow: 0 6px 22px rgba(212,175,55,.32); }
        .ab-cta-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(244,197,66,.5), 0 0 22px rgba(0,191,255,.18); }
        .ab-cta-spot { position: absolute; inset: 0; pointer-events: none; opacity: 0; background: radial-gradient(140px circle at var(--ctax,50%) var(--ctay,50%), rgba(240,234,216,.3), transparent 60%); transition: opacity .3s ease; }
        .ab-cta-btn-primary:hover .ab-cta-spot { opacity: 1; }
      `}</style>
    </section>
  );
}

/* ════════════════ PAGE ════════════════ */
export default function About() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <MetaHeader />
      <main>
        <AboutHero />
        <WhoWeAre />
        <Foundation />
        <Philosophy />
        <OperationalStructure />
        <VisionMission />
        <FounderMessage />
        <CorporateValues />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
