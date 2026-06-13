import { useEffect, useRef, useState } from "react";

/* ── Animated SVG icons (stroke-draw on mount) ── */
const IconPortfolio = ({ on }) => (
  <svg width="42" height="42" viewBox="0 0 64 64" fill="none">
    <defs>
      <linearGradient id="cf-grad-1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F4C542" />
        <stop offset="100%" stopColor="#D4AF37" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="22" stroke="url(#cf-grad-1)" strokeWidth="1.6"
      strokeDasharray="140" strokeDashoffset={on ? 0 : 140}
      style={{ transition: "stroke-dashoffset 1.2s ease .2s" }} />
    <path d="M32 10 A22 22 0 0 1 54 32 L32 32 Z" fill="rgba(212,175,55,0.18)"
      opacity={on ? 1 : 0} style={{ transition: "opacity .7s ease .9s" }} />
    <path d="M32 32 L54 32 A22 22 0 0 1 41 51 Z" fill="rgba(0,191,255,0.18)"
      opacity={on ? 1 : 0} style={{ transition: "opacity .7s ease 1.05s" }} />
    <circle cx="32" cy="32" r="3" fill="#F4C542" opacity={on ? 1 : 0}
      style={{ transition: "opacity .5s ease 1.2s" }} />
  </svg>
);

const IconRobot = ({ on }) => (
  <svg width="44" height="44" viewBox="0 0 64 64" fill="none">
    <defs>
      <linearGradient id="cf-grad-2" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F4C542" />
        <stop offset="100%" stopColor="#D4AF37" />
      </linearGradient>
    </defs>
    {/* antenna */}
    <line x1="32" y1="6" x2="32" y2="14" stroke="url(#cf-grad-2)" strokeWidth="1.6" strokeLinecap="round"
      strokeDasharray="10" strokeDashoffset={on ? 0 : 10}
      style={{ transition: "stroke-dashoffset .5s ease .2s" }} />
    <circle cx="32" cy="6" r="2" fill="#F4C542" opacity={on ? 1 : 0}
      style={{ transition: "opacity .5s ease .65s" }}>
      <animate attributeName="opacity" values="1;0.3;1" dur="1.6s" repeatCount="indefinite" />
    </circle>
    {/* head */}
    <rect x="14" y="14" width="36" height="30" rx="6" stroke="url(#cf-grad-2)" strokeWidth="1.6"
      strokeDasharray="160" strokeDashoffset={on ? 0 : 160}
      style={{ transition: "stroke-dashoffset 1.2s ease .35s" }} />
    {/* eyes */}
    <circle cx="24" cy="28" r="3" fill="#00BFFF" opacity={on ? 1 : 0}
      style={{ transition: "opacity .5s ease 1s", filter: "drop-shadow(0 0 4px #00BFFF)" }}>
      <animate attributeName="opacity" values="1;0.5;1" dur="2.2s" repeatCount="indefinite" />
    </circle>
    <circle cx="40" cy="28" r="3" fill="#00BFFF" opacity={on ? 1 : 0}
      style={{ transition: "opacity .5s ease 1.15s", filter: "drop-shadow(0 0 4px #00BFFF)" }}>
      <animate attributeName="opacity" values="1;0.5;1" dur="2.2s" begin="0.5s" repeatCount="indefinite" />
    </circle>
    {/* mouth */}
    <line x1="22" y1="38" x2="42" y2="38" stroke="#F4C542" strokeWidth="1.4" strokeLinecap="round"
      strokeDasharray="22" strokeDashoffset={on ? 0 : 22}
      style={{ transition: "stroke-dashoffset .6s ease 1.3s" }} />
    {/* neck/body */}
    <line x1="32" y1="44" x2="32" y2="50" stroke="url(#cf-grad-2)" strokeWidth="1.6"
      strokeDasharray="8" strokeDashoffset={on ? 0 : 8}
      style={{ transition: "stroke-dashoffset .4s ease 1.5s" }} />
    <rect x="20" y="50" width="24" height="8" rx="2" stroke="url(#cf-grad-2)" strokeWidth="1.6"
      strokeDasharray="64" strokeDashoffset={on ? 0 : 64}
      style={{ transition: "stroke-dashoffset .8s ease 1.6s" }} />
  </svg>
);

const IconNetwork = ({ on }) => (
  <svg width="44" height="44" viewBox="0 0 64 64" fill="none">
    <defs>
      <linearGradient id="cf-grad-3" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F4C542" />
        <stop offset="100%" stopColor="#D4AF37" />
      </linearGradient>
    </defs>
    {/* connectors */}
    <line x1="32" y1="14" x2="14" y2="44" stroke="url(#cf-grad-3)" strokeWidth="1.4"
      strokeDasharray="36" strokeDashoffset={on ? 0 : 36}
      style={{ transition: "stroke-dashoffset .7s ease .3s" }} />
    <line x1="32" y1="14" x2="50" y2="44" stroke="url(#cf-grad-3)" strokeWidth="1.4"
      strokeDasharray="36" strokeDashoffset={on ? 0 : 36}
      style={{ transition: "stroke-dashoffset .7s ease .45s" }} />
    <line x1="14" y1="44" x2="50" y2="44" stroke="url(#cf-grad-3)" strokeWidth="1.4"
      strokeDasharray="36" strokeDashoffset={on ? 0 : 36}
      style={{ transition: "stroke-dashoffset .7s ease .6s" }} />
    <line x1="32" y1="14" x2="32" y2="44" stroke="rgba(0,191,255,0.7)" strokeWidth="1.2"
      strokeDasharray="30" strokeDashoffset={on ? 0 : 30}
      style={{ transition: "stroke-dashoffset .7s ease .75s" }} />
    {/* nodes */}
    <circle cx="32" cy="14" r="4" fill="#F4C542" opacity={on ? 1 : 0}
      style={{ transition: "opacity .4s ease 1s", filter: "drop-shadow(0 0 4px rgba(244,197,66,0.7))" }} />
    <circle cx="14" cy="44" r="4" fill="#D4AF37" opacity={on ? 1 : 0}
      style={{ transition: "opacity .4s ease 1.15s" }} />
    <circle cx="50" cy="44" r="4" fill="#D4AF37" opacity={on ? 1 : 0}
      style={{ transition: "opacity .4s ease 1.3s" }} />
    <circle cx="32" cy="44" r="3.5" fill="#00BFFF" opacity={on ? 1 : 0}
      style={{
        transition: "opacity .4s ease 1.45s",
        filter: "drop-shadow(0 0 5px rgba(0,191,255,0.8))",
      }}>
      <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
    </circle>
  </svg>
);

/* ── Single pillar card with 3D tilt ── */
function PillarCard({ idx, title, body, icon: IconComp, visible, delay }) {
  const cardRef = useRef(null);
  const [hover, setHover] = useState(false);

  const onMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 8;   // tilt X
    const ry = (x - 0.5) * 10;  // tilt Y
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    /* spotlight follow */
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const onLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
    setHover(false);
  };

  return (
    <div
      ref={cardRef}
      className="cf-card"
      onMouseEnter={() => setHover(true)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        animation: visible ? `cfFadeUp .9s ${delay}s ease both` : "none",
        opacity: visible ? undefined : 0,
      }}
    >
      {/* spotlight overlay */}
      <span aria-hidden className="cf-spot" />

      {/* corner ornaments */}
      <span aria-hidden className="cf-corner cf-corner-tl" />
      <span aria-hidden className="cf-corner cf-corner-tr" />
      <span aria-hidden className="cf-corner cf-corner-bl" />
      <span aria-hidden className="cf-corner cf-corner-br" />

      {/* number badge */}
      <span aria-hidden className="cf-num">{String(idx).padStart(2, "0")}</span>

      {/* icon disc with spinning conic border */}
      <div className="cf-icon-wrap">
        <span aria-hidden className="cf-icon-ring" />
        <span aria-hidden className="cf-icon-pulse" />
        <div className="cf-icon-disc">
          <IconComp on={visible} />
        </div>
      </div>

      <h3 className="cf-title">{title}</h3>

      {/* divider */}
      <span aria-hidden className="cf-divider" />

      <p className="cf-body">{body}</p>

      {/* footer animated arrow */}
      <div className="cf-foot">
        <span className="cf-foot-label">Explore Pillar</span>
        <span className="cf-foot-arrow">
          <svg width="22" height="10" viewBox="0 0 22 10" fill="none">
            <path d="M1 5h19m-5-4l5 4-5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      {/* bottom accent that grows on hover */}
      <span aria-hidden className={`cf-bottom ${hover ? "on" : ""}`} />
    </div>
  );
}

export default function CoreFramework() {
  const rootRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!rootRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(rootRef.current);
    return () => obs.disconnect();
  }, []);

  const pillars = [
    {
      title: "Portfolio Management System",
      body: "Structured portfolio allocation designed to support disciplined market participation through planned capital deployment and strategic financial structuring.",
      icon: IconPortfolio,
    },
    {
      title: "Dual Intelligence Trading Framework",
      body: "A hybrid market execution framework where professional human traders and AI-supported analytical systems work together to improve decision quality and market responsiveness.",
      icon: IconRobot,
    },
    {
      title: "Corporate Growth Network",
      body: "A structured and innovation-driven business ecosystem designed to empower corporate expansion,  and create long-term professional growth opportunities through strategic collaboration, modern solutions, and a future-focused approach.",
      icon: IconNetwork,
    },
  ];

  return (
    <section
      ref={rootRef}
      className="cf-section"
      style={{
        background:
          "linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%)",
      }}
    >
      {/* Ambient + grid */}
      <div aria-hidden className="cf-orb cf-orb-1" />
      <div aria-hidden className="cf-orb cf-orb-2" />
      <div aria-hidden className="cf-grid" />

      <div className="cf-inner">
        {/* Eyebrow */}
        <div
          className="cf-eyebrow"
          style={{
            animation: visible ? "cfFadeUp .8s ease both" : "none",
            opacity: visible ? undefined : 0,
          }}
        >
          <span className="cf-eyebrow-line" />
          <span className="cf-eyebrow-text">CORE FRAMEWORK</span>
          <span className="cf-eyebrow-dot" />
          <span className="cf-eyebrow-line cf-eyebrow-line-r" />
        </div>

        {/* Heading */}
        <h2
          className="cf-h2"
          style={{
            animation: visible ? "cfFadeUp .9s .15s ease both" : "none",
            opacity: visible ? undefined : 0,
          }}
        >
          The Three-Pillar{" "}
          <em className="cf-h2-em">Capital Intelligence</em>
          <br /> Framework
        </h2>

        {/* Connector behind cards */}
        <div className="cf-rail-wrap">
          <span
            aria-hidden
            className="cf-rail"
            style={{ width: visible ? "78%" : 0 }}
          />
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              aria-hidden
              className="cf-rail-node"
              style={{
                left: `${15 + i * 35}%`,
                opacity: visible ? 1 : 0,
                transitionDelay: `${0.6 + i * 0.15}s`,
              }}
            />
          ))}
        </div>

        {/* Cards */}
        <div className="cf-grid-cards">
          {pillars.map((p, i) => (
            <PillarCard
              key={p.title}
              idx={i + 1}
              title={p.title}
              body={p.body}
              icon={p.icon}
              visible={visible}
              delay={0.35 + i * 0.18}
            />
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&display=swap');

        @property --cf-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

        @keyframes cfFadeUp {
          from { opacity:0; transform:translateY(34px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes cfPulse {
          0%,100% { opacity:1; transform:scale(1); }
          50%     { opacity:.45; transform:scale(.85); }
        }
        @keyframes cfSpin { to { --cf-a: 360deg; } }
        @keyframes cfRingPulse {
          0%,100% { transform: scale(1); opacity:.55; }
          50%     { transform: scale(1.12); opacity:.2; }
        }
        @keyframes cfGridPan {
          0%   { background-position: 0 0, 0 0; }
          100% { background-position: 80px 80px, 80px 80px; }
        }

        .cf-section {
          position: relative;
          width: 100%;
          padding: clamp(2.5rem,5vw,4rem) clamp(1.25rem,5vw,4rem);
          overflow: hidden;
          font-family: 'Outfit', sans-serif;
        }

        .cf-orb {
          position: absolute; border-radius: 50%;
          pointer-events: none; z-index: 0; filter: blur(8px);
        }
        .cf-orb-1 {
          top: -10%; left: -8%; width: 560px; height: 560px;
          background: radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 72%);
        }
        .cf-orb-2 {
          bottom: -14%; right: -12%; width: 620px; height: 620px;
          background: radial-gradient(circle, rgba(0,191,255,0.14) 0%, transparent 72%);
        }

        .cf-grid {
          position: absolute; inset: 0; pointer-events: none; z-index: 0;
          background-image:
            linear-gradient(rgba(212,175,55,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,191,255,0.03) 1px, transparent 1px);
          background-size: 80px 80px;
          mask-image: radial-gradient(ellipse at center, black 40%, transparent 88%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 40%, transparent 88%);
          animation: cfGridPan 24s linear infinite;
        }

        .cf-inner {
          position: relative; z-index: 2;
          max-width: 1200px; margin: 0 auto;
        }

        /* Eyebrow */
        .cf-eyebrow {
          display: flex; align-items: center; justify-content: center; gap: 12px;
          margin-bottom: 1.75rem;
        }
        .cf-eyebrow-line {
          display: block; width: 48px; height: 1px;
          background: linear-gradient(90deg, transparent, #b8962c);
        }
        .cf-eyebrow-line-r { background: linear-gradient(90deg, #b8962c, transparent); }
        .cf-eyebrow-text {
          font-family: 'Cinzel', serif;
          font-size: .7rem; font-weight: 600;
          letter-spacing: .34em; color: #c9a84c;
        }
        .cf-eyebrow-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #F4C542;
          box-shadow: 0 0 10px rgba(244,197,66,0.7), 0 0 20px rgba(0,191,255,0.25);
          animation: cfPulse 2.4s ease-in-out infinite;
        }

        /* Heading */
        .cf-h2 {
          text-align: center;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(2rem, 4.5vw, 3.6rem);
          font-weight: 700;
          color: #f0ead8;
          line-height: 1.12;
          letter-spacing: -.005em;
          margin-bottom: 3.5rem;
        }
        .cf-h2-em {
          font-style: italic;
          background: linear-gradient(135deg,#D4AF37 0%,#F4C542 50%,#D4AF37 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
        }

        /* Rail connector */
        .cf-rail-wrap {
          position: relative;
          height: 0;
          margin-bottom: 0;
        }
        .cf-rail {
          position: absolute;
          top: 70px; left: 11%;
          height: 1px;
          background: linear-gradient(90deg,
            rgba(212,175,55,0) 0%,
            rgba(212,175,55,0.5) 20%,
            rgba(0,191,255,0.5) 50%,
            rgba(212,175,55,0.5) 80%,
            rgba(212,175,55,0) 100%);
          transition: width 1.4s ease .35s;
          box-shadow: 0 0 8px rgba(0,191,255,0.18);
        }
        .cf-rail-node {
          position: absolute; top: 66px;
          width: 9px; height: 9px; border-radius: 50%;
          background: #F4C542;
          box-shadow: 0 0 10px rgba(244,197,66,0.7), 0 0 20px rgba(212,175,55,0.4);
          transition: opacity .6s ease;
        }
        @media (max-width: 900px) { .cf-rail-wrap { display:none; } }

        /* Cards grid */
        .cf-grid-cards {
          display: grid;
          gap: 1.75rem;
          grid-template-columns: 1fr;
        }
        @media (min-width: 900px) {
          .cf-grid-cards { grid-template-columns: repeat(3, 1fr); }
        }

        /* Card */
        .cf-card {
          position: relative;
          padding: 2.25rem 1.75rem 1.75rem;
          border-radius: 12px;
          background: linear-gradient(160deg, rgba(6,19,37,0.6) 0%, rgba(2,11,30,0.78) 100%);
          border: 1px solid rgba(212,175,55,0.24);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow:
            0 18px 48px rgba(2,11,30,0.55),
            inset 0 1px 0 rgba(240,234,216,0.04);
          transform: perspective(900px) rotateX(0) rotateY(0);
          transition:
            transform .25s ease,
            border-color .35s ease,
            box-shadow .35s ease;
          will-change: transform;
          overflow: hidden;
        }
        .cf-card:hover {
          border-color: rgba(0,191,255,0.55);
          box-shadow:
            0 28px 70px rgba(2,11,30,0.7),
            0 0 32px rgba(0,191,255,0.22),
            0 0 22px rgba(212,175,55,0.18),
            inset 0 1px 0 rgba(240,234,216,0.05);
        }

        .cf-spot {
          position: absolute; inset: 0;
          background: radial-gradient(360px circle at var(--mx,50%) var(--my,50%),
            rgba(244,197,66,0.10), transparent 60%);
          opacity: 0; transition: opacity .35s ease;
          pointer-events: none;
        }
        .cf-card:hover .cf-spot { opacity: 1; }

        /* corner ornaments */
        .cf-corner {
          position: absolute; width: 18px; height: 18px;
          border-color: rgba(212,175,55,0.55);
          border-style: solid; border-width: 0;
          transition: border-color .35s ease;
        }
        .cf-corner-tl { top: 12px; left: 12px; border-top-width: 1px; border-left-width: 1px; }
        .cf-corner-tr { top: 12px; right: 12px; border-top-width: 1px; border-right-width: 1px; }
        .cf-corner-bl { bottom: 12px; left: 12px; border-bottom-width: 1px; border-left-width: 1px; }
        .cf-corner-br { bottom: 12px; right: 12px; border-bottom-width: 1px; border-right-width: 1px; }
        .cf-card:hover .cf-corner { border-color: rgba(0,191,255,0.7); }

        /* number */
        .cf-num {
          position: absolute;
          top: 14px; right: 22px;
          font-family: 'Playfair Display', serif;
          font-style: italic;
          font-size: 4.5rem;
          line-height: 1;
          color: transparent;
          -webkit-text-stroke: 1px rgba(212,175,55,0.25);
          letter-spacing: -.02em;
          user-select: none;
          pointer-events: none;
          transition: -webkit-text-stroke-color .4s ease, color .4s ease;
        }
        .cf-card:hover .cf-num {
          -webkit-text-stroke-color: rgba(244,197,66,0.5);
        }

        /* icon */
        .cf-icon-wrap {
          position: relative;
          width: 72px; height: 72px;
          margin-bottom: 1.75rem;
        }
        .cf-icon-ring {
          position: absolute; inset: -3px; border-radius: 50%;
          background: conic-gradient(from var(--cf-a),
            transparent 0deg,
            rgba(212,175,55,0.85) 60deg,
            rgba(244,197,66,0.95) 90deg,
            rgba(0,191,255,0.6) 150deg,
            transparent 220deg);
          animation: cfSpin 4s linear infinite;
          mask: radial-gradient(circle, transparent 60%, black 62%);
          -webkit-mask: radial-gradient(circle, transparent 60%, black 62%);
        }
        .cf-icon-pulse {
          position: absolute; inset: 0; border-radius: 50%;
          border: 1px solid rgba(0,191,255,0.35);
          animation: cfRingPulse 2.6s ease-in-out infinite;
        }
        .cf-icon-disc {
          position: relative;
          width: 72px; height: 72px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          background:
            radial-gradient(circle at 35% 30%, rgba(244,197,66,0.18), transparent 60%),
            linear-gradient(160deg, rgba(6,19,37,0.9), rgba(2,11,30,0.95));
          border: 1px solid rgba(212,175,55,0.45);
          box-shadow:
            inset 0 0 18px rgba(212,175,55,0.12),
            0 0 24px rgba(0,191,255,0.15);
        }

        /* text */
        .cf-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.2rem, 1.7vw, 1.5rem);
          font-weight: 600;
          color: #f0ead8;
          line-height: 1.25;
          margin-bottom: .85rem;
        }
        .cf-divider {
          display: block;
          width: 40px; height: 1px;
          background: linear-gradient(90deg, rgba(212,175,55,0.7), rgba(0,191,255,0.4), transparent);
          margin-bottom: 1.1rem;
          transition: width .35s ease;
        }
        .cf-card:hover .cf-divider { width: 80px; }

        .cf-body {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 1.3rem;
          line-height: 1.7;
          color: rgba(240,234,216,0.6);
          font-weight: 400;
          margin-bottom: 1.75rem;
        }

        /* foot */
        .cf-foot {
          display: flex; align-items: center; gap: 10px;
          color: rgba(201,168,76,0.85);
          transition: color .35s ease;
        }
        .cf-card:hover .cf-foot { color: #F4C542; }
        .cf-foot-label {
          font-family: 'Cinzel', serif;
          font-size: .68rem;
          font-weight: 600;
          letter-spacing: .26em;
          text-transform: uppercase;
        }
        .cf-foot-arrow {
          display: inline-flex;
          transform: translateX(0);
          transition: transform .35s ease;
        }
        .cf-card:hover .cf-foot-arrow { transform: translateX(6px); }

        /* bottom accent */
        .cf-bottom {
          position: absolute; left: 0; bottom: 0;
          height: 2px; width: 0%;
          background: linear-gradient(90deg, rgba(212,175,55,0.9), rgba(244,197,66,0.95), rgba(0,191,255,0.7));
          box-shadow: 0 0 14px rgba(0,191,255,0.4);
          transition: width .55s ease;
        }
        .cf-bottom.on { width: 100%; }
      `}</style>
    </section>
  );
}
