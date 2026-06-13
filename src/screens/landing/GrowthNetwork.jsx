import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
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
function GnHero() {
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

    // Nodes + connecting lines — a network motif
    const N = 46;
    const nodes = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.6 + 0.6,
      g: Math.random() > 0.55,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Connecting lines
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.hypot(dx, dy);
          const max = 160 * devicePixelRatio;
          if (d < max) {
            const a = (1 - d / max) * 0.18;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(244,197,66,${a})`;
            ctx.lineWidth = 0.6 * devicePixelRatio;
            ctx.stroke();
          }
        }
      }
      // Nodes
      for (const p of nodes) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * devicePixelRatio, 0, Math.PI * 2);
        ctx.fillStyle = p.g ? "rgba(244,197,66,0.65)" : "rgba(0,191,255,0.55)";
        ctx.shadowColor = p.g ? "rgba(244,197,66,0.45)" : "rgba(0,191,255,0.45)";
        ctx.shadowBlur = 8;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section className="gn-hero">
      <canvas ref={canvasRef} className="gn-hero-canvas" />
      <div aria-hidden className="gn-hero-grid" />
      <div aria-hidden className="gn-hero-vignette" />
      <div aria-hidden className="gn-hero-orb gn-hero-orb-l" />
      <div aria-hidden className="gn-hero-orb gn-hero-orb-r" />

      {/* Network watermark */}
      <svg aria-hidden className="gn-hero-net" viewBox="0 0 220 220" fill="none">
        <defs>
          <linearGradient id="gn-hero-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4C542" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00BFFF" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <circle cx="110" cy="110" r="50" stroke="url(#gn-hero-g)" strokeWidth="1.1" />
        <circle cx="110" cy="110" r="78" stroke="rgba(212,175,55,.18)" strokeWidth="0.9" />
        <circle cx="110" cy="110" r="100" stroke="url(#gn-hero-g)" strokeWidth="1" />
        {/* hubs */}
        {[
          [110, 30], [186, 75], [186, 145], [110, 190], [34, 145], [34, 75],
          [110, 60], [156, 110], [110, 160], [64, 110]
        ].map(([x, y], i) => (
          <g key={i}>
            <line x1="110" y1="110" x2={x} y2={y} stroke="url(#gn-hero-g)" strokeWidth="0.7" />
            <circle cx={x} cy={y} r="3" fill="#F4C542" />
          </g>
        ))}
        <circle cx="110" cy="110" r="5" fill="#00BFFF" />
      </svg>

      <div className="gn-hero-inner">
        <div className="gn-hero-eb" style={{ animation: mounted ? "gnFadeUp .8s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span className="gn-hero-eb-bk">[</span>
          <span className="gn-hero-eb-tx">GROWTH NETWORK · METASYNEXA · CAPITAL</span>
          <span className="gn-hero-eb-bk">]</span>
        </div>

        <h1 className="gn-hero-h1" style={{ animation: mounted ? "gnFadeUp 1s .15s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          Building <em>Growth Through</em>
          <br /><span className="gn-hero-grad">Structured Corporate Expansion.</span>
        </h1>

        <p className="gn-hero-sub" style={{ animation: mounted ? "gnFadeUp 1s .35s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          MetaSynexa Capital operates not only as a private capital participation framework, but
          also as a structured corporate growth ecosystem designed to support business expansion,
          professional development, and leadership-driven network growth.
        </p>

        <p className="gn-hero-motto" style={{ animation: mounted ? "gnFadeUp 1s .5s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span>Growth Is Not Accidental.</span>
          <span className="gn-hero-motto-sep">·</span>
          <span>Growth Is Structured.</span>
        </p>

        <div className="gn-hero-meta" style={{ animation: mounted ? "gnFadeUp 1s .65s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span><i /> Structured Onboarding</span>
          <span><i /> Performance-Linked</span>
          <span><i /> Leadership Pathways</span>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@400;500;600&display=swap');

        @keyframes gnFadeUp { from { opacity:0; transform: translateY(28px); } to { opacity:1; transform: translateY(0); } }
        @keyframes gnGridShift { 0% { background-position: 0 0, 0 0; } 100% { background-position: 60px 60px, 60px 60px; } }
        @keyframes gnPulse { 0%,100% { opacity: .6; } 50% { opacity: 1; } }
        @keyframes gnSpin { to { transform: rotate(360deg); } }
        @keyframes gnPulseDot { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .5; transform: scale(.85); } }
        @keyframes gnNetFloat { 0%,100% { transform: translate(-50%, -50%) rotate(0deg); } 50% { transform: translate(-50%, -50%) rotate(8deg); } }

        .gn-hero { position: relative; width: 100%; min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(160deg,#020B1E 0%,#061325 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .gn-hero-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }
        .gn-hero-grid { position: absolute; inset: 0; z-index: 1; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%);
          animation: gnGridShift 30s linear infinite;
        }
        .gn-hero-vignette { position: absolute; inset: 0; z-index: 2; pointer-events: none; background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(2,11,30,.05) 0%, rgba(2,11,30,.4) 60%, rgba(2,11,30,.78) 100%); }
        .gn-hero-orb { position: absolute; border-radius: 50%; pointer-events: none; z-index: 1; filter: blur(60px); }
        .gn-hero-orb-l { top: 18%; left: -8%; width: 420px; height: 420px; background: radial-gradient(circle, rgba(212,175,55,.18) 0%, transparent 70%); }
        .gn-hero-orb-r { bottom: 14%; right: -8%; width: 460px; height: 460px; background: radial-gradient(circle, rgba(0,191,255,.16) 0%, transparent 70%); }
        .gn-hero-net { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: clamp(360px, 50vw, 580px); height: auto; z-index: 1; pointer-events: none; opacity: .32; animation: gnNetFloat 14s ease-in-out infinite; filter: drop-shadow(0 0 30px rgba(244,197,66,.1)); }

        .gn-hero-inner { position: relative; z-index: 4; max-width: 1100px; padding: 0 clamp(1.25rem, 5vw, 4rem); text-align: center; }
        .gn-hero-eb { display: inline-flex; align-items: center; gap: 14px; padding: 8px 18px; margin-bottom: 2rem; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; background: linear-gradient(135deg, rgba(6,19,37,.7), rgba(2,11,30,.78)); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
        .gn-hero-eb-bk { font-family: 'DM Mono', monospace; color:#FFFFF #F4C542; font-size: .85rem; }
        .gn-hero-eb-tx { font-family: 'Cinzel', serif; font-size: .65rem; font-weight: 600; letter-spacing: .32em; color:#FFFFF #C0C0C0; }

        .gn-hero-h1 { font-family: 'Playfair Display', serif; font-weight: 600; font-size: clamp(2.2rem, 5.4vw, 4.4rem); line-height: 1.08; color:#FFFFF #F0EAD8; letter-spacing: -.01em; margin: 0 0 1.75rem; }
        .gn-hero-h1 em { font-style: italic; color:#FFFFF rgba(240,234,216,.78); }
        .gn-hero-grad { background: linear-gradient(135deg, #B8860B 0%, #D4AF37 35%, #F4C542 65%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .gn-hero-sub { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(1.05rem, 1.6vw, 1.28rem); line-height: 1.8; color:#FFFFF rgba(240,234,216,.65); max-width: 880px; margin: 0 auto 2rem; }

        .gn-hero-motto { display: inline-flex; align-items: center; gap: 14px; flex-wrap: wrap; justify-content: center; padding: 12px 24px; margin: 0 auto 2rem; border: 1px solid rgba(212,175,55,.4); border-radius: 4px; background: linear-gradient(135deg, rgba(244,197,66,.08), rgba(0,191,255,.06)); }
        .gn-hero-motto span { font-family: 'Cinzel', serif; font-size: .75rem; font-weight: 600; letter-spacing: .26em; text-transform: uppercase; color:#FFFFF #F0EAD8; }
        .gn-hero-motto-sep { color:#FFFFF #F4C542 !important; }

        .gn-hero-meta { display: inline-flex; gap: 1.75rem; flex-wrap: wrap; justify-content: center; }
        .gn-hero-meta span { display: inline-flex; align-items: center; gap: 8px; font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .26em; text-transform: uppercase; color:#FFFFF #C0C0C0; }
        .gn-hero-meta i { width: 6px; height: 6px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.7); animation: gnPulse 2.4s ease-in-out infinite; }
        .gn-hero-meta span:nth-child(2) i { background: #00BFFF; box-shadow: 0 0 10px rgba(0,191,255,.7); animation-delay: .8s; }
        .gn-hero-meta span:nth-child(3) i { background: #D4AF37; box-shadow: 0 0 10px rgba(212,175,55,.7); animation-delay: 1.6s; }
      `}</style>
    </section>
  );
}

/* ════════════════ PHILOSOPHY ════════════════ */
function GrowthPhilosophy() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="gn-ph">
      <div aria-hidden className="gn-ph-orb" />
      <div aria-hidden className="gn-ph-grid" />

      <div className="gn-ph-inner">
        <div className="gn-ph-head" style={{ animation: on ? "gnFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="gn-ph-eb">THE GROWTH PHILOSOPHY</span>
          <h2 className="gn-ph-h2">Growth Through Structure, <em>Not Random Expansion.</em></h2>
        </div>

        <div className="gn-ph-card" style={{ animation: on ? "gnFadeUp .9s .2s ease both" : "none", opacity: on ? undefined : 0 }}>
          <p className="gn-ph-statement">
            Sustainable expansion requires <em>structured systems.</em>
          </p>
          <p>
            MetaSynexa Capital believes sustainable expansion is built on disciplined processes and
            leadership-driven execution. The Corporate Growth Network creates a professional
            ecosystem where growth is supported through <strong>strategic onboarding</strong>,
            structured engagement, and operational discipline.
          </p>

          <div className="gn-ph-split">
            <div className="gn-ph-split-card gn-ph-not">
              <span className="gn-ph-split-tag">THIS IS NOT</span>
              <p>A chain-based system</p>
            </div>
            <div className="gn-ph-split-card gn-ph-is">
              <span className="gn-ph-split-tag">THIS IS</span>
              <p>A structured corporate growth framework</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .gn-ph { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .gn-ph-orb { position: absolute; top: 25%; left: 50%; transform: translateX(-50%); width: 800px; height: 280px; pointer-events: none; filter: blur(85px); background: radial-gradient(ellipse, rgba(212,175,55,.13), transparent 70%); }
        .gn-ph-grid { position: absolute; inset: 0; pointer-events: none; opacity: .3;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%); -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
        }

        .gn-ph-inner { position: relative; z-index: 2; max-width: 1000px; margin: 0 auto; }
        .gn-ph-head { text-align: center; margin-bottom: 3rem; }
        .gn-ph-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color:#FFFFF #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .gn-ph-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color:#FFFFF #F0EAD8; line-height: 1.18; margin: 0; }
        .gn-ph-h2 em { font-style: italic; color:#FFFFF #D4AF37; }

        .gn-ph-card { padding: 3rem clamp(1.5rem, 4vw, 3rem); border-radius: 18px;
          background: linear-gradient(160deg, rgba(6,19,37,.85), rgba(2,11,30,.95));
          border: 1px solid rgba(212,175,55,.32);
          backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
          box-shadow: 0 36px 80px rgba(2,11,30,.6);
        }
        .gn-ph-statement { font-family: 'Playfair Display', serif !important; font-style: italic; font-size: clamp(1.4rem, 2.4vw, 1.85rem) !important; line-height: 1.45 !important; color:#FFFFF #F0EAD8 !important; text-align: center; margin: 0 0 1.5rem !important; }
        .gn-ph-statement em { color:#FFFFF #F4C542; }
        .gn-ph-card p { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.8; color:#FFFFF rgba(240,234,216,.66); font-weight: 300; margin: 0; }
        .gn-ph-card p strong { font-weight: 500; color:#FFFFF #F0EAD8; }

        .gn-ph-split { display: grid; gap: 1rem; grid-template-columns: 1fr; margin-top: 2rem; }
        @media (min-width: 700px) { .gn-ph-split { grid-template-columns: 1fr 1fr; } }
        .gn-ph-split-card { padding: 1.5rem 1.5rem; border-radius: 12px; text-align: center;
          background: linear-gradient(160deg, rgba(6,19,37,.7), rgba(2,11,30,.85));
          border: 1px solid rgba(212,175,55,.2);
        }
        .gn-ph-not { border-color:#FFFFF rgba(192,192,192,.25); position: relative; opacity: .85; }
        .gn-ph-not::before { content: '✕'; position: absolute; top: 12px; right: 14px; color:#FFFFF rgba(192,192,192,.4); font-size: .9rem; }
        .gn-ph-is { border-color:#FFFFF rgba(244,197,66,.4); box-shadow: 0 0 22px rgba(244,197,66,.1); position: relative; }
        .gn-ph-is::before { content: '✓'; position: absolute; top: 12px; right: 14px; color:#FFFFF #F4C542; font-size: 1rem; font-weight: bold; }
        .gn-ph-split-tag { display: inline-block; font-family: 'DM Mono', monospace; font-size: .58rem; letter-spacing: .26em; padding: 4px 10px; border-radius: 4px; margin-bottom: .85rem; }
        .gn-ph-not .gn-ph-split-tag { color:#FFFFF #C0C0C0; background: rgba(192,192,192,.08); border: 1px solid rgba(192,192,192,.25); }
        .gn-ph-is .gn-ph-split-tag { color:#FFFFF #F4C542; background: rgba(244,197,66,.1); border: 1px solid rgba(244,197,66,.4); }
        .gn-ph-split-card p { font-family: 'Playfair Display', serif !important; font-size: 1.2rem !important; font-weight: 600 !important; line-height: 1.4 !important; margin: 0 !important; }
        .gn-ph-not p { color:#FFFFF rgba(240,234,216,.55) !important; text-decoration: line-through; }
        .gn-ph-is p { color:#FFFFF #F0EAD8 !important; }
      `}</style>
    </section>
  );
}

/* ════════════════ ROLE OF GROWTH PARTNERS ════════════════ */
function GrowthPartnersRole() {
  const [ref, on] = useReveal();

  const contributions = [
    { t: "Capital Member Onboarding", d: "Supporting structured onboarding of new participants into the MetaSynexa ecosystem.", icon: "M12 12 a4 4 0 1 0 0-8 a4 4 0 0 0 0 8 M4 22 c0-4.4 3.6-8 8-8 s8 3.6 8 8" },
    { t: "Framework Awareness", d: "Communicating the structured nature of the MetaSynexa Capital framework.", icon: "M3 12 h4 l3-7 4 14 3-7 h4" },
    { t: "Business Relationship Development", d: "Building professional relationships that support long-term ecosystem strength.", icon: "M8 9 a3 3 0 1 1 0-6 a3 3 0 0 1 0 6 M16 9 a3 3 0 1 1 0-6 a3 3 0 0 1 0 6 M3 20 c0-3 2.5-5 5-5 s5 2 5 5 M11 20 c0-3 2.5-5 5-5 s5 2 5 5" },
    { t: "Ecosystem Growth Support", d: "Contributing strategically to the expansion of the operational ecosystem.", icon: "M12 3 v18 M3 12 h18 M5.6 5.6 l12.8 12.8 M5.6 18.4 l12.8-12.8" },
    { t: "Strategic Network Expansion", d: "Acting as a structured contributor to the growth of MetaSynexa Capital.", icon: "M4 6 h16 M4 12 h16 M4 18 h16 M8 3 v18 M16 3 v18" },
  ];

  return (
    <section ref={ref} className="gn-rp">
      <div aria-hidden className="gn-rp-orb-1" />
      <div aria-hidden className="gn-rp-orb-2" />

      <div className="gn-rp-inner">
        <div className="gn-rp-head" style={{ animation: on ? "gnFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <div className="gn-rp-eb-wrap">
            <span className="gn-rp-eb-line" />
            <span className="gn-rp-eb-tx">THE ROLE OF GROWTH PARTNERS</span>
            <span className="gn-rp-eb-line" />
          </div>
          <h2 className="gn-rp-h2">Strategic Participation in <span className="gn-rp-grad">Business Expansion.</span></h2>
          <p className="gn-rp-lede">
            Growth Partners act as strategic contributors to the expansion of the MetaSynexa
            Capital ecosystem by supporting structured operational and relationship-driven growth.
          </p>
        </div>

        <div className="gn-rp-grid">
          {contributions.map((c, i) => (
            <article key={c.t} className="gn-rp-card" style={{ animation: on ? `gnFadeUp .9s ${.15 + i * .1}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <div className="gn-rp-glyph">
                <svg viewBox="0 0 24 24" fill="none" width="24" height="24">
                  <path d={c.icon} stroke="url(#gn-rp-grad)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  <defs><linearGradient id="gn-rp-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F4C542" /><stop offset="100%" stopColor="#00BFFF" /></linearGradient></defs>
                </svg>
              </div>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
              <span aria-hidden className="gn-rp-spine" />
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .gn-rp { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .gn-rp-orb-1 { position: absolute; top: 5%; left: -10%; width: 540px; height: 540px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.13), transparent 70%); }
        .gn-rp-orb-2 { position: absolute; bottom: 5%; right: -10%; width: 560px; height: 560px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }

        .gn-rp-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; }
        .gn-rp-head { text-align: center; margin-bottom: 3.5rem; max-width: 880px; margin-left: auto; margin-right: auto; }
        .gn-rp-eb-wrap { display: flex; align-items: center; justify-content: center; gap: 14px; margin-bottom: 1.25rem; }
        .gn-rp-eb-line { display: block; width: 60px; height: 1px; background: linear-gradient(90deg, transparent, rgba(212,175,55,.6), transparent); }
        .gn-rp-eb-tx { font-family: 'Cinzel', serif; font-size: .7rem; font-weight: 600; letter-spacing: .34em; color:#FFFFF #C9A84C; }
        .gn-rp-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color:#FFFFF #F0EAD8; line-height: 1.18; margin: 0 0 1.25rem; }
        .gn-rp-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .gn-rp-lede { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.8; color:#FFFFF rgba(240,234,216,.62); font-weight: 300; max-width: 780px; margin: 0 auto; }

        .gn-rp-grid { display: grid; gap: 1.5rem; grid-template-columns: 1fr; }
        @media (min-width: 700px) { .gn-rp-grid { grid-template-columns: 1fr 1fr; } }
        @media (min-width: 1080px) { .gn-rp-grid { grid-template-columns: repeat(3, 1fr); } }

        .gn-rp-card { position: relative; padding: 1.85rem 1.6rem; border-radius: 14px;
          background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.92));
          border: 1px solid rgba(212,175,55,.22);
          backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 26px 60px rgba(2,11,30,.55);
          transition: border-color .3s ease, transform .35s ease, box-shadow .35s ease;
          overflow: hidden;
        }
        .gn-rp-card:hover { border-color:#FFFFF rgba(0,191,255,.5); transform: translateY(-4px); box-shadow: 0 32px 70px rgba(2,11,30,.65), 0 0 28px rgba(0,191,255,.18); }
        .gn-rp-spine { position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: linear-gradient(180deg, transparent, #F4C542, #00BFFF, transparent); opacity: .4; }
        .gn-rp-card:hover .gn-rp-spine { opacity: .9; }

        .gn-rp-glyph { width: 52px; height: 52px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98)); border: 1px solid rgba(212,175,55,.5); margin-bottom: 1.1rem; }
        .gn-rp-card h3 { font-family: 'Playfair Display', serif; font-size: 1.25rem; font-weight: 600; color:#FFFFF #F0EAD8; line-height: 1.3; margin: 0 0 .75rem; }
        .gn-rp-card p { font-family: 'Cormorant Garamond', serif; font-size: 1.04rem; line-height: 1.7; color:#FFFFF rgba(240,234,216,.65); font-weight: 300; margin: 0; }
      `}</style>
    </section>
  );
}

/* ════════════════ REVENUE PARTICIPATION MODEL ════════════════ */
function RevenueModel() {
  const [ref, on] = useReveal();

  const models = [
    {
      n: "01",
      tag: "DIRECT ONBOARDING",
      title: "Partner Acquisition Incentive",
      body: "Growth Partners receive structured onboarding incentives for approved Capital Member participation within the MetaSynexa ecosystem. Participation incentives are aligned with the selected capital framework.",
      bullets: ["Structured onboarding incentives", "Aligned with capital framework", "Direct business expansion contribution"],
      icon: "M12 2 L20 6 V14 C20 18 16 21 12 22 C8 21 4 18 4 14 V6 Z",
    },
    {
      n: "02",
      tag: "PERFORMANCE-BASED",
      title: "Portfolio Performance Revenue Share",
      body: "Growth Partners may participate in structured revenue-sharing models based on operational performance frameworks and internal participation standards.",
      bullets: ["Performance-linked participation", "Operationally governed", "Aligned with ecosystem performance"],
      icon: "M3 12 H7 L9 6 L13 18 L15 12 H21",
    },
    {
      n: "03",
      tag: "MILESTONE-DRIVEN",
      title: "Growth Milestone Incentives",
      body: "MetaSynexa Capital recognizes structured performance milestones through strategic incentive systems designed to support long-term motivation and business development growth.",
      bullets: ["Incentive rewards", "Performance recognition", "Structured bonus participation", "Corporate reward systems"],
      icon: "M12 2 L14.5 8.5 L21 9 L16 13.5 L17.5 20 L12 16.5 L6.5 20 L8 13.5 L3 9 L9.5 8.5 Z",
    },
  ];

  return (
    <section ref={ref} className="gn-rv">
      <div aria-hidden className="gn-rv-orb-1" />
      <div aria-hidden className="gn-rv-orb-2" />
      <div aria-hidden className="gn-rv-grid" />

      <div className="gn-rv-inner">
        <div className="gn-rv-head" style={{ animation: on ? "gnFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="gn-rv-eb">REVENUE PARTICIPATION MODEL</span>
          <h2 className="gn-rv-h2">Structured Corporate <em>Revenue Opportunities.</em></h2>
          <p className="gn-rv-lede">
            MetaSynexa Capital provides structured corporate revenue participation models for
            Growth Partners based on operational contribution and ecosystem expansion. Our
            framework is designed around <strong>performance-based participation</strong> and
            structured contribution.
          </p>
        </div>

        <div className="gn-rv-list">
          {models.map((m, i) => (
            <article key={m.n} className="gn-rv-layer" style={{ animation: on ? `gnFadeUp .9s ${.2 + i * .14}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <header className="gn-rv-layer-head">
                <div className="gn-rv-glyph-wrap">
                  <span aria-hidden className="gn-rv-glyph-ring" />
                  <div className="gn-rv-glyph">
                    <svg viewBox="0 0 24 24" fill="none" width="24" height="24">
                      <path d={m.icon} stroke="url(#gn-rv-grad)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      <defs><linearGradient id="gn-rv-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F4C542" /><stop offset="100%" stopColor="#00BFFF" /></linearGradient></defs>
                    </svg>
                  </div>
                </div>
                <div className="gn-rv-layer-meta">
                  <span className="gn-rv-layer-tag">{m.tag}</span>
                  <h3>{m.title}</h3>
                </div>
                <span className="gn-rv-layer-num">{m.n}</span>
              </header>

              <p className="gn-rv-body">{m.body}</p>

              <div className="gn-rv-bullets">
                {m.bullets.map((b) => (
                  <span key={b} className="gn-rv-chip"><i /> {b}</span>
                ))}
              </div>

              <span aria-hidden className="gn-rv-spine" />
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .gn-rv { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .gn-rv-orb-1 { position: absolute; top: 5%; left: -10%; width: 540px; height: 540px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.13), transparent 70%); }
        .gn-rv-orb-2 { position: absolute; bottom: 5%; right: -10%; width: 560px; height: 560px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }
        .gn-rv-grid { position: absolute; inset: 0; pointer-events: none; opacity: .3;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%); -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
        }

        .gn-rv-inner { position: relative; z-index: 2; max-width: 1100px; margin: 0 auto; }
        .gn-rv-head { text-align: center; margin-bottom: 3.5rem; max-width: 880px; margin-left: auto; margin-right: auto; }
        .gn-rv-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color:#FFFFF #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .gn-rv-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color:#FFFFF #F0EAD8; line-height: 1.18; margin: 0 0 1.25rem; }
        .gn-rv-h2 em { font-style: italic; color:#FFFFF #D4AF37; }
        .gn-rv-lede { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.8; color:#FFFFF rgba(240,234,216,.62); font-weight: 300; max-width: 780px; margin: 0 auto; }
        .gn-rv-lede strong { font-weight: 500; color:#FFFFF #F0EAD8; }

        .gn-rv-list { display: grid; gap: 1.5rem; }

        .gn-rv-layer { position: relative; padding: 2rem 1.85rem 1.85rem; border-radius: 14px;
          background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.92));
          border: 1px solid rgba(212,175,55,.22);
          backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 26px 60px rgba(2,11,30,.55);
          transition: border-color .3s ease, transform .35s ease, box-shadow .35s ease;
          overflow: hidden;
        }
        .gn-rv-layer:hover { border-color:#FFFFF rgba(0,191,255,.55); transform: translateY(-4px); box-shadow: 0 32px 70px rgba(2,11,30,.65), 0 0 28px rgba(0,191,255,.18); }
        .gn-rv-spine { position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: linear-gradient(180deg, transparent, #F4C542, #00BFFF, transparent); opacity: .4; }
        .gn-rv-layer:hover .gn-rv-spine { opacity: .9; }

        .gn-rv-layer-head { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 1.25rem; margin-bottom: 1.25rem; padding-bottom: 1.25rem; border-bottom: 1px dashed rgba(212,175,55,.18); }

        .gn-rv-glyph-wrap { position: relative; width: 60px; height: 60px; flex-shrink: 0; }
        .gn-rv-glyph-ring { position: absolute; inset: -3px; border-radius: 50%; background: conic-gradient(from 0deg, transparent, rgba(212,175,55,.7), transparent 60%); mask: radial-gradient(circle, transparent 60%, black 62%); -webkit-mask: radial-gradient(circle, transparent 60%, black 62%); animation: gnSpin 6s linear infinite; }
        .gn-rv-glyph { position: relative; width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98)); border: 1px solid rgba(212,175,55,.5); }

        .gn-rv-layer-tag { display: inline-block; font-family: 'DM Mono', monospace; font-size: .62rem; letter-spacing: .26em; color:#FFFFF #F4C542; margin-bottom: .35rem; }
        .gn-rv-layer-meta h3 { font-family: 'Playfair Display', serif; font-size: clamp(1.2rem, 1.9vw, 1.45rem); font-weight: 600; color:#FFFFF #F0EAD8; line-height: 1.3; margin: 0; }
        .gn-rv-layer-num { font-family: 'Playfair Display', serif; font-style: italic; font-size: 3rem; line-height: 1; color:#FFFFF transparent; -webkit-text-stroke: 1px rgba(212,175,55,.35); user-select: none; }

        .gn-rv-body { font-family: 'Cormorant Garamond', serif; font-size: 1.06rem; line-height: 1.75; color:#FFFFF rgba(240,234,216,.65); font-weight: 300; margin: 0 0 1.25rem; }

        .gn-rv-bullets { display: flex; flex-wrap: wrap; gap: .5rem; }
        .gn-rv-chip { display: inline-flex; align-items: center; gap: 8px; padding: 7px 12px; border-radius: 6px; background: linear-gradient(160deg, rgba(6,19,37,.6), rgba(2,11,30,.78)); border: 1px solid rgba(212,175,55,.2); font-family: 'Cinzel', serif; font-size: .62rem; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; color:#FFFFF #C0C0C0; transition: border-color .25s ease, color .25s ease; }
        .gn-rv-chip:hover { border-color:#FFFFF rgba(0,191,255,.5); color:#FFFFF #00BFFF; }
        .gn-rv-chip i { width: 4px; height: 4px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 5px rgba(244,197,66,.6); }
      `}</style>
    </section>
  );
}

/* ════════════════ LEADERSHIP LADDER ════════════════ */
function LeadershipLadder() {
  const [ref, on] = useReveal();

  const ranks = [
    { n: "01", tier: "ENTRY", title: "Financial Associate", body: "Entry-level corporate growth role designed for ecosystem expansion support." },
    { n: "02", tier: "MID-LEVEL", title: "Financial Manager", body: "Mid-level leadership position focused on structured team growth and operational contribution." },
    { n: "03", tier: "ADVANCED", title: "Senior Financial Manager", body: "Advanced growth leadership role for performance-driven corporate contributors." },
    { n: "04", tier: "LEADERSHIP", title: "Financial Director", body: "Leadership-level strategic growth role within the MetaSynexa corporate ecosystem." },
    { n: "05", tier: "SENIOR", title: "Senior Financial Director", body: "Senior corporate leadership role designed for high-performing strategic growth contributors." },
    { n: "06", tier: "CHIEF", title: "Chief Financial Director", body: "The highest structured corporate recognition level within the MetaSynexa Capital growth framework." },
  ];

  return (
    <section ref={ref} className="gn-ld">
      <div aria-hidden className="gn-ld-orb-l" />
      <div aria-hidden className="gn-ld-orb-r" />

      <div className="gn-ld-inner">
        <div className="gn-ld-head" style={{ animation: on ? "gnFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="gn-ld-eb">LEADERSHIP RECOGNITION FRAMEWORK</span>
          <h2 className="gn-ld-h2">A Structured Path to <em>Leadership Growth.</em></h2>
          <p className="gn-ld-lede">
            MetaSynexa Capital has created a structured leadership recognition framework designed
            to support professional growth and corporate progression.
          </p>
        </div>

        <div className="gn-ld-ladder">
          {ranks.map((r, i) => (
            <article key={r.n} className="gn-ld-rank" style={{ animation: on ? `gnFadeUp .8s ${.15 + i * .09}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <div className="gn-ld-rank-l">
                <span className="gn-ld-rank-num">{r.n}</span>
                <span className="gn-ld-rank-bar" />
              </div>
              <div className="gn-ld-rank-body">
                <span className="gn-ld-rank-tier">{r.tier}</span>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </div>
              <div className="gn-ld-rank-r" aria-hidden>
                <svg width="44" height="44" viewBox="0 0 48 48" fill="none">
                  <defs><linearGradient id={`gn-ld-grad-${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F4C542" /><stop offset="100%" stopColor="#00BFFF" /></linearGradient></defs>
                  <path d="M24 4 L42 14 V34 L24 44 L6 34 V14 Z" stroke={`url(#gn-ld-grad-${i})`} strokeWidth="1.2" fill="none" />
                  <text x="24" y="29" textAnchor="middle" fontFamily="Cinzel, serif" fontSize="13" fontWeight="600" fill="#F4C542">{i + 1}</text>
                </svg>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .gn-ld { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .gn-ld-orb-l { position: absolute; top: 10%; left: -8%; width: 480px; height: 480px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.12), transparent 70%); }
        .gn-ld-orb-r { position: absolute; bottom: -10%; right: -8%; width: 520px; height: 520px; border-radius: 50%; filter: blur(70px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }

        .gn-ld-inner { position: relative; z-index: 2; max-width: 1100px; margin: 0 auto; }
        .gn-ld-head { text-align: center; margin-bottom: 3.5rem; max-width: 880px; margin-left: auto; margin-right: auto; }
        .gn-ld-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color:#FFFFF #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .gn-ld-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color:#FFFFF #F0EAD8; line-height: 1.18; margin: 0 0 1.25rem; }
        .gn-ld-h2 em { font-style: italic; color:#FFFFF #D4AF37; }
        .gn-ld-lede { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.8; color:#FFFFF rgba(240,234,216,.62); font-weight: 300; max-width: 780px; margin: 0 auto; }

        .gn-ld-ladder { display: grid; gap: 1rem; }

        .gn-ld-rank { display: grid; grid-template-columns: 60px 1fr auto; align-items: center; gap: 1.25rem; padding: 1.3rem 1.5rem;
          background: linear-gradient(160deg, rgba(6,19,37,.65), rgba(2,11,30,.82));
          border: 1px solid rgba(212,175,55,.2); border-radius: 12px;
          transition: border-color .3s ease, transform .3s ease, background .3s ease, box-shadow .3s ease;
        }
        .gn-ld-rank:hover { border-color:#FFFFF rgba(0,191,255,.55); transform: translateX(6px); background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.92)); box-shadow: 0 18px 38px rgba(2,11,30,.55), 0 0 22px rgba(0,191,255,.15); }

        .gn-ld-rank-l { display: flex; flex-direction: column; align-items: center; gap: .6rem; }
        .gn-ld-rank-num { font-family: 'Playfair Display', serif; font-style: italic; font-size: 1.6rem; color:#FFFFF #F4C542; line-height: 1; }
        .gn-ld-rank-bar { width: 1px; flex: 1; min-height: 30px; background: linear-gradient(180deg, rgba(212,175,55,.6), rgba(0,191,255,.3)); }

        .gn-ld-rank-body { min-width: 0; }
        .gn-ld-rank-tier { display: inline-block; font-family: 'DM Mono', monospace; font-size: .58rem; letter-spacing: .26em; color:#FFFFF #C9A84C; padding: 3px 10px; border-radius: 4px; background: rgba(212,175,55,.08); border: 1px solid rgba(212,175,55,.3); margin-bottom: .5rem; }
        .gn-ld-rank-body h3 { font-family: 'Playfair Display', serif; font-size: clamp(1.15rem, 1.8vw, 1.4rem); font-weight: 600; color:#FFFFF #F0EAD8; line-height: 1.3; margin: 0 0 .35rem; }
        .gn-ld-rank-body p { font-family: 'Cormorant Garamond', serif; font-size: 1.04rem; line-height: 1.65; color:#FFFFF rgba(240,234,216,.65); font-weight: 300; margin: 0; }

        .gn-ld-rank-r { flex-shrink: 0; }

        @media (max-width: 640px) {
          .gn-ld-rank { grid-template-columns: 44px 1fr; gap: .9rem; padding: 1.1rem 1.1rem; }
          .gn-ld-rank-r { display: none; }
          .gn-ld-rank-num { font-size: 1.35rem; }
        }
      `}</style>
    </section>
  );
}

/* ════════════════ WHY JOIN ════════════════ */
function WhyJoin() {
  const [ref, on] = useReveal();

  const reasons = [
    "Professional business growth",
    "Structured leadership opportunities",
    "Performance-based participation",
    "Corporate recognition systems",
    "Long-term professional development",
    "Leadership progression pathways",
  ];

  return (
    <section ref={ref} className="gn-wj">
      <div aria-hidden className="gn-wj-orb" />

      <div className="gn-wj-inner">
        <div className="gn-wj-head">
          <div style={{ animation: on ? "gnFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
            <span className="gn-wj-eb">WHY JOIN THE CORPORATE GROWTH NETWORK</span>
            <h2 className="gn-wj-h2">Structured Growth With <em>Professional Direction.</em></h2>
          </div>
          <p className="gn-wj-lede" style={{ animation: on ? "gnFadeUp .8s .15s ease both" : "none", opacity: on ? undefined : 0 }}>
            The MetaSynexa Corporate Growth Network is designed for individuals who want a
            disciplined ecosystem where business growth and leadership progression move together.
          </p>
        </div>

        <div className="gn-wj-grid">
          {reasons.map((s, i) => (
            <div key={s} className="gn-wj-row" style={{ animation: on ? `gnFadeUp .8s ${.2 + i * .07}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <span className="gn-wj-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="gn-wj-bar" />
              <span className="gn-wj-text">{s}</span>
              <span aria-hidden className="gn-wj-status">
                <span className="gn-wj-dot" /> ENABLED
              </span>
            </div>
          ))}
        </div>

        <p className="gn-wj-quote" style={{ animation: on ? "gnFadeUp .9s .9s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="gn-wj-quote-mark">“</span>
          Growth is not accidental. Growth is structured.
          <span className="gn-wj-quote-mark">”</span>
        </p>
      </div>

      <style>{`
        .gn-wj { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .gn-wj-orb { position: absolute; top: 25%; right: -10%; width: 520px; height: 520px; border-radius: 50%; filter: blur(75px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.13), transparent 70%); }

        .gn-wj-inner { position: relative; z-index: 2; max-width: 1100px; margin: 0 auto; }
        .gn-wj-head { display: grid; gap: 2.5rem; margin-bottom: 3rem; align-items: end; }
        @media (min-width: 900px) { .gn-wj-head { grid-template-columns: 1.1fr 1fr; } }

        .gn-wj-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color:#FFFFF #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .gn-wj-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color:#FFFFF #F0EAD8; line-height: 1.18; margin: 0; }
        .gn-wj-h2 em { font-style: italic; color:#FFFFF #D4AF37; }
        .gn-wj-lede { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.85; color:#FFFFF rgba(240,234,216,.6); font-weight: 300; margin: 0; }

        .gn-wj-grid { display: grid; gap: .65rem; }
        .gn-wj-row { display: grid; grid-template-columns: 36px 1px 1fr auto; align-items: center; gap: 1rem; padding: 1.1rem 1.5rem;
          background: linear-gradient(160deg, rgba(6,19,37,.55), rgba(2,11,30,.78));
          border: 1px solid rgba(212,175,55,.18); border-radius: 10px;
          transition: border-color .3s ease, transform .3s ease, background .3s ease;
        }
        .gn-wj-row:hover { border-color:#FFFFF rgba(0,191,255,.5); transform: translateX(6px); background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.92)); }
        .gn-wj-num { font-family: 'DM Mono', monospace; font-size: .72rem; letter-spacing: .14em; color:#FFFFF #F4C542; }
        .gn-wj-bar { width: 1px; height: 22px; background: linear-gradient(180deg, rgba(212,175,55,.6), rgba(0,191,255,.3)); }
        .gn-wj-text { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.5; color:#FFFFF #F0EAD8; font-weight: 400; }
        .gn-wj-status { display: inline-flex; align-items: center; gap: 8px; font-family: 'DM Mono', monospace; font-size: .58rem; letter-spacing: .24em; color:#FFFFF #C0C0C0; white-space: nowrap; }
        @media (max-width: 700px) { .gn-wj-status { display: none; } }
        .gn-wj-dot { width: 6px; height: 6px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 8px rgba(34,197,94,.7); animation: gnPulseDot 2s ease-in-out infinite; }

        .gn-wj-quote { text-align: center; margin: 3rem auto 0; max-width: 780px; font-family: 'Playfair Display', serif; font-style: italic; font-size: clamp(1.2rem, 1.9vw, 1.5rem); line-height: 1.6; color:#FFFFF #F0EAD8; }
        .gn-wj-quote-mark { color:#FFFFF #F4C542; font-size: 1.5em; opacity: .6; padding: 0 .25em; }
      `}</style>
    </section>
  );
}

/* ════════════════ CORPORATE STANDARDS ════════════════ */
function CorporateStandards() {
  const [ref, on] = useReveal();

  const standards = [
    "Accountability",
    "Professional conduct",
    "Performance discipline",
    "Structured business ethics",
    "Corporate leadership standards",
  ];

  return (
    <section ref={ref} className="gn-cs">
      <div aria-hidden className="gn-cs-orb" />

      <div className="gn-cs-inner" style={{ animation: on ? "gnFadeUp .9s ease both" : "none", opacity: on ? undefined : 0 }}>
        <div className="gn-cs-card">
          <header>
            <div className="gn-cs-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2 L20 6 V13 C20 17 16 21 12 22 C8 21 4 17 4 13 V6 Z" stroke="#F4C542" strokeWidth="1.4" fill="none" />
                <path d="M8 12 L11 15 L16 9" stroke="#F4C542" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
            </div>
            <div>
              <span className="gn-cs-eb">CORPORATE STANDARDS</span>
              <h2>Professional Growth With <em>Corporate Discipline.</em></h2>
            </div>
          </header>

          <div className="gn-cs-body">
            <p>
              All Growth Partners operate under structured internal standards designed to maintain
              <strong> professional conduct,</strong> strategic business discipline, and ecosystem
              integrity.
            </p>
            <p>The Corporate Growth Network is built on:</p>

            <div className="gn-cs-tags">
              {standards.map((s) => (
                <span key={s} className="gn-cs-tag"><i /> {s}</span>
              ))}
            </div>

            <p className="gn-cs-note">
              <span className="gn-cs-note-mark">§</span>
              Professional growth requires structured systems.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .gn-cs { position: relative; padding: clamp(4rem, 7vw, 6rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .gn-cs-orb { position: absolute; top: 30%; left: 50%; transform: translateX(-50%); width: 700px; height: 240px; pointer-events: none; filter: blur(85px); background: radial-gradient(ellipse, rgba(244,197,66,.1), transparent 70%); }

        .gn-cs-inner { position: relative; z-index: 2; max-width: 1000px; margin: 0 auto; }
        .gn-cs-card { padding: 2.5rem 2rem; border-radius: 16px;
          background: linear-gradient(160deg, rgba(6,19,37,.85), rgba(2,11,30,.95));
          border: 1px solid rgba(244,197,66,.35);
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 28px 60px rgba(2,11,30,.55), 0 0 28px rgba(244,197,66,.08);
        }
        .gn-cs-card header { display: flex; align-items: center; gap: 1.25rem; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px dashed rgba(244,197,66,.22); }
        .gn-cs-icon { display: inline-flex; align-items: center; justify-content: center; width: 56px; height: 56px; border-radius: 50%; flex-shrink: 0; background: linear-gradient(160deg, rgba(244,197,66,.15), rgba(2,11,30,.95)); border: 1px solid rgba(244,197,66,.5); box-shadow: inset 0 0 12px rgba(244,197,66,.15); }

        .gn-cs-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .62rem; letter-spacing: .3em; color:#FFFFF #F4C542; padding: 4px 12px; border: 1px solid rgba(244,197,66,.4); border-radius: 4px; background: rgba(244,197,66,.08); margin-bottom: .65rem; }
        .gn-cs-card h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.5rem, 2.6vw, 2rem); font-weight: 600; color:#FFFFF #F0EAD8; margin: 0; line-height: 1.25; }
        .gn-cs-card h2 em { font-style: italic; color:#FFFFF #D4AF37; }

        .gn-cs-body p { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.85; color:#FFFFF rgba(240,234,216,.65); font-weight: 300; margin: 0 0 1.25rem; }
        .gn-cs-body p strong { font-weight: 500; color:#FFFFF #F0EAD8; }

        .gn-cs-tags { display: flex; flex-wrap: wrap; gap: .55rem; margin-bottom: 1.5rem; }
        .gn-cs-tag { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 6px; background: linear-gradient(160deg, rgba(6,19,37,.6), rgba(2,11,30,.78)); border: 1px solid rgba(212,175,55,.3); font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color:#FFFFF #F0EAD8; transition: border-color .25s ease, color .25s ease; }
        .gn-cs-tag:hover { border-color:#FFFFF rgba(0,191,255,.55); color:#FFFFF #00BFFF; }
        .gn-cs-tag i { width: 5px; height: 5px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 6px rgba(244,197,66,.7); }

        .gn-cs-note { display: flex; align-items: flex-start; gap: 14px; padding: 1.25rem 1.5rem; margin: 0 !important; border-radius: 10px;
          background: linear-gradient(160deg, rgba(244,197,66,.08), rgba(2,11,30,.6));
          border: 1px solid rgba(244,197,66,.3);
          font-family: 'Cinzel', serif !important; font-size: .8rem !important; font-weight: 600 !important; letter-spacing: .12em; line-height: 1.6 !important; color:#FFFFF #F4C542 !important; text-transform: uppercase;
        }
        .gn-cs-note-mark { display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; background: rgba(244,197,66,.2); border: 1px solid rgba(244,197,66,.5); color:#FFFFF #F4C542; font-family: 'DM Mono', monospace; font-size: .9rem; flex-shrink: 0; }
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
    e.currentTarget.style.setProperty("--gnx", `${x}%`);
    e.currentTarget.style.setProperty("--gny", `${y}%`);
  };

  return (
    <section ref={ref} className="gn-cta">
      <div aria-hidden className="gn-cta-orb-1" />
      <div aria-hidden className="gn-cta-orb-2" />
      <div aria-hidden className="gn-cta-grid" />

      <div className="gn-cta-inner" style={{ animation: on ? "gnFadeUp .9s ease both" : "none", opacity: on ? undefined : 0 }}>
        <span className="gn-cta-eb">CLOSING STATEMENT</span>
        <h2 className="gn-cta-h2">Building More Than <span className="gn-cta-grad">Business Growth.</span></h2>
        <p className="gn-cta-sub">
          MetaSynexa Capital believes growth should create both organizational expansion and
          individual professional advancement. Through the Corporate Growth Network, we aim to
          create a stronger ecosystem where business growth and leadership development move
          together.
        </p>
        <p className="gn-cta-quote">
          <em>Build growth through structure.</em>
        </p>

        <div className="gn-cta-divider" />

        <h3 className="gn-cta-h3">Become Part of the MetaSynexa <em>Corporate Growth Network.</em></h3>
        <p className="gn-cta-sub2">
          Explore structured pathways for professional and leadership-driven growth within the
          MetaSynexa Capital ecosystem.
        </p>

        <div className="gn-cta-actions">
          <Link to="/register" className="gn-cta-btn-primary" onMouseMove={onMove}>
            <span aria-hidden className="gn-cta-spot" />
            Join the Growth Network
            <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link to="/contact" className="gn-cta-btn-ghost">
            Speak to Our Team
            <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>

      <style>{`
        .gn-cta { position: relative; padding: clamp(5rem, 9vw, 8rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#020B1E 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .gn-cta-orb-1 { position: absolute; top: -10%; left: -10%; width: 540px; height: 540px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.16), transparent 70%); }
        .gn-cta-orb-2 { position: absolute; bottom: -15%; right: -10%; width: 580px; height: 580px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.15), transparent 70%); }
        .gn-cta-grid { position: absolute; inset: 0; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%);
        }

        .gn-cta-inner { position: relative; z-index: 2; max-width: 920px; margin: 0 auto; text-align: center; }
        .gn-cta-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color:#FFFFF #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.5rem; }
        .gn-cta-h2 { font-family: 'Playfair Display', serif; font-size: clamp(2.2rem, 4.6vw, 3.6rem); color:#FFFFF #F0EAD8; line-height: 1.15; margin: 0 0 1.5rem; }
        .gn-cta-h2 em { font-style: italic; color:#FFFFF #D4AF37; }
        .gn-cta-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .gn-cta-sub { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; line-height: 1.85; color:#FFFFF rgba(240,234,216,.65); font-weight: 300; max-width: 760px; margin: 0 auto 1.5rem; }
        .gn-cta-quote { font-family: 'Playfair Display', serif; font-size: clamp(1.2rem, 1.8vw, 1.45rem); line-height: 1.6; color:#FFFFF #F0EAD8; max-width: 700px; margin: 0 auto; }
        .gn-cta-quote em { font-style: italic; }

        .gn-cta-divider { width: 100px; height: 1px; margin: 3rem auto; background: linear-gradient(90deg, transparent, #D4AF37, #00BFFF, transparent); }

        .gn-cta-h3 { font-family: 'Playfair Display', serif; font-size: clamp(1.6rem, 2.6vw, 2rem); font-weight: 600; color:#FFFFF #F0EAD8; margin: 0 0 1rem; line-height: 1.3; }
        .gn-cta-h3 em { font-style: italic; color:#FFFFF #D4AF37; }
        .gn-cta-sub2 { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.75; color:#FFFFF rgba(240,234,216,.6); font-weight: 300; max-width: 700px; margin: 0 auto 2.5rem; }

        .gn-cta-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
        .gn-cta-btn-primary, .gn-cta-btn-ghost { display: inline-flex; align-items: center; gap: 10px; padding: 16px 32px; border-radius: 6px; font-family: 'Cinzel', serif; font-size: .76rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; cursor: pointer; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease, color .25s ease; border: none; text-decoration: none; }
        .gn-cta-btn-primary { position: relative; overflow: hidden; background: linear-gradient(135deg, #B8860B 0%, #D4AF37 50%, #F4C542 100%); color:#FFFFF #020B1E; box-shadow: 0 6px 22px rgba(212,175,55,.32); }
        .gn-cta-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(244,197,66,.5), 0 0 22px rgba(0,191,255,.18); }
        .gn-cta-spot { position: absolute; inset: 0; pointer-events: none; opacity: 0; background: radial-gradient(140px circle at var(--gnx,50%) var(--gny,50%), rgba(240,234,216,.3), transparent 60%); transition: opacity .3s ease; }
        .gn-cta-btn-primary:hover .gn-cta-spot { opacity: 1; }
        .gn-cta-btn-ghost { background: transparent; color:#FFFFF #F0EAD8; border: 1px solid rgba(212,175,55,.4); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
        .gn-cta-btn-ghost:hover { border-color:#FFFFF rgba(0,191,255,.6); transform: translateY(-2px); box-shadow: 0 8px 22px rgba(0,191,255,.2); color: #00BFFF; }
      `}</style>
    </section>
  );
}

/* ════════════════ PAGE ════════════════ */
export default function GrowthNetwork() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <MetaHeader />
      <main>
        <GnHero />
        <GrowthPhilosophy />
        <GrowthPartnersRole />
        <RevenueModel />
        <LeadershipLadder />
        <WhyJoin />
        <CorporateStandards />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
