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
function HiwHero() {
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
    <section className="hw-hero">
      <canvas ref={canvasRef} className="hw-hero-canvas" />
      <div aria-hidden className="hw-hero-grid" />
      <div aria-hidden className="hw-hero-vignette" />
      <div aria-hidden className="hw-hero-orb hw-hero-orb-l" />
      <div aria-hidden className="hw-hero-orb hw-hero-orb-r" />

      <div className="hw-hero-inner">
        <div className="hw-hero-eb" style={{ animation: mounted ? "hwFadeUp .8s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span className="hw-hero-eb-bk">[</span>
          <span className="hw-hero-eb-tx">HOW IT WORKS · METASYNEXA · CAPITAL</span>
          <span className="hw-hero-eb-bk">]</span>
        </div>

        <h1 className="hw-hero-h1" style={{ animation: mounted ? "hwFadeUp 1s .15s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          A Structured <em>Participation Journey</em>
          <br />Built on <span className="hw-hero-grad">Process and Discipline.</span>
        </h1>

        <p className="hw-hero-sub" style={{ animation: mounted ? "hwFadeUp 1s .35s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          MetaSynexa Capital follows a structured operational framework designed to create
          clarity, discipline, and strategic transparency throughout the capital participation
          journey. From onboarding to portfolio activation and performance monitoring, every stage
          follows a defined operational process governed by internal standards, market intelligence
          systems, and risk management protocols.
        </p>

        <div className="hw-hero-meta" style={{ animation: mounted ? "hwFadeUp 1s .55s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span><i /> 07 Operational Stages</span>
          <span><i /> Defined Process</span>
          <span><i /> Internal Governance</span>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@400;500;600&display=swap');

        @keyframes hwFadeUp { from { opacity:0; transform: translateY(28px); } to { opacity:1; transform: translateY(0); } }
        @keyframes hwGridShift { 0% { background-position: 0 0, 0 0; } 100% { background-position: 60px 60px, 60px 60px; } }
        @keyframes hwPulse { 0%,100% { opacity: .6; } 50% { opacity: 1; } }
        @keyframes hwSpin { to { transform: rotate(360deg); } }
        @keyframes hwPulseDot { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .5; transform: scale(.85); } }

        .hw-hero { position: relative; width: 100%; min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(160deg,#020B1E 0%,#061325 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .hw-hero-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }
        .hw-hero-grid { position: absolute; inset: 0; z-index: 1; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 30%, transparent 80%);
          animation: hwGridShift 30s linear infinite;
        }
        .hw-hero-vignette { position: absolute; inset: 0; z-index: 2; pointer-events: none; background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(2,11,30,.05) 0%, rgba(2,11,30,.4) 60%, rgba(2,11,30,.78) 100%); }
        .hw-hero-orb { position: absolute; border-radius: 50%; pointer-events: none; z-index: 1; filter: blur(60px); }
        .hw-hero-orb-l { top: 18%; left: -8%; width: 420px; height: 420px; background: radial-gradient(circle, rgba(212,175,55,.18) 0%, transparent 70%); }
        .hw-hero-orb-r { bottom: 14%; right: -8%; width: 460px; height: 460px; background: radial-gradient(circle, rgba(0,191,255,.16) 0%, transparent 70%); }

        .hw-hero-inner { position: relative; z-index: 4; max-width: 1100px; padding: 0 clamp(1.25rem, 5vw, 4rem); text-align: center; }
        .hw-hero-eb { display: inline-flex; align-items: center; gap: 14px; padding: 8px 18px; margin-bottom: 2rem; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; background: linear-gradient(135deg, rgba(6,19,37,.7), rgba(2,11,30,.78)); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
        .hw-hero-eb-bk { font-family: 'DM Mono', monospace;color:#FFFFFF#FFFF; font-size: .85rem; }
        .hw-hero-eb-tx { font-family: 'Cinzel', serif; font-size: .65rem; font-weight: 600; letter-spacing: .32em;color:#FFFFFFFF#FFFF; }

        .hw-hero-h1 { font-family: 'Playfair Display', serif; font-weight: 600; font-size: clamp(2.2rem, 5.4vw, 4.5rem); line-height: 1.08;color:#FFFFFFFF#FFFF; letter-spacing: -.01em; margin: 0 0 1.75rem; }
        .hw-hero-h1 em { font-style: italic;color:#FFFFFFFF#FFFF; }
        .hw-hero-grad { background: linear-gradient(135deg, #B8860B 0%, #D4AF37 35%, #F4C542 65%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFFF transparent;color:#FFFFFFFF transparent; font-style: italic; }
        .hw-hero-sub { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(1.05rem, 1.6vw, 1.28rem); line-height: 1.8;color:#FFFFFFFF rgba(240,234,216,.65); max-width: 860px; margin: 0 auto 2.5rem; }

        .hw-hero-meta { display: inline-flex; gap: 1.75rem; flex-wrap: wrap; justify-content: center; }
        .hw-hero-meta span { display: inline-flex; align-items: center; gap: 8px; font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .26em; text-transform: uppercase;color:#FFFFFFFF#FFFF; }
        .hw-hero-meta i { width: 6px; height: 6px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.7); animation: hwPulse 2.4s ease-in-out infinite; }
        .hw-hero-meta span:nth-child(2) i { background: #00BFFF; box-shadow: 0 0 10px rgba(0,191,255,.7); animation-delay: .8s; }
        .hw-hero-meta span:nth-child(3) i { background: #D4AF37; box-shadow: 0 0 10px rgba(212,175,55,.7); animation-delay: 1.6s; }
      `}</style>
    </section>
  );
}

/* ════════════════ JOURNEY STEPS ════════════════ */
function JourneySteps() {
  const [ref, on] = useReveal();

  const steps = [
    {
      step: "STEP 01", title: "Initial Consultation & Framework Introduction",
      body: "The journey begins with a strategic consultation process where prospective Capital Members are introduced to the MetaSynexa Capital framework, participation models, operational philosophy, and internal participation standards. This stage is designed to provide complete operational transparency.",
      bullets: ["Framework structure", "Participation models", "Risk governance principles", "Performance structure", "Participation eligibility"],
      icon: "M12 2 L21 7 V17 L12 22 L3 17 V7 Z M12 8 L12 16 M8 12 L16 12",
    },
    {
      step: "STEP 02", title: "Registration & Verification",
      body: "Eligible participants complete the onboarding process through structured registration and verification protocols. This process may include internal compliance checks, identity verification, and operational eligibility review — helping maintain operational discipline and ecosystem integrity.",
      bullets: ["Basic registration", "Identity verification", "Internal review", "Participation approval"],
      icon: "M8 3 H16 V21 H8 Z M8 8 L16 8 M10 13 L13 16 L18 11",
    },
    {
      step: "STEP 03", title: "Portfolio Activation",
      body: "Once approved, the selected capital framework is activated based on the participant's chosen capital participation model. At this stage, the participant becomes an active Capital Member within the MetaSynexa ecosystem.",
      bullets: ["Plan confirmation", "Activation processing", "Capital allocation initiation", "Internal framework alignment"],
      icon: "M12 2 L21 12 L12 22 L3 12 Z M9 12 L11 14 L15 10",
    },
    {
      step: "STEP 04", title: "Strategic Capital Allocation",
      body: "After activation, capital is structured under the selected participation framework and aligned with internal market strategy systems. Capital deployment is governed through disciplined internal allocation protocols designed to support controlled market participation. Every allocation follows structured internal discipline.",
      bullets: ["Strategic allocation principles", "Risk-governed deployment", "Market intelligence systems", "Internal exposure control"],
      icon: "M3 18 L8 13 L13 16 L21 6 M14 6 H21 V13",
    },
    {
      step: "STEP 05", title: "Dual Intelligence Market Operations",
      body: "Once active, the operational market process begins under MetaSynexa Capital's Dual Intelligence Trading Architecture — combining human strategic depth with AI analytical precision. This integrated model supports stronger operational precision and market adaptability.",
      isDual: true,
      dual: [
        { tag: "HUMAN · TRADING DESK", body: "Strategic market analysis, execution planning, and market positioning under senior practitioner oversight." },
        { tag: "AI · INTELLIGENCE SYSTEMS", body: "Pattern analysis, signal generation, trend evaluation, and analytical market support in real-time." },
      ],
      icon: "M6 12 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M3 12 H6 M18 12 H21 M12 3 V6 M12 18 V21",
    },
    {
      step: "STEP 06", title: "Performance Monitoring & Governance",
      body: "All operational activity remains under active internal monitoring and governance. This stage ensures operational discipline remains consistent throughout the participation cycle.",
      bullets: ["Market performance review", "Portfolio monitoring", "Risk validation", "Exposure management", "Drawdown governance", "Strategic performance analysis"],
      icon: "M4 18 L8 14 L11 16 L16 10 L20 13 M4 4 V20 H20",
    },
    {
      step: "STEP 07", title: "Participation Cycle Completion",
      body: "At the completion of the selected participation cycle, the operational framework reaches its scheduled review and completion phase. Cycle completion remains governed by the selected participation framework and operational terms.",
      bullets: ["Framework cycle is reviewed", "Performance outcomes are assessed", "Participation structure is closed or renewed (subject to internal policy)"],
      icon: "M12 2 L15 9 L22 10 L17 15 L18 22 L12 18 L6 22 L7 15 L2 10 L9 9 Z",
    },
  ];

  return (
    <section ref={ref} className="hw-js">
      <div aria-hidden className="hw-js-orb-1" />
      <div aria-hidden className="hw-js-orb-2" />
      <div aria-hidden className="hw-js-grid-bg" />

      <div className="hw-js-inner">
        <div className="hw-js-head" style={{ animation: on ? "hwFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <div className="hw-js-eb-wrap">
            <span className="hw-js-eb-line" />
            <span className="hw-js-eb-tx">07 OPERATIONAL STAGES</span>
            <span className="hw-js-eb-line" />
          </div>
          <h2 className="hw-js-h2">The <em>Capital Member</em> journey, end to end.</h2>
        </div>

        <ol className="hw-js-list">
          <span aria-hidden className="hw-js-spine" style={{ height: on ? "100%" : "0%" }} />

          {steps.map((s, i) => (
            <li key={s.step} className="hw-js-step" style={{ animation: on ? `hwFadeUp .9s ${.2 + i * .1}s ease both` : "none", opacity: on ? undefined : 0 }}>
              <span aria-hidden className="hw-js-node-wrap">
                <span aria-hidden className="hw-js-node-ring" />
                <span aria-hidden className="hw-js-node">
                  <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
                    <path d={s.icon} stroke="url(#hw-step-grad)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    <defs><linearGradient id="hw-step-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F4C542" /><stop offset="100%" stopColor="#00BFFF" /></linearGradient></defs>
                  </svg>
                </span>
              </span>

              <article className="hw-js-card">
                <header className="hw-js-card-head">
                  <span className="hw-js-step-tag">{s.step}</span>
                  <span className="hw-js-step-rule" />
                  <span className="hw-js-step-no">{String(i + 1).padStart(2, "0")} / 07</span>
                </header>

                <h3 className="hw-js-step-title">{s.title}</h3>
                <p className="hw-js-step-body">{s.body}</p>

                {s.isDual ? (
                  <div className="hw-js-dual">
                    {s.dual.map((d, j) => (
                      <div key={d.tag} className={`hw-js-dual-card ${j === 0 ? "hw-js-dual-gold" : "hw-js-dual-cyan"}`}>
                        <span className="hw-js-dual-tag">{d.tag}</span>
                        <p>{d.body}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="hw-js-bullets">
                    {s.bullets.map((b) => (
                      <li key={b}><span className="hw-js-bullet-dot" /> {b}</li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>

      <style>{`
        .hw-js { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .hw-js-orb-1 { position: absolute; top: 5%; left: -8%; width: 480px; height: 480px; border-radius: 50%; filter: blur(75px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.12), transparent 70%); }
        .hw-js-orb-2 { position: absolute; bottom: 5%; right: -8%; width: 500px; height: 500px; border-radius: 50%; filter: blur(75px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.13), transparent 70%); }
        .hw-js-grid-bg { position: absolute; inset: 0; pointer-events: none; opacity: .3;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%); -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
        }

        .hw-js-inner { position: relative; z-index: 2; max-width: 1080px; margin: 0 auto; }
        .hw-js-head { text-align: center; margin-bottom: 4rem; }
        .hw-js-eb-wrap { display: flex; align-items: center; justify-content: center; gap: 14px; margin-bottom: 1.25rem; }
        .hw-js-eb-line { display: block; width: 60px; height: 1px; background: linear-gradient(90deg, transparent, rgba(212,175,55,.6), transparent); }
        .hw-js-eb-tx { font-family: 'Cinzel', serif; font-size: .7rem; font-weight: 600; letter-spacing: .34em;color:#FFFFFFFF#FFFF; }
        .hw-js-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.6vw, 2.8rem);color:#FFFFFFFF#FFFF; line-height: 1.18; margin: 0; }
        .hw-js-h2 em { font-style: italic;color:#FFFFFFFF#FFFF; }

        .hw-js-list { position: relative; list-style: none; padding: 0; margin: 0; display: grid; gap: 2rem; }
        .hw-js-spine { position: absolute; left: 30px; top: 0; width: 2px;
          background: linear-gradient(180deg, rgba(212,175,55,0), rgba(212,175,55,.5) 12%, rgba(0,191,255,.5) 50%, rgba(212,175,55,.5) 88%, rgba(212,175,55,0));
          transition: height 2s ease .4s; box-shadow: 0 0 10px rgba(212,175,55,.3);
        }

        .hw-js-step { position: relative; display: grid; grid-template-columns: 60px 1fr; gap: 1.5rem; align-items: flex-start; }

        .hw-js-node-wrap { position: relative; width: 60px; height: 60px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
        .hw-js-node-ring { position: absolute; inset: -2px; border-radius: 50%;
          background: conic-gradient(from 0deg, transparent, rgba(212,175,55,.7), transparent 60%);
          mask: radial-gradient(circle, transparent 60%, black 62%); -webkit-mask: radial-gradient(circle, transparent 60%, black 62%);
          animation: hwSpin 6s linear infinite;
        }
        .hw-js-node { position: relative; width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
          background: linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98));
          border: 1px solid rgba(212,175,55,.55);
          box-shadow: 0 0 14px rgba(244,197,66,.18), inset 0 0 12px rgba(244,197,66,.08);
        }

        .hw-js-card { position: relative; padding: 1.85rem 1.85rem; border-radius: 14px;
          background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.92));
          border: 1px solid rgba(212,175,55,.22);
          backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 26px 60px rgba(2,11,30,.55);
          transition: border-color .3s ease, transform .35s ease, box-shadow .35s ease;
          flex: 1;
        }
        .hw-js-card:hover { border-color:#FFFFFF rgba(0,191,255,.55); transform: translateY(-4px); box-shadow: 0 32px 70px rgba(2,11,30,.65), 0 0 26px rgba(0,191,255,.18); }

        .hw-js-card-head { display: flex; align-items: center; gap: 14px; margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px dashed rgba(212,175,55,.2); }
        .hw-js-step-tag { font-family: 'DM Mono', monospace; font-size: .68rem; letter-spacing: .26em; padding: 5px 12px; border-radius: 4px;color:#FFFFFF#FFFF; background: rgba(244,197,66,.1); border: 1px solid rgba(244,197,66,.4); flex-shrink: 0; }
        .hw-js-step-rule { flex: 1; height: 1px; background: linear-gradient(90deg, rgba(212,175,55,.4), transparent); }
        .hw-js-step-no { font-family: 'Playfair Display', serif; font-style: italic; font-size: 1rem;color:#FFFFFFFF#FFFF; flex-shrink: 0; }

        .hw-js-step-title { font-family: 'Playfair Display', serif; font-size: clamp(1.25rem, 2vw, 1.55rem); font-weight: 600;color:#FFFFFFFF#FFFF; line-height: 1.3; margin: 0 0 1rem; }
        .hw-js-step-body { font-family: 'Cormorant Garamond', serif; font-size: 1.06rem; line-height: 1.75;color:#FFFFFFFF rgba(240,234,216,.65); font-weight: 300; margin: 0 0 1.25rem; }

        .hw-js-bullets { list-style: none; padding: 0; margin: 0; display: grid; gap: .55rem; grid-template-columns: 1fr; padding-top: 1rem; border-top: 1px dashed rgba(212,175,55,.16); }
        @media (min-width: 600px) { .hw-js-bullets { grid-template-columns: 1fr 1fr; } }
        .hw-js-bullets li { display: flex; align-items: center; gap: 10px; font-family: 'Cinzel', serif; font-size: .7rem; font-weight: 500; letter-spacing: .12em; text-transform: uppercase;color:#FFFFFFFF#FFFF; }
        .hw-js-bullet-dot { width: 5px; height: 5px; border-radius: 50%; background: #00BFFF; box-shadow: 0 0 6px rgba(0,191,255,.5); flex-shrink: 0; }

        .hw-js-dual { display: grid; gap: 1rem; grid-template-columns: 1fr; padding-top: 1rem; border-top: 1px dashed rgba(212,175,55,.16); }
        @media (min-width: 700px) { .hw-js-dual { grid-template-columns: 1fr 1fr; } }
        .hw-js-dual-card { padding: 1.1rem 1.25rem; border-radius: 10px;
          background: linear-gradient(160deg, rgba(6,19,37,.6), rgba(2,11,30,.78));
          border: 1px solid rgba(212,175,55,.25);
        }
        .hw-js-dual-gold { border-color:#FFFFFF rgba(244,197,66,.4); }
        .hw-js-dual-cyan { border-color:#FFFFFF rgba(0,191,255,.4); }
        .hw-js-dual-tag { display: inline-block; font-family: 'DM Mono', monospace; font-size: .58rem; letter-spacing: .26em; padding: 3px 9px; border-radius: 4px; margin-bottom: .65rem; }
        .hw-js-dual-gold .hw-js-dual-tag {color:#FFFFFF#FFFF; background: rgba(244,197,66,.12); border: 1px solid rgba(244,197,66,.4); }
        .hw-js-dual-cyan .hw-js-dual-tag {color:#FFFFFFFF#FFFF; background: rgba(0,191,255,.12); border: 1px solid rgba(0,191,255,.4); }
        .hw-js-dual-card p { font-family: 'Cormorant Garamond', serif; font-size: 1rem; line-height: 1.65;color:#FFFFFFFF rgba(240,234,216,.66); font-weight: 300; margin: 0; }
      `}</style>
    </section>
  );
}

/* ════════════════ TRANSPARENCY ════════════════ */
function OperationalTransparency() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="hw-tr">
      <div aria-hidden className="hw-tr-orb" />
      <div aria-hidden className="hw-tr-grid" />

      <div className="hw-tr-inner">
        <div className="hw-tr-grid-2">
          <div className="hw-tr-side" style={{ animation: on ? "hwFadeUp .9s ease both" : "none", opacity: on ? undefined : 0 }}>
            <span className="hw-tr-eb">OPERATIONAL TRANSPARENCY</span>
            <h2 className="hw-tr-h2">Built on <em>Process,</em><br />Not Assumptions.</h2>
            <span aria-hidden className="hw-tr-rule" />
          </div>

          <div className="hw-tr-body" style={{ animation: on ? "hwFadeUp .9s .2s ease both" : "none", opacity: on ? undefined : 0 }}>
            <p>
              MetaSynexa Capital follows a <strong>process-driven ecosystem</strong> where every stage of
              participation is structured, reviewed, and strategically governed.
            </p>
            <p>
              From onboarding to completion, operational clarity remains central to the participant
              experience.
            </p>
            <p className="hw-tr-quote">
              <span className="hw-tr-quote-mark">“</span>
              We believe structured systems create stronger long-term participation frameworks.
              <span className="hw-tr-quote-mark">”</span>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .hw-tr { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .hw-tr-orb { position: absolute; top: 30%; right: -10%; width: 560px; height: 560px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.13), transparent 70%); }
        .hw-tr-grid { position: absolute; inset: 0; pointer-events: none; opacity: .35;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%); -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
        }

        .hw-tr-inner { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; }
        .hw-tr-grid-2 { display: grid; gap: 3rem; grid-template-columns: 1fr; }
        @media (min-width: 900px) { .hw-tr-grid-2 { grid-template-columns: 1fr 1.4fr; gap: 4rem; align-items: start; } }

        .hw-tr-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em;color:#FFFFFFFF#FFFF; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.25rem; }
        .hw-tr-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.4vw, 2.8rem);color:#FFFFFFFF#FFFF; line-height: 1.18; margin: 0 0 1.5rem; }
        .hw-tr-h2 em { font-style: italic;color:#FFFFFFFF#FFFF; }
        .hw-tr-rule { display: block; height: 1px; width: 100px; background: linear-gradient(90deg, #D4AF37, #00BFFF, transparent); }

        .hw-tr-body p { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; line-height: 1.85;color:#FFFFFFFF rgba(240,234,216,.66); font-weight: 300; margin: 0 0 1.25rem; }
        .hw-tr-body p strong { font-weight: 500;color:#FFFFFFFF#FFFF; }
        .hw-tr-quote { font-family: 'Playfair Display', serif !important; font-style: italic; font-size: 1.3rem !important; line-height: 1.6 !important;color:#FFFFFFFF#FFFF !important; padding: 1.5rem 0 0 !important; border-top: 1px dashed rgba(212,175,55,.2); margin-top: 1rem !important; }
        .hw-tr-quote-mark {color:#FFFFFF#FFFF; opacity: .6; font-size: 1.5em; padding: 0 .2em; }
      `}</style>
    </section>
  );
}

/* ════════════════ IMPORTANT NOTE ════════════════ */
function ImportantNote() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="hw-no">
      <div aria-hidden className="hw-no-orb" />

      <div className="hw-no-inner" style={{ animation: on ? "hwFadeUp .9s ease both" : "none", opacity: on ? undefined : 0 }}>
        <div className="hw-no-card">
          <header>
            <div className="hw-no-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#00BFFF" strokeWidth="1.5" />
                <path d="M12 8 V13" stroke="#00BFFF" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="12" cy="16.5" r="0.9" fill="#00BFFF" />
              </svg>
            </div>
            <div>
              <span className="hw-no-eb">IMPORTANT NOTE</span>
              <h2>Informed Participation <em>Matters.</em></h2>
            </div>
          </header>

          <div className="hw-no-body">
            <p>
              Every Capital Member is encouraged to understand the complete <strong>framework structure,
              operational process, and risk governance model</strong> before participation.
            </p>
            <p>
              Our objective is to maintain transparency, discipline, and operational clarity across
              the entire MetaSynexa ecosystem.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .hw-no { position: relative; padding: clamp(4rem, 7vw, 6rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .hw-no-orb { position: absolute; top: 30%; left: 50%; transform: translateX(-50%); width: 700px; height: 240px; pointer-events: none; filter: blur(85px); background: radial-gradient(ellipse, rgba(0,191,255,.12), transparent 70%); }

        .hw-no-inner { position: relative; z-index: 2; max-width: 1000px; margin: 0 auto; }
        .hw-no-card { padding: 2.5rem 2rem; border-radius: 16px;
          background: linear-gradient(160deg, rgba(6,19,37,.85), rgba(2,11,30,.95));
          border: 1px solid rgba(0,191,255,.32);
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 28px 60px rgba(2,11,30,.55), 0 0 28px rgba(0,191,255,.1);
        }
        .hw-no-card header { display: flex; align-items: center; gap: 1.25rem; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px dashed rgba(0,191,255,.22); }
        .hw-no-icon { display: inline-flex; align-items: center; justify-content: center; width: 56px; height: 56px; border-radius: 50%; flex-shrink: 0;
          background: linear-gradient(160deg, rgba(0,191,255,.15), rgba(2,11,30,.95));
          border: 1px solid rgba(0,191,255,.5);
          box-shadow: inset 0 0 12px rgba(0,191,255,.15);
        }

        .hw-no-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .62rem; letter-spacing: .3em;color:#FFFFFF; padding: 4px 12px; border: 1px solid rgba(0,191,255,.4); border-radius: 4px; background: rgba(0,191,255,.08); margin-bottom: .65rem; }
        .hw-no-card h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.5rem, 2.6vw, 2rem); font-weight: 600;color:#FFFFFF; margin: 0; line-height: 1.25; }
        .hw-no-card h2 em { font-style: italic;color:#FFFFFF; }

        .hw-no-body p { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.85; color: rgba(240,234,216,.65); font-weight: 300; margin: 0 0 1.25rem; }
        .hw-no-body p:last-child { margin-bottom: 0; }
        .hw-no-body p strong { font-weight: 500;color:#FFFFFF; }
      `}</style>
    </section>
  );
}

/* ════════════════ CTA ════════════════ */
function HowItWorksCTA() {
  const [ref, on] = useReveal();
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    e.currentTarget.style.setProperty("--hwx", `${x}%`);
    e.currentTarget.style.setProperty("--hwy", `${y}%`);
  };

  return (
    <section ref={ref} className="hw-cta">
      <div aria-hidden className="hw-cta-orb-1" />
      <div aria-hidden className="hw-cta-orb-2" />
      <div aria-hidden className="hw-cta-grid" />

      <div className="hw-cta-inner" style={{ animation: on ? "hwFadeUp .9s ease both" : "none", opacity: on ? undefined : 0 }}>
        <span className="hw-cta-eb">CALL TO ACTION</span>
        <h2 className="hw-cta-h2">Begin Your Strategic <em>Participation</em> <span className="hw-cta-grad">Journey.</span></h2>
        <p className="hw-cta-sub">
          Explore the MetaSynexa Capital framework and connect with our strategic team to
          understand the next steps toward structured capital participation.
        </p>

        <div className="hw-cta-actions">
          <button className="hw-cta-btn-primary" onMouseMove={onMove}>
            <span aria-hidden className="hw-cta-spot" />
            Request Strategic Consultation
            <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className="hw-cta-btn-ghost">
            Become a Capital Member
            <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        .hw-cta { position: relative; padding: clamp(5rem, 9vw, 8rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg,#020B1E 0%,#020B1E 45%,#020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .hw-cta-orb-1 { position: absolute; top: -10%; left: -10%; width: 540px; height: 540px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(212,175,55,.16), transparent 70%); }
        .hw-cta-orb-2 { position: absolute; bottom: -15%; right: -10%; width: 580px; height: 580px; border-radius: 50%; filter: blur(80px); pointer-events: none; background: radial-gradient(circle, rgba(0,191,255,.15), transparent 70%); }
        .hw-cta-grid { position: absolute; inset: 0; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%); -webkit-mask-image: radial-gradient(ellipse at center, black 25%, transparent 80%);
        }

        .hw-cta-inner { position: relative; z-index: 2; max-width: 920px; margin: 0 auto; text-align: center; }
        .hw-cta-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em;color:#FFFFFF; padding: 6px 14px; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; margin-bottom: 1.5rem; }
        .hw-cta-h2 { font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4.4vw, 3.4rem);color:#FFFFFF; line-height: 1.16; margin: 0 0 1.5rem; }
        .hw-cta-h2 em { font-style: italic;color:#FFFFFFFF#FFFF; }
        .hw-cta-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFFF transparent;color:#FFFFFFFF transparent; font-style: italic; }
        .hw-cta-sub { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; line-height: 1.85;color:#FFFFFFFF#FFFF; font-weight: 300; max-width: 760px; margin: 0 auto 2.5rem; }

        .hw-cta-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
        .hw-cta-btn-primary, .hw-cta-btn-ghost { display: inline-flex; align-items: center; gap: 10px; padding: 16px 32px; border-radius: 6px; font-family: 'Cinzel', serif; font-size: .76rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; cursor: pointer; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease, color .25s ease; border: none; }
        .hw-cta-btn-primary { position: relative; overflow: hidden; background: linear-gradient(135deg, #B8860B 0%, #D4AF37 50%, #F4C542 100%);color:#FFFFFFFF #020B1E; box-shadow: 0 6px 22px rgba(212,175,55,.32); }
        .hw-cta-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(244,197,66,.5), 0 0 22px rgba(0,191,255,.18); }
        .hw-cta-spot { position: absolute; inset: 0; pointer-events: none; opacity: 0; background: radial-gradient(140px circle at var(--hwx,50%) var(--hwy,50%), rgba(240,234,216,.3), transparent 60%); transition: opacity .3s ease; }
        .hw-cta-btn-primary:hover .hw-cta-spot { opacity: 1; }
        .hw-cta-btn-ghost { background: transparent;color:#FFFFFFFF#FFFF; border: 1px solid rgba(212,175,55,.4); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
        .hw-cta-btn-ghost:hover { border-color:#FFFFFF rgba(0,191,255,.6); transform: translateY(-2px); box-shadow: 0 8px 22px rgba(0,191,255,.2);color:#FFFFFFFF#FFFF; }
      `}</style>
    </section>
  );
}

/* ════════════════ PAGE ════════════════ */
export default function HowItWorks() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <MetaHeader />
      <main>
        <HiwHero />
        <JourneySteps />
        <OperationalTransparency />
        <ImportantNote />
        <HowItWorksCTA />
      </main>
      <Footer />
    </>
  );
}
