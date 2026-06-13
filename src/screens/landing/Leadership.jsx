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
function LeadershipHero() {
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
    <section className="ld-hero">
      <canvas ref={canvasRef} className="ld-hero-canvas" />
      <div aria-hidden className="ld-hero-grid" />
      <div aria-hidden className="ld-hero-vignette" />
      <div aria-hidden className="ld-hero-orb ld-hero-orb-l" />
      <div aria-hidden className="ld-hero-orb ld-hero-orb-r" />

      <div className="ld-hero-inner">
        <div className="ld-hero-eb" style={{ animation: mounted ? "ldFadeUp .8s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span className="ld-hero-eb-bk">[</span>
          <span className="ld-hero-eb-tx">LEADERSHIP · METASYNEXA · CAPITAL</span>
          <span className="ld-hero-eb-bk">]</span>
        </div>

        <h1 className="ld-hero-h1" style={{ animation: mounted ? "ldFadeUp 1s .15s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          Leadership Built on
          <br /><em>Vision, Discipline,</em>
          <br />and <span className="ld-hero-grad">Strategic Intelligence.</span>
        </h1>

        <p className="ld-hero-sub" style={{ animation: mounted ? "ldFadeUp 1s .35s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          At MetaSynexa Capital, leadership is not defined by position — it is defined by
          responsibility, strategic thinking, and long-term vision. Our leadership framework is
          built to create disciplined systems where financial intelligence, operational governance,
          and corporate growth work together to create sustainable ecosystem development.
        </p>

        <div className="ld-hero-meta" style={{ animation: mounted ? "ldFadeUp 1s .55s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span><i /> Vision-Driven</span>
          <span><i /> Discipline-Governed</span>
          <span><i /> Strategically Intelligent</span>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@400;500;600&display=swap');

        @keyframes ldFadeUp { from { opacity:0; transform: translateY(28px); } to { opacity:1; transform: translateY(0); } }
        @keyframes ldGridShift { 0% { background-position: 0 0, 0 0; } 100% { background-position: 60px 60px, 60px 60px; } }
        @keyframes ldPulse { 0%,100% { opacity: .6; } 50% { opacity: 1; } }
        @keyframes ldSpin { to { transform: rotate(360deg); } }
        @keyframes ldPulseDot { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .5; transform: scale(.85); } }

        .ld-hero { position: relative; width: 100%; min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(160deg,#020B1E 0%,#061325 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ld-hero-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }
        .ld-hero-grid { position: absolute; inset: 0; z-index: 1; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%);
          animation: ldGridShift 30s linear infinite;
        }
        .ld-hero-vignette { position: absolute; inset: 0; z-index: 2; pointer-events: none; background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(2,11,30,.05) 0%, rgba(2,11,30,.4) 60%, rgba(2,11,30,.78) 100%); }
        .ld-hero-orb { position: absolute; border-radius: 50%; pointer-events: none; z-index: 1; filter: blur(60px); }
        .ld-hero-orb-l { top: 18%; left: -8%; width: 420px; height: 420px; background: radial-gradient(circle, rgba(212,175,55,.18) 0%, transparent 70%); }
        .ld-hero-orb-r { bottom: 14%; right: -8%; width: 460px; height: 460px; background: radial-gradient(circle, rgba(0,191,255,.16) 0%, transparent 70%); }

        .ld-hero-inner { position: relative; z-index: 4; max-width: 1100px; padding: 0 clamp(1.25rem, 5vw, 4rem); text-align: center; }
        .ld-hero-eb { display: inline-flex; align-items: center; gap: 14px; padding: 8px 18px; margin-bottom: 2rem; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; background: linear-gradient(135deg, rgba(6,19,37,.7), rgba(2,11,30,.78)); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
        .ld-hero-eb-bk { font-family: 'DM Mono', monospace; color: #F4C542; font-size: .85rem; }
        .ld-hero-eb-tx { font-family: 'Cinzel', serif; font-size: .65rem; font-weight: 600; letter-spacing: .32em; color: #FFFFFF; }

        .ld-hero-h1 { font-family: 'Playfair Display', serif; font-weight: 600; font-size: clamp(2.2rem, 5.4vw, 4.5rem); line-height: 1.08; color: #F0EAD8; letter-spacing: -.01em; margin: 0 0 1.75rem; }
        .ld-hero-h1 em { font-style: italic; color: #FFFFFF; }
        .ld-hero-grad { background: linear-gradient(135deg, #B8860B 0%, #D4AF37 35%, #F4C542 65%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; font-style: italic; }
        .ld-hero-sub { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(1.05rem, 1.6vw, 1.28rem); line-height: 1.8; color: #ffff; max-width: 820px; margin: 0 auto 2.5rem; }

        .ld-hero-meta { display: inline-flex; gap: 1.75rem; flex-wrap: wrap; justify-content: center; }
        .ld-hero-meta span { display: inline-flex; align-items: center; gap: 8px; font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .26em; text-transform: uppercase; color: #FFFFFF; }
        .ld-hero-meta i { width: 6px; height: 6px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.7); animation: ldPulse 2.4s ease-in-out infinite; }
        .ld-hero-meta span:nth-child(2) i { background: #00BFFF; box-shadow: 0 0 10px rgba(0,191,255,.7); animation-delay: .8s; }
        .ld-hero-meta span:nth-child(3) i { background: #D4AF37; box-shadow: 0 0 10px rgba(212,175,55,.7); animation-delay: 1.6s; }
      `}</style>
    </section>
  );
}

/* ════════════════ FOUNDER'S VISION ════════════════ */
function FoundersVision() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="ld-fv">
      <div aria-hidden className="ld-fv-orb-1" />
      <div aria-hidden className="ld-fv-orb-2" />
      <div aria-hidden className="ld-fv-grid-bg" />

      <div className="ld-fv-inner">
        <div className="ld-fv-head" style={{ animation: on ? "ldFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="ld-fv-eb">FOUNDER'S VISION</span>
          <h2 className="ld-fv-h2">A Long-Term <em>Objective.</em></h2>
        </div>

        <div className="ld-fv-card" style={{ animation: on ? "ldFadeUp .9s .2s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span aria-hidden className="ld-fv-quote-mark">“</span>

          <p className="ld-fv-statement">
            MetaSynexa Capital was created with a long-term objective — to build a private capital
            intelligence ecosystem where <em>disciplined financial participation</em> and professional
            corporate growth can operate together under one integrated framework.
          </p>
          <p>
            In a market environment driven by speed and uncertainty, our objective is to create
            structured systems driven by <strong>intelligence, governance, and strategic discipline.</strong>
          </p>

          <footer className="ld-fv-sig">
            <span className="ld-fv-sig-line" />
            <div>
              <div className="ld-fv-sig-name">Founder &amp; Director</div>
              <div className="ld-fv-sig-role">MetaSynexa Capital · India · Dubai</div>
            </div>
          </footer>
        </div>
      </div>

      <style>{`
        .ld-fv { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ld-fv-orb-1 { position: absolute; top: -8%; left: -8%; width: 480px; height: 480px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.14), transparent 70%); }
        .ld-fv-orb-2 { position: absolute; bottom: -10%; right: -8%; width: 500px; height: 500px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.13), transparent 70%); }
        .ld-fv-grid-bg { position: absolute; inset: 0; pointer-events: none; opacity: .3;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%); -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
        }

        .ld-fv-inner { position: relative; z-index: 2; max-width: 920px; margin: 0 auto; }
        .ld-fv-head { text-align: center; margin-bottom: 2.5rem; }
        .ld-fv-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .ld-fv-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color: #F0EAD8; line-height: 1.18; margin: 0; }
        .ld-fv-h2 em { font-style: italic; color: #D4AF37; }

        .ld-fv-card { position: relative; padding: 3rem clamp(1.5rem, 4vw, 3rem) 2.5rem;
          background: linear-gradient(160deg, rgba(6,19,37,.85), rgba(2,11,30,.95));
          border: 1px solid rgba(212,175,55,.32);
          border-radius: 18px;
          backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
          box-shadow: 0 36px 80px rgba(2,11,30,.6), inset 0 1px 0 rgba(240,234,216,.05);
        }
        .ld-fv-quote-mark { position: absolute; top: -10px; left: 24px; font-family: 'Playfair Display', serif; font-style: italic; font-size: 8rem; line-height: 1; color: rgba(244,197,66,.18); user-select: none; }

        .ld-fv-card p { font-family: 'Cormorant Garamond', serif; font-size: clamp(1.05rem, 1.5vw, 1.18rem); line-height: 1.85; color: #FFFFFF; font-weight: 300; margin: 0 0 1.25rem; }
        .ld-fv-statement { font-size: clamp(1.18rem, 1.8vw, 1.35rem) !important; color: #FFFFFF !important; font-style: italic; }
        .ld-fv-card p em { font-style: italic; color: #D4AF37; }
        .ld-fv-card p strong { font-weight: 500; color: #FFFFFF; }

        .ld-fv-sig { display: flex; align-items: center; gap: 1.25rem; margin-top: 2rem; padding-top: 1.5rem; border-top: 1px dashed rgba(212,175,55,.22); }
        .ld-fv-sig-line { width: 60px; height: 1px; background: linear-gradient(90deg, #D4AF37, transparent); }
        .ld-fv-sig-name { font-family: 'Playfair Display', serif; font-style: italic; font-size: 1.15rem; color: #FFFFFF; }
        .ld-fv-sig-role { font-family: 'DM Mono', monospace; font-size: .6rem; letter-spacing: .26em; color: #C9A84C; margin-top: 4px; }
      `}</style>
    </section>
  );
}

/* ════════════════ LEADERSHIP PHILOSOPHY ════════════════ */
function LeadershipPhilosophy() {
  const [ref, on] = useReveal();
  const principles = [
    { k: "Discipline", v: "Strong systems create strong outcomes.", g: "M12 2 L21 7 V17 L12 22 L3 17 V7 Z" },
    { k: "Governance", v: "Every decision requires accountability.", g: "M4 8 H20 V18 H4 Z M8 12 H16 M8 15 H14" },
    { k: "Innovation", v: "Technology should strengthen human capability.", g: "M6 12 L10 8 L18 16 L14 20 Z M14 6 L18 10" },
    { k: "Integrity", v: "Trust remains central to every framework.", g: "M12 2 L20 6 V14 C20 18 16 21 12 22 C8 21 4 18 4 14 V6 Z M9 12 L11 14 L15 10" },
    { k: "Growth", v: "Growth should be structured, not accidental.", g: "M4 18 L9 13 L13 17 L20 6 M14 6 H20 V12" },
  ];

  return (
    <section ref={ref} className="ld-ph">
      <div aria-hidden className="ld-ph-orb" />

      <div className="ld-ph-inner">
        <div className="ld-ph-head" style={{ animation: on ? "ldFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="ld-ph-eb">LEADERSHIP PHILOSOPHY</span>
          <h2 className="ld-ph-h2">Our Leadership Principles are <em>Built On.</em></h2>
        </div>

        <div className="ld-ph-grid">
          {principles.map((p, i) => (
            <article key={p.k} className="ld-ph-card" style={{ animation: on ? `ldFadeUp .9s ${.2 + i * .08}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <span aria-hidden className="ld-ph-cn tl" />
              <span aria-hidden className="ld-ph-cn tr" />
              <span aria-hidden className="ld-ph-cn bl" />
              <span aria-hidden className="ld-ph-cn br" />

              <div className="ld-ph-glyph-wrap">
                <span aria-hidden className="ld-ph-glyph-ring" />
                <div className="ld-ph-glyph">
                  <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
                    <path d={p.g} stroke="url(#ld-ph-grad)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    <defs><linearGradient id="ld-ph-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F4C542" /><stop offset="100%" stopColor="#00BFFF" /></linearGradient></defs>
                  </svg>
                </div>
              </div>

              <h3>{p.k}</h3>
              <p>{p.v}</p>
              <span aria-hidden className="ld-ph-rule" />
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .ld-ph { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ld-ph-orb { position: absolute; top: 25%; left: 50%; transform: translateX(-50%); width: 800px; height: 280px; pointer-events: none; filter: blur(85px); background: radial-gradient(ellipse, rgba(212,175,55,.13), transparent 70%); }

        .ld-ph-inner { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; }
        .ld-ph-head { text-align: center; margin-bottom: 3.5rem; }
        .ld-ph-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .ld-ph-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color: #F0EAD8; line-height: 1.18; margin: 0; }
        .ld-ph-h2 em { font-style: italic; color: #D4AF37; }

        .ld-ph-grid { display: grid; gap: 1.25rem; grid-template-columns: 1fr; }
        @media (min-width: 700px) { .ld-ph-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1100px) { .ld-ph-grid { grid-template-columns: repeat(5, 1fr); } }

        .ld-ph-card { position: relative; padding: 2rem 1.5rem 1.75rem; border-radius: 14px; text-align: center;
          background: linear-gradient(160deg, rgba(6,19,37,.7), rgba(2,11,30,.85));
          border: 1px solid rgba(212,175,55,.22);
          backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 22px 50px rgba(2,11,30,.5);
          overflow: hidden;
          transition: border-color .35s ease, transform .35s ease, box-shadow .35s ease;
        }
        .ld-ph-card:hover { border-color: rgba(0,191,255,.55); transform: translateY(-5px); box-shadow: 0 30px 60px rgba(2,11,30,.65), 0 0 28px rgba(0,191,255,.18); }
        .ld-ph-cn { position: absolute; width: 14px; height: 14px; border-color: rgba(212,175,55,.4); transition: border-color .3s ease; }
        .ld-ph-cn.tl { top: 10px; left: 10px; border-top: 1px solid; border-left: 1px solid; }
        .ld-ph-cn.tr { top: 10px; right: 10px; border-top: 1px solid; border-right: 1px solid; }
        .ld-ph-cn.bl { bottom: 10px; left: 10px; border-bottom: 1px solid; border-left: 1px solid; }
        .ld-ph-cn.br { bottom: 10px; right: 10px; border-bottom: 1px solid; border-right: 1px solid; }
        .ld-ph-card:hover .ld-ph-cn { border-color: rgba(0,191,255,.7); }

        .ld-ph-glyph-wrap { position: relative; width: 56px; height: 56px; margin: 0 auto 1.25rem; }
        .ld-ph-glyph-ring { position: absolute; inset: -4px; border-radius: 50%; background: conic-gradient(from 0deg, transparent, rgba(212,175,55,.7), transparent 60%); mask: radial-gradient(circle, transparent 60%, black 62%); -webkit-mask: radial-gradient(circle, transparent 60%, black 62%); animation: ldSpin 6s linear infinite; }
        .ld-ph-glyph { position: relative; width: 56px; height: 56px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98)); border: 1px solid rgba(212,175,55,.45); }

        .ld-ph-card h3 { font-family: 'Playfair Display', serif; font-size: 1.25rem; font-weight: 600; color: #FFFFFF; margin: 0 0 .65rem; }
        .ld-ph-card p { font-family: 'Cormorant Garamond', serif; font-size: .98rem; line-height: 1.65; color: #FFFFFF; font-weight: 300; margin: 0 0 1rem; }
        .ld-ph-rule { display: block; height: 1px; width: 40px; margin: 0 auto; background: linear-gradient(90deg, transparent, #D4AF37, transparent); }
      `}</style>
    </section>
  );
}

/* ════════════════ STRATEGIC ROADMAP ════════════════ */
function StrategicRoadmap() {
  const [ref, on] = useReveal();
  const roadmap = [
    "Strengthening private capital frameworks",
    "Expanding operational ecosystems",
    "Enhancing AI intelligence systems",
    "Growing corporate leadership networks",
    "Building stronger global financial participation systems",
  ];

  return (
    <section ref={ref} className="ld-rm">
      <div aria-hidden className="ld-rm-orb-1" />
      <div aria-hidden className="ld-rm-orb-2" />

      <div className="ld-rm-inner">
        <div className="ld-rm-head">
          <div style={{ animation: on ? "ldFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
            <span className="ld-rm-eb">STRATEGIC ROADMAP</span>
            <h2 className="ld-rm-h2">Our Long-Term <em>Roadmap Includes.</em></h2>
          </div>
          <p className="ld-rm-lede" style={{ animation: on ? "ldFadeUp .8s .15s ease both" : "none", opacity: on ? undefined : 0 }}>
            With strategic operations in <em>India and Dubai,</em> MetaSynexa Capital continues to
            build toward long-term operational expansion across five strategic frontiers.
          </p>
        </div>

        <div className="ld-rm-list">
          <span aria-hidden className="ld-rm-spine" style={{ height: on ? "100%" : "0%" }} />
          {roadmap.map((r, i) => (
            <div key={r} className="ld-rm-row" style={{ animation: on ? `ldFadeUp .8s ${.25 + i * .08}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <span aria-hidden className="ld-rm-node" />
              <div className="ld-rm-card">
                <span className="ld-rm-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="ld-rm-bar" />
                <span className="ld-rm-txt">{r}</span>
                <span className="ld-rm-arrow">
                  <svg width="14" height="10" viewBox="0 0 16 10" fill="none">
                    <path d="M1 5h13m-4-4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .ld-rm { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ld-rm-orb-1 { position: absolute; top: 5%; left: -10%; width: 460px; height: 460px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.13), transparent 70%); }
        .ld-rm-orb-2 { position: absolute; bottom: 5%; right: -10%; width: 480px; height: 480px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }

        .ld-rm-inner { position: relative; z-index: 2; max-width: 1100px; margin: 0 auto; }
        .ld-rm-head { display: grid; gap: 2.5rem; margin-bottom: 3.5rem; align-items: end; }
        @media (min-width: 900px) { .ld-rm-head { grid-template-columns: 1.1fr 1fr; } }

        .ld-rm-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .ld-rm-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color: #F0EAD8; line-height: 1.18; margin: 0; }
        .ld-rm-h2 em { font-style: italic; color: #D4AF37; }
        .ld-rm-lede { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.85; color: #FFFFFF; font-weight: 300; margin: 0; }
        .ld-rm-lede em { color: #F4C542; font-style: italic; }

        .ld-rm-list { position: relative; display: grid; gap: .85rem; padding-left: 0; }
        .ld-rm-spine { position: absolute; left: 22px; top: 0; width: 2px; background: linear-gradient(180deg, rgba(212,175,55,0), rgba(212,175,55,.5) 15%, rgba(0,191,255,.5) 50%, rgba(212,175,55,.5) 85%, rgba(212,175,55,0)); transition: height 1.6s ease .4s; box-shadow: 0 0 10px rgba(212,175,55,.3); }
        @media (max-width: 700px) { .ld-rm-spine { display: none; } }

        .ld-rm-row { position: relative; padding-left: 0; }
        @media (min-width: 700px) { .ld-rm-row { padding-left: 60px; } }
        .ld-rm-node { display: none; position: absolute; left: 14px; top: 50%; transform: translateY(-50%); width: 18px; height: 18px; border-radius: 50%; background: linear-gradient(135deg, #F4C542, #00BFFF); box-shadow: 0 0 14px rgba(244,197,66,.6), 0 0 24px rgba(0,191,255,.3); }
        @media (min-width: 700px) { .ld-rm-node { display: block; } }
        .ld-rm-node::after { content: ''; position: absolute; inset: -6px; border-radius: 50%; border: 1px solid rgba(212,175,55,.4); }

        .ld-rm-card { display: grid; grid-template-columns: 36px 1px 1fr auto; align-items: center; gap: 1rem; padding: 1.1rem 1.5rem;
          background: linear-gradient(160deg, rgba(6,19,37,.7), rgba(2,11,30,.85));
          border: 1px solid rgba(212,175,55,.18); border-radius: 10px;
          transition: border-color .3s ease, transform .3s ease, background .3s ease;
        }
        .ld-rm-card:hover { border-color: rgba(0,191,255,.5); transform: translateX(6px); background: linear-gradient(160deg, rgba(6,19,37,.85), rgba(2,11,30,.95)); }
        .ld-rm-num { font-family: 'DM Mono', monospace; font-size: .72rem; letter-spacing: .14em; color: #F4C542; }
        .ld-rm-bar { width: 1px; height: 22px; background: linear-gradient(180deg, rgba(212,175,55,.6), rgba(0,191,255,.3)); }
        .ld-rm-txt { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; line-height: 1.5; color: #FFFFFF; font-weight: 400; }
        .ld-rm-arrow { color: rgba(201,168,76,.6); display: inline-flex; transition: color .3s ease, transform .3s ease; }
        .ld-rm-card:hover .ld-rm-arrow { color: #00BFFF; transform: translateX(4px); }
      `}</style>
    </section>
  );
}

/* ════════════════ COMMITMENT + CTA ════════════════ */
function LeadershipCommitment() {
  const [ref, on] = useReveal();
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    e.currentTarget.style.setProperty("--ldx", `${x}%`);
    e.currentTarget.style.setProperty("--ldy", `${y}%`);
  };

  return (
    <section ref={ref} className="ld-cm">
      <div aria-hidden className="ld-cm-orb-1" />
      <div aria-hidden className="ld-cm-orb-2" />
      <div aria-hidden className="ld-cm-grid" />

      <div className="ld-cm-inner" style={{ animation: on ? "ldFadeUp .9s ease both" : "none", opacity: on ? undefined : 0 }}>
        <span className="ld-cm-eb">LEADERSHIP COMMITMENT</span>
        <h2 className="ld-cm-h2">
          Our commitment <em>remains clear.</em>
        </h2>
        <p className="ld-cm-text">
          To build a stronger, smarter, and more disciplined financial ecosystem designed for
          <span className="ld-cm-grad"> long-term sustainability and responsible growth.</span>
        </p>

        <div className="ld-cm-actions">
          <button className="ld-cm-btn-primary" onMouseMove={onMove}>
            <span aria-hidden className="ld-cm-spot" />
            Connect with Leadership Team
            <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="ld-cm-foot">
          <span><i className="g" /> Strategic Operations · India</span>
          <span><i className="c" /> Strategic Operations · Dubai</span>
          <span><i className="g" /> Long-term Vision</span>
        </div>
      </div>

      <style>{`
        .ld-cm { position: relative; padding: clamp(5rem, 9vw, 8rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#020B1E 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ld-cm-orb-1 { position: absolute; top: -10%; left: -10%; width: 540px; height: 540px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.16), transparent 70%); }
        .ld-cm-orb-2 { position: absolute; bottom: -15%; right: -10%; width: 580px; height: 580px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.15), transparent 70%); }
        .ld-cm-grid { position: absolute; inset: 0; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%);
        }

        .ld-cm-inner { position: relative; z-index: 2; max-width: 920px; margin: 0 auto; text-align: center; }
        .ld-cm-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color: #00BFFF; padding: 6px 14px; border: 1px solid rgba(0,191,255,.4); border-radius: 999px; margin-bottom: 1.5rem; background: rgba(0,191,255,.06); }
        .ld-cm-h2 { font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4.4vw, 3.4rem); color: #F0EAD8; line-height: 1.16; margin: 0 0 1.5rem; }
        .ld-cm-h2 em { font-style: italic; color: #D4AF37; }
        .ld-cm-text { font-family: 'Cormorant Garamond', serif; font-size: clamp(1.1rem, 1.6vw, 1.3rem); line-height: 1.85; color: #FFFFFF; font-weight: 300; max-width: 760px; margin: 0 auto 2.5rem; }
        .ld-cm-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; font-style: italic; font-weight: 500; }

        .ld-cm-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-bottom: 2.5rem; }
        .ld-cm-btn-primary { display: inline-flex; align-items: center; gap: 10px; padding: 16px 32px; border-radius: 6px; font-family: 'Cinzel', serif; font-size: .76rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; cursor: pointer; transition: transform .25s ease, box-shadow .25s ease; border: none; position: relative; overflow: hidden;
          background: linear-gradient(135deg, #1A4DB5 0%, #1E90FF 50%, #00BFFF 100%);
          color: #020B1E; box-shadow: 0 6px 22px rgba(0,191,255,.32);
        }
        .ld-cm-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(0,191,255,.5), 0 0 22px rgba(244,197,66,.18); }
        .ld-cm-spot { position: absolute; inset: 0; pointer-events: none; opacity: 0; background: radial-gradient(140px circle at var(--ldx,50%) var(--ldy,50%), rgba(240,234,216,.3), transparent 60%); transition: opacity .3s ease; }
        .ld-cm-btn-primary:hover .ld-cm-spot { opacity: 1; }

        .ld-cm-foot { display: inline-flex; gap: 1.75rem; flex-wrap: wrap; justify-content: center; }
        .ld-cm-foot span { display: inline-flex; align-items: center; gap: 8px; font-family: 'Cinzel', serif; font-size: .62rem; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color: #FFFFFF; }
        .ld-cm-foot i { width: 5px; height: 5px; border-radius: 50%; }
        .ld-cm-foot i.g { background: #F4C542; box-shadow: 0 0 8px rgba(244,197,66,.6); }
        .ld-cm-foot i.c { background: #00BFFF; box-shadow: 0 0 8px rgba(0,191,255,.6); }
      `}</style>
    </section>
  );
}

/* ════════════════ PAGE ════════════════ */
export default function Leadership() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <MetaHeader />
      <main>
        <LeadershipHero />
        <FoundersVision />
        <LeadershipPhilosophy />
        <StrategicRoadmap />
        <LeadershipCommitment />
      </main>
      <Footer />
    </>
  );
}
