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
function InsHero() {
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

    // Animated candlestick / market chart bars
    const W = () => canvas.width;
    const H = () => canvas.height;
    const bars = 36;
    const data = Array.from({ length: bars }, () => Math.random() * 0.5 + 0.2);
    let shift = 0;

    const draw = () => {
      ctx.clearRect(0, 0, W(), H());
      const bw = W() / bars;
      shift += 0.5;
      if (shift > bw) { data.shift(); data.push(Math.random() * 0.5 + 0.2); shift = 0; }
      for (let i = 0; i < bars; i++) {
        const x = i * bw - shift;
        const h = data[i] * H() * 0.6;
        const y = H() / 2 - h / 2;
        const up = i % 2 === 0;
        ctx.fillStyle = up ? "rgba(244,197,66,0.1)" : "rgba(0,191,255,0.01)";
        ctx.fillRect(x + bw * 0.18, y, bw * 0.64, h);
        ctx.strokeStyle = up ? "rgba(244,197,66,0.24)" : "rgba(0,191,255,0.22)";
        ctx.lineWidth = 1 * devicePixelRatio;
        ctx.beginPath();
        ctx.moveTo(x + bw * 0.5, y - 10 * devicePixelRatio);
        ctx.lineTo(x + bw * 0.5, y + h + 10 * devicePixelRatio);
        ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section className="ins-hero">
      <canvas ref={canvasRef} className="ins-hero-canvas" />
      <div aria-hidden className="ins-hero-grid" />
      <div aria-hidden className="ins-hero-vignette" />
      <div aria-hidden className="ins-hero-orb ins-hero-orb-l" />
      <div aria-hidden className="ins-hero-orb ins-hero-orb-r" />

      {/* Open book / knowledge watermark */}
      <svg aria-hidden className="ins-hero-mark" viewBox="0 0 240 200" fill="none">
        <defs>
          <linearGradient id="ins-hero-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4C542" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00BFFF" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path d="M20 50 C50 38, 90 38, 120 56 C150 38, 190 38, 220 50 L220 170 C190 158, 150 158, 120 176 C90 158, 50 158, 20 170 Z"
          stroke="url(#ins-hero-g)" strokeWidth="1.2" fill="none" />
        <path d="M120 56 L120 176" stroke="url(#ins-hero-g)" strokeWidth="1.2" />
        {[68, 84, 100].map((y, i) => (
          <g key={`l-${i}`}>
            <line x1="36" y1={y} x2="106" y2={y - 4} stroke="rgba(212,175,55,.22)" strokeWidth="0.7" />
            <line x1="134" y1={y - 4} x2="204" y2={y} stroke="rgba(212,175,55,.22)" strokeWidth="0.7" />
          </g>
        ))}
        {/* signal spark on right page */}
        <path d="M138 134 L156 118 L168 128 L190 102" stroke="#00BFFF" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
        <circle cx="190" cy="102" r="3" fill="#F4C542" />
      </svg>

      <div className="ins-hero-inner">
        <div className="ins-hero-eb" style={{ animation: mounted ? "insFadeUp .8s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span className="ins-hero-eb-bk">[</span>
          <span className="ins-hero-eb-tx">INSIGHTS · METASYNEXA · CAPITAL</span>
          <span className="ins-hero-eb-bk">]</span>
        </div>

        <h1 className="ins-hero-h1" style={{ animation: mounted ? "insFadeUp 1s .15s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          Market Intelligence &amp; <em>Strategic</em>
          <br /><span className="ins-hero-grad">Insights.</span>
        </h1>

        <p className="ins-hero-sub" style={{ animation: mounted ? "insFadeUp 1s .35s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          The Insights section of MetaSynexa Capital is designed to provide strategic educational
          content, market awareness, and disciplined financial thinking for Capital Members and
          corporate professionals.
        </p>

        <p className="ins-hero-motto" style={{ animation: mounted ? "insFadeUp 1s .5s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span>Knowledge Builds</span>
          <span className="ins-hero-motto-sep">·</span>
          <span>Stronger Decisions.</span>
        </p>

        <div className="ins-hero-meta" style={{ animation: mounted ? "insFadeUp 1s .65s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span><i /> Strategic Education</span>
          <span><i /> Market Awareness</span>
          <span><i /> Disciplined Thinking</span>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@400;500;600&display=swap');

        @keyframes insFadeUp { from { opacity:0; transform: translateY(28px); } to { opacity:1; transform: translateY(0); } }
        @keyframes insGridShift { 0% { background-position: 0 0, 0 0; } 100% { background-position: 60px 60px, 60px 60px; } }
        @keyframes insPulse { 0%,100% { opacity: .6; } 50% { opacity: 1; } }
        @keyframes insSpin { to { transform: rotate(360deg); } }
        @keyframes insPulseDot { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .5; transform: scale(.85); } }
        @keyframes insFloat { 0%,100% { transform: translate(-50%, -50%) translateY(0); } 50% { transform: translate(-50%, -50%) translateY(-10px); } }

        .ins-hero { position: relative; width: 100%; min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(160deg,#020B1E 0%,#061325 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ins-hero-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }
        .ins-hero-grid { position: absolute; inset: 0; z-index: 1; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%);
          animation: insGridShift 30s linear infinite;
        }
        .ins-hero-vignette { position: absolute; inset: 0; z-index: 2; pointer-events: none; background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(2,11,30,.05) 0%, rgba(2,11,30,.4) 60%, rgba(2,11,30,.78) 100%); }
        .ins-hero-orb { position: absolute; border-radius: 50%; pointer-events: none; z-index: 1; filter: blur(60px); }
        .ins-hero-orb-l { top: 18%; left: -8%; width: 420px; height: 420px; background: radial-gradient(circle, rgba(212,175,55,.18) 0%, transparent 70%); }
        .ins-hero-orb-r { bottom: 14%; right: -8%; width: 460px; height: 460px; background: radial-gradient(circle, rgba(0,191,255,.16) 0%, transparent 70%); }
        .ins-hero-mark { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: clamp(380px, 52vw, 620px); height: auto; z-index: 1; pointer-events: none; opacity: .3; animation: insFloat 11s ease-in-out infinite; filter: drop-shadow(0 0 30px rgba(244,197,66,.1)); }

        .ins-hero-inner { position: relative; z-index: 4; max-width: 1100px; padding: 0 clamp(1.25rem, 5vw, 4rem); text-align: center; }
        .ins-hero-eb { display: inline-flex; align-items: center; gap: 14px; padding: 8px 18px; margin-bottom: 2rem; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; background: linear-gradient(135deg, rgba(6,19,37,.7), rgba(2,11,30,.78)); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
        .ins-hero-eb-bk { font-family: 'DM Mono', monospace; color:#FFFFF#FFFFF #F4C542; font-size: .85rem; }
        .ins-hero-eb-tx { font-family: 'Cinzel', serif; font-size: .65rem; font-weight: 600; letter-spacing: .32em; color:#FFFFF #C0C0C0; }

        .ins-hero-h1 { font-family: 'Playfair Display', serif; font-weight: 600; font-size: clamp(2.2rem, 5.4vw, 4.4rem); line-height: 1.08; color:#FFFFF #F0EAD8; letter-spacing: -.01em; margin: 0 0 1.75rem; }
        .ins-hero-h1 em { font-style: italic; color:#FFFFF#FFFFF rgba(240,234,216,.78); }
        .ins-hero-grad { background: linear-gradient(135deg, #B8860B 0%, #D4AF37 35%, #F4C542 65%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .ins-hero-sub { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(1.05rem, 1.6vw, 1.28rem); line-height: 1.8; color:#FFFFF rgba(240,234,216,.65); max-width: 880px; margin: 0 auto 2rem; }

        .ins-hero-motto { display: inline-flex; align-items: center; gap: 14px; flex-wrap: wrap; justify-content: center; padding: 12px 24px; margin: 0 auto 2rem; border: 1px solid rgba(212,175,55,.4); border-radius: 4px; background: linear-gradient(135deg, rgba(244,197,66,.08), rgba(0,191,255,.06)); }
        .ins-hero-motto span { font-family: 'Cinzel', serif; font-size: .75rem; font-weight: 600; letter-spacing: .26em; text-transform: uppercase; color:#FFFFF #F0EAD8; }
        .ins-hero-motto-sep { color:#FFFFF #F4C542 !important; }

        .ins-hero-meta { display: inline-flex; gap: 1.75rem; flex-wrap: wrap; justify-content: center; }
        .ins-hero-meta span { display: inline-flex; align-items: center; gap: 8px; font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .26em; text-transform: uppercase; color:#FFFFF #C0C0C0; }
        .ins-hero-meta i { width: 6px; height: 6px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.7); animation: insPulse 2.4s ease-in-out infinite; }
        .ins-hero-meta span:nth-child(2) i { background: #00BFFF; box-shadow: 0 0 10px rgba(0,191,255,.7); animation-delay: .8s; }
        .ins-hero-meta span:nth-child(3) i { background: #D4AF37; box-shadow: 0 0 10px rgba(212,175,55,.7); animation-delay: 1.6s; }
      `}</style>
    </section>
  );
}

/* ════════════════ TOPIC GRID — WHAT YOU WILL FIND HERE ════════════════ */
function InsightsTopics() {
  const [ref, on] = useReveal();

  const topics = [
    {
      n: "01",
      tag: "RISK",
      title: "Risk Intelligence",
      body: "Understanding risk structures, market volatility, and disciplined financial participation.",
      icon: "M12 2 L20 6 V14 C20 18 16 21 12 22 C8 21 4 18 4 14 V6 Z M9 12 l2.2 2.2 L15 10",
    },
    {
      n: "02",
      tag: "PSYCHOLOGY",
      title: "Market Psychology",
      body: "How market sentiment, behavior, and emotional decision-making affect financial outcomes.",
      icon: "M8 4 a4 4 0 0 0 0 8 a4 4 0 0 0 0 -8 M3 21 c0-3.5 2.5-6 5-6 s5 2.5 5 6 M14 8 h7 M14 12 h5 M14 16 h6",
    },
    {
      n: "03",
      tag: "INTELLIGENCE",
      title: "AI in Financial Intelligence",
      body: "How artificial intelligence strengthens analytical systems and market intelligence.",
      icon: "M6 9 V15 M18 9 V15 M9 6 H15 M9 18 H15 M6 6 H8 M16 6 H18 M6 18 H8 M16 18 H18 M9 9 H15 V15 H9 Z",
    },
    {
      n: "04",
      tag: "STRATEGY",
      title: "Portfolio Strategy",
      body: "Strategic capital allocation principles and disciplined portfolio structures.",
      icon: "M3 21 V3 M3 21 H21 M7 17 V11 M11 17 V8 M15 17 V13 M19 17 V6",
    },
    {
      n: "05",
      tag: "DISCIPLINE",
      title: "Financial Discipline",
      body: "Building stronger habits for long-term strategic financial participation.",
      icon: "M12 2 V6 M12 22 V18 M2 12 H6 M22 12 H18 M5 5 L8 8 M19 19 L16 16 M5 19 L8 16 M19 5 L16 8 M12 8 a4 4 0 1 1 0 8 a4 4 0 0 1 0 -8",
    },
    {
      n: "06",
      tag: "WEALTH",
      title: "Wealth Intelligence",
      body: "Structured thinking around financial growth and strategic participation frameworks.",
      icon: "M4 19 L10 13 L14 17 L20 9 M20 9 H15 M20 9 V14",
    },
  ];

  return (
    <section ref={ref} className="ins-tp">
      <div aria-hidden className="ins-tp-orb-1" />
      <div aria-hidden className="ins-tp-orb-2" />
      <div aria-hidden className="ins-tp-grid" />

      <div className="ins-tp-inner">
        <div className="ins-tp-head" style={{ animation: on ? "insFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <div className="ins-tp-eb-wrap">
            <span className="ins-tp-eb-line" />
            <span className="ins-tp-eb-tx">WHAT YOU WILL FIND HERE</span>
            <span className="ins-tp-eb-line" />
          </div>
          <h2 className="ins-tp-h2">Six Streams of <span className="ins-tp-grad">Strategic Intelligence.</span></h2>
          <p className="ins-tp-lede">
            Each stream is curated to strengthen disciplined financial thinking — built for Capital
            Members and corporate professionals who treat knowledge as part of growth.
          </p>
        </div>

        <div className="ins-tp-grid-cards">
          {topics.map((t, i) => (
            <article key={t.n} className="ins-tp-card" style={{ animation: on ? `insFadeUp .9s ${.15 + i * .08}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <header className="ins-tp-card-head">
                <div className="ins-tp-glyph-wrap">
                  <span aria-hidden className="ins-tp-glyph-ring" />
                  <div className="ins-tp-glyph">
                    <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
                      <path d={t.icon} stroke="url(#ins-tp-grad)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      <defs><linearGradient id="ins-tp-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F4C542" /><stop offset="100%" stopColor="#00BFFF" /></linearGradient></defs>
                    </svg>
                  </div>
                </div>
                <span className="ins-tp-num">{t.n}</span>
              </header>

              <span className="ins-tp-tag">{t.tag}</span>
              <h3>{t.title}</h3>
              <p>{t.body}</p>

              <span aria-hidden className="ins-tp-spine" />
              <span className="ins-tp-explore">
                Explore Stream
                <svg width="12" height="8" viewBox="0 0 16 8" fill="none">
                  <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .ins-tp { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ins-tp-orb-1 { position: absolute; top: 5%; left: -10%; width: 540px; height: 540px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.13), transparent 70%); }
        .ins-tp-orb-2 { position: absolute; bottom: 5%; right: -10%; width: 560px; height: 560px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }
        .ins-tp-grid { position: absolute; inset: 0; pointer-events: none; opacity: .3;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%); -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
        }

        .ins-tp-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; }
        .ins-tp-head { text-align: center; margin-bottom: 3.5rem; max-width: 880px; margin-left: auto; margin-right: auto; }
        .ins-tp-eb-wrap { display: flex; align-items: center; justify-content: center; gap: 14px; margin-bottom: 1.25rem; }
        .ins-tp-eb-line { display: block; width: 60px; height: 1px; background: linear-gradient(90deg, transparent, rgba(212,175,55,.6), transparent); }
        .ins-tp-eb-tx { font-family: 'Cinzel', serif; font-size: .7rem; font-weight: 600; letter-spacing: .34em; color:#FFFFF #C9A84C; }
        .ins-tp-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color:#FFFFF #F0EAD8; line-height: 1.18; margin: 0 0 1.25rem; }
        .ins-tp-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .ins-tp-lede { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.8; color:#FFFFF rgba(240,234,216,.62); font-weight: 300; max-width: 780px; margin: 0 auto; }

        .ins-tp-grid-cards { display: grid; gap: 1.4rem; grid-template-columns: 1fr; }
        @media (min-width: 720px) { .ins-tp-grid-cards { grid-template-columns: 1fr 1fr; } }
        @media (min-width: 1080px) { .ins-tp-grid-cards { grid-template-columns: repeat(3, 1fr); } }

        .ins-tp-card { position: relative; padding: 1.85rem 1.6rem 1.6rem; border-radius: 14px;
          background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.92));
          border: 1px solid rgba(212,175,55,.22);
          backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 26px 60px rgba(2,11,30,.55);
          transition: border-color .3s ease, transform .35s ease, box-shadow .35s ease;
          overflow: hidden;
          display: flex; flex-direction: column;
        }
        .ins-tp-card:hover { border-color:#FFFFF rgba(0,191,255,.55); transform: translateY(-4px); box-shadow: 0 32px 70px rgba(2,11,30,.65), 0 0 28px rgba(0,191,255,.18); }
        .ins-tp-spine { position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: linear-gradient(180deg, transparent, #F4C542, #00BFFF, transparent); opacity: .4; }
        .ins-tp-card:hover .ins-tp-spine { opacity: .9; }

        .ins-tp-card-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.1rem; }
        .ins-tp-glyph-wrap { position: relative; width: 52px; height: 52px; flex-shrink: 0; }
        .ins-tp-glyph-ring { position: absolute; inset: -3px; border-radius: 50%; background: conic-gradient(from 0deg, transparent, rgba(212,175,55,.7), transparent 60%); mask: radial-gradient(circle, transparent 60%, black 62%); -webkit-mask: radial-gradient(circle, transparent 60%, black 62%); animation: insSpin 6s linear infinite; }
        .ins-tp-glyph { position: relative; width: 52px; height: 52px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98)); border: 1px solid rgba(212,175,55,.5); }
        .ins-tp-num { font-family: 'Playfair Display', serif; font-style: italic; font-size: 2.2rem; line-height: 1; color:#FFFFF transparent; -webkit-text-stroke: 1px rgba(212,175,55,.35); user-select: none; }

        .ins-tp-tag { display: inline-block; font-family: 'DM Mono', monospace; font-size: .58rem; letter-spacing: .26em; color:#FFFFF #F4C542; padding: 3px 9px; border-radius: 4px; background: rgba(244,197,66,.08); border: 1px solid rgba(244,197,66,.3); margin-bottom: .65rem; align-self: flex-start; }
        .ins-tp-card h3 { font-family: 'Playfair Display', serif; font-size: 1.3rem; font-weight: 600; color:#FFFFF #F0EAD8; line-height: 1.3; margin: 0 0 .65rem; }
        .ins-tp-card p { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; line-height: 1.7; color:#FFFFF rgba(240,234,216,.65); font-weight: 300; margin: 0 0 1.25rem; flex: 1; }

        .ins-tp-explore { display: inline-flex; align-items: center; gap: 8px; font-family: 'Cinzel', serif; font-size: .62rem; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color:#FFFFF #C9A84C; padding-top: .85rem; border-top: 1px dashed rgba(212,175,55,.18); transition: color .3s ease, gap .3s ease; }
        .ins-tp-card:hover .ins-tp-explore { color:#FFFFF #00BFFF; gap: 12px; }
      `}</style>
    </section>
  );
}

/* ════════════════ FEATURED INSIGHTS ════════════════ */
function FeaturedInsights() {
  const [ref, on] = useReveal();

  const items = [
    {
      stream: "RISK INTELLIGENCE",
      date: "VOL. 12 · 2026",
      read: "8 MIN READ",
      title: "The Discipline of Drawdown: Why Controlled Loss Is the First Form of Profit.",
      excerpt: "Sustainable financial participation begins not with maximising upside but with structuring downside. A look at how disciplined drawdown frameworks shape long-term capital integrity.",
    },
    {
      stream: "MARKET PSYCHOLOGY",
      date: "VOL. 11 · 2026",
      read: "6 MIN READ",
      title: "Conviction vs Confirmation: Reading Sentiment Without Becoming Part of It.",
      excerpt: "Most market mistakes are emotional before they are analytical. We examine how to separate conviction from crowd-confirmation under volatility.",
    },
    {
      stream: "AI · INTELLIGENCE",
      date: "VOL. 10 · 2026",
      read: "9 MIN READ",
      title: "Signal Over Noise: Where AI Strengthens Analytical Systems — and Where It Should Not Decide.",
      excerpt: "Artificial intelligence sharpens scanning, recognition, and probability modelling. Final accountability still requires human strategic judgment.",
    },
    {
      stream: "PORTFOLIO STRATEGY",
      date: "VOL. 09 · 2026",
      read: "7 MIN READ",
      title: "Allocation Architecture: Building Portfolios That Survive Their Own Performance.",
      excerpt: "How disciplined allocation principles protect a portfolio from its best and worst quarters alike — and create the conditions for compounding.",
    },
  ];

  return (
    <section ref={ref} className="ins-fi">
      <div aria-hidden className="ins-fi-orb" />

      <div className="ins-fi-inner">
        <div className="ins-fi-head">
          <div style={{ animation: on ? "insFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
            <span className="ins-fi-eb">FEATURED INSIGHTS</span>
            <h2 className="ins-fi-h2">Recent <em>Reading</em> From the Desk.</h2>
          </div>
          <p className="ins-fi-lede" style={{ animation: on ? "insFadeUp .8s .15s ease both" : "none", opacity: on ? undefined : 0 }}>
            A curated rotation of strategic notes, market commentary, and disciplined frameworks
            published for the MetaSynexa community.
          </p>
        </div>

        <div className="ins-fi-grid">
          {items.map((a, i) => (
            <article key={a.title} className="ins-fi-card" style={{ animation: on ? `insFadeUp .9s ${.2 + i * .1}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <div className="ins-fi-meta">
                <span className="ins-fi-stream">{a.stream}</span>
                <span className="ins-fi-dot" />
                <span className="ins-fi-date">{a.date}</span>
                <span className="ins-fi-dot" />
                <span className="ins-fi-read">{a.read}</span>
              </div>
              <h3>{a.title}</h3>
              <p>{a.excerpt}</p>
              <span className="ins-fi-read-more">
                Read Article
                <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
                  <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span aria-hidden className="ins-fi-corner" />
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .ins-fi { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ins-fi-orb { position: absolute; top: 20%; left: 50%; transform: translateX(-50%); width: 760px; height: 280px; pointer-events: none; filter: blur(85px); background: radial-gradient(ellipse, rgba(212,175,55,.13), transparent 70%); }

        .ins-fi-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; }
        .ins-fi-head { display: grid; gap: 2.5rem; margin-bottom: 3rem; align-items: end; }
        @media (min-width: 900px) { .ins-fi-head { grid-template-columns: 1.1fr 1fr; } }
        .ins-fi-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color:#FFFFF #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .ins-fi-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color:#FFFFF #F0EAD8; line-height: 1.18; margin: 0; }
        .ins-fi-h2 em { font-style: italic; color:#FFFFF #D4AF37; }
        .ins-fi-lede { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.85; color:#FFFFF rgba(240,234,216,.6); font-weight: 300; margin: 0; }

        .ins-fi-grid { display: grid; gap: 1.4rem; grid-template-columns: 1fr; }
        @media (min-width: 820px) { .ins-fi-grid { grid-template-columns: 1fr 1fr; } }

        .ins-fi-card { position: relative; padding: 1.85rem 1.75rem; border-radius: 14px;
          background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.92));
          border: 1px solid rgba(212,175,55,.22);
          backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 26px 60px rgba(2,11,30,.55);
          transition: border-color .3s ease, transform .35s ease, box-shadow .35s ease;
          overflow: hidden;
        }
        .ins-fi-card:hover { border-color:#FFFFF rgba(0,191,255,.55); transform: translateY(-4px); box-shadow: 0 32px 70px rgba(2,11,30,.65), 0 0 28px rgba(0,191,255,.18); }
        .ins-fi-corner { position: absolute; top: 0; right: 0; width: 60px; height: 60px; pointer-events: none;
          background: linear-gradient(225deg, rgba(244,197,66,.18), transparent 55%);
        }

        .ins-fi-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 1rem; }
        .ins-fi-stream { font-family: 'Cinzel', serif; font-size: .58rem; font-weight: 600; letter-spacing: .24em; color:#FFFFF #F4C542; padding: 3px 9px; border-radius: 4px; background: rgba(244,197,66,.08); border: 1px solid rgba(244,197,66,.3); }
        .ins-fi-dot { width: 3px; height: 3px; border-radius: 50%; background: rgba(212,175,55,.5); }
        .ins-fi-date, .ins-fi-read { font-family: 'DM Mono', monospace; font-size: .58rem; letter-spacing: .22em; color:#FFFFF #C0C0C0; text-transform: uppercase; }

        .ins-fi-card h3 { font-family: 'Playfair Display', serif; font-size: clamp(1.2rem, 1.9vw, 1.45rem); font-weight: 600; color:#FFFFF #F0EAD8; line-height: 1.35; margin: 0 0 .85rem; }
        .ins-fi-card p { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; line-height: 1.75; color:#FFFFF rgba(240,234,216,.65); font-weight: 300; margin: 0 0 1.25rem; }

        .ins-fi-read-more { display: inline-flex; align-items: center; gap: 8px; font-family: 'Cinzel', serif; font-size: .64rem; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color:#FFFFF #C9A84C; padding-top: .85rem; border-top: 1px dashed rgba(212,175,55,.18); transition: color .3s ease, gap .3s ease; }
        .ins-fi-card:hover .ins-fi-read-more { color:#FFFFF #00BFFF; gap: 12px; }
      `}</style>
    </section>
  );
}

/* ════════════════ WHY INSIGHTS MATTER ════════════════ */
function WhyInsightsMatter() {
  const [ref, on] = useReveal();

  const lines = [
    { tx: "Markets evolve.", k: "MARKETS" },
    { tx: "Knowledge creates adaptability.", k: "KNOWLEDGE" },
    { tx: "Strategic education strengthens better decision-making.", k: "EDUCATION" },
    { tx: "Disciplined thinking improves long-term participation quality.", k: "DISCIPLINE" },
  ];

  return (
    <section ref={ref} className="ins-wh">
      <div aria-hidden className="ins-wh-orb" />

      <div className="ins-wh-inner">
        <div className="ins-wh-head" style={{ animation: on ? "insFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="ins-wh-eb">WHY INSIGHTS MATTER</span>
          <h2 className="ins-wh-h2">Knowledge <em>Remains Part of</em> Growth.</h2>
        </div>

        <div className="ins-wh-card" style={{ animation: on ? "insFadeUp .9s .2s ease both" : "none", opacity: on ? undefined : 0 }}>
          <div className="ins-wh-rows">
            {lines.map((l, i) => (
              <div key={l.k} className="ins-wh-row" style={{ animation: on ? `insFadeUp .8s ${.25 + i * .12}s ease both` : "none", opacity: on ? undefined : 0 }}>
                <span className="ins-wh-key">{l.k}</span>
                <span className="ins-wh-bar" />
                <span className="ins-wh-tx">{l.tx}</span>
              </div>
            ))}
          </div>

          <p className="ins-wh-quote">
            <span className="ins-wh-quote-mark">“</span>
            At MetaSynexa Capital, knowledge remains part of growth.
            <span className="ins-wh-quote-mark">”</span>
          </p>
        </div>
      </div>

      <style>{`
        .ins-wh { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ins-wh-orb { position: absolute; top: 25%; right: -10%; width: 520px; height: 520px; border-radius: 50%; filter: blur(75px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.13), transparent 70%); }

        .ins-wh-inner { position: relative; z-index: 2; max-width: 1000px; margin: 0 auto; }
        .ins-wh-head { text-align: center; margin-bottom: 3rem; }
        .ins-wh-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color:#FFFFF #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .ins-wh-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem); color:#FFFFF #F0EAD8; line-height: 1.18; margin: 0; }
        .ins-wh-h2 em { font-style: italic; color:#FFFFF #D4AF37; }

        .ins-wh-card { padding: 2.75rem clamp(1.5rem, 4vw, 3rem); border-radius: 18px;
          background: linear-gradient(160deg, rgba(6,19,37,.85), rgba(2,11,30,.95));
          border: 1px solid rgba(212,175,55,.32);
          backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
          box-shadow: 0 36px 80px rgba(2,11,30,.6);
        }

        .ins-wh-rows { display: grid; gap: .75rem; margin-bottom: 2rem; }
        .ins-wh-row { display: grid; grid-template-columns: 130px 1px 1fr; align-items: center; gap: 1.25rem; padding: 1rem 1.4rem;
          background: linear-gradient(160deg, rgba(6,19,37,.55), rgba(2,11,30,.78));
          border: 1px solid rgba(212,175,55,.18); border-radius: 10px;
          transition: border-color .3s ease, transform .3s ease, background .3s ease;
        }
        .ins-wh-row:hover { border-color:#FFFFF rgba(0,191,255,.5); transform: translateX(6px); background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.92)); }
        .ins-wh-key { font-family: 'Cinzel', serif; font-size: .62rem; font-weight: 600; letter-spacing: .26em; color:#FFFFF #F4C542; text-transform: uppercase; }
        .ins-wh-bar { width: 1px; height: 22px; background: linear-gradient(180deg, rgba(212,175,55,.6), rgba(0,191,255,.3)); }
        .ins-wh-tx { font-family: 'Playfair Display', serif; font-style: italic; font-size: clamp(1rem, 1.6vw, 1.18rem); line-height: 1.5; color:#FFFFF #F0EAD8; font-weight: 400; }

        @media (max-width: 640px) {
          .ins-wh-row { grid-template-columns: 1fr; gap: .35rem; padding: 1rem 1.1rem; }
          .ins-wh-bar { display: none; }
        }

        .ins-wh-quote { text-align: center; margin: 0; font-family: 'Playfair Display', serif; font-style: italic; font-size: clamp(1.2rem, 1.9vw, 1.5rem); line-height: 1.6; color:#FFFFF #F0EAD8; }
        .ins-wh-quote-mark { color:#FFFFF #F4C542; font-size: 1.5em; opacity: .6; padding: 0 .25em; }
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
    e.currentTarget.style.setProperty("--insx", `${x}%`);
    e.currentTarget.style.setProperty("--insy", `${y}%`);
  };

  return (
    <section ref={ref} className="ins-cta">
      <div aria-hidden className="ins-cta-orb-1" />
      <div aria-hidden className="ins-cta-orb-2" />
      <div aria-hidden className="ins-cta-grid" />

      <div className="ins-cta-inner" style={{ animation: on ? "insFadeUp .9s ease both" : "none", opacity: on ? undefined : 0 }}>
        <span className="ins-cta-eb">CONTINUE READING</span>
        <h2 className="ins-cta-h2">Knowledge <em>Builds</em> <span className="ins-cta-grad">Stronger Decisions.</span></h2>
        <p className="ins-cta-sub">
          Strategic education strengthens better decision-making and improves long-term
          participation quality. Explore our most recent strategic notes, market commentary, and
          disciplined frameworks.
        </p>

        <div className="ins-cta-actions">
          <button className="ins-cta-btn-primary" onMouseMove={onMove}>
            <span aria-hidden className="ins-cta-spot" />
            Explore Latest Insights
            <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className="ins-cta-btn-ghost">
            Subscribe to Briefings
            <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        .ins-cta { position: relative; padding: clamp(5rem, 9vw, 8rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#020B1E 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .ins-cta-orb-1 { position: absolute; top: -10%; left: -10%; width: 540px; height: 540px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.16), transparent 70%); }
        .ins-cta-orb-2 { position: absolute; bottom: -15%; right: -10%; width: 580px; height: 580px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.15), transparent 70%); }
        .ins-cta-grid { position: absolute; inset: 0; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%);
        }

        .ins-cta-inner { position: relative; z-index: 2; max-width: 920px; margin: 0 auto; text-align: center; }
        .ins-cta-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color:#FFFFF #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.5rem; }
        .ins-cta-h2 { font-family: 'Playfair Display', serif; font-size: clamp(2.2rem, 4.6vw, 3.6rem); color:#FFFFF #F0EAD8; line-height: 1.15; margin: 0 0 1.5rem; }
        .ins-cta-h2 em { font-style: italic; color:#FFFFF #D4AF37; }
        .ins-cta-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .ins-cta-sub { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; line-height: 1.85; color:#FFFFF rgba(240,234,216,.65); font-weight: 300; max-width: 760px; margin: 0 auto 2.5rem; }

        .ins-cta-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
        .ins-cta-btn-primary, .ins-cta-btn-ghost { display: inline-flex; align-items: center; gap: 10px; padding: 16px 32px; border-radius: 6px; font-family: 'Cinzel', serif; font-size: .76rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; cursor: pointer; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease, color .25s ease; border: none; text-decoration: none; }
        .ins-cta-btn-primary { position: relative; overflow: hidden; background: linear-gradient(135deg, #B8860B 0%, #D4AF37 50%, #F4C542 100%); color:#FFFFF #020B1E; box-shadow: 0 6px 22px rgba(212,175,55,.32); }
        .ins-cta-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(244,197,66,.5), 0 0 22px rgba(0,191,255,.18); }
        .ins-cta-spot { position: absolute; inset: 0; pointer-events: none; opacity: 0; background: radial-gradient(140px circle at var(--insx,50%) var(--insy,50%), rgba(240,234,216,.3), transparent 60%); transition: opacity .3s ease; }
        .ins-cta-btn-primary:hover .ins-cta-spot { opacity: 1; }
        .ins-cta-btn-ghost { background: transparent; color:#FFFFF #F0EAD8; border: 1px solid rgba(212,175,55,.4); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
        .ins-cta-btn-ghost:hover { border-color:#FFFFF rgba(0,191,255,.6); transform: translateY(-2px); box-shadow: 0 8px 22px rgba(0,191,255,.2); color:#FFFFF #00BFFF; }
      `}</style>
    </section>
  );
}

/* ════════════════ PAGE ════════════════ */
export default function Insights() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <MetaHeader />
      <main>
        <InsHero />
        <InsightsTopics />
        <FeaturedInsights />
        <WhyInsightsMatter />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
