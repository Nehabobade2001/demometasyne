import { useEffect, useRef, useState } from "react";

/* ── Tiny SVG icons for each protocol (draws on mount) ── */
const IcCapital = ({ on }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M12 3l8 4v5c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9V7l8-4z"
      stroke="#F4C542" strokeWidth="1.4" strokeLinejoin="round"
      strokeDasharray="58" strokeDashoffset={on ? 0 : 58}
      style={{ transition: "stroke-dashoffset .9s ease .2s" }} />
    <rect x="9" y="10.5" width="6" height="5" rx="1" stroke="#00BFFF" strokeWidth="1.2"
      strokeDasharray="22" strokeDashoffset={on ? 0 : 22}
      style={{ transition: "stroke-dashoffset .5s ease .9s" }} />
    <path d="M10 10.5V9a2 2 0 0 1 4 0v1.5" stroke="#00BFFF" strokeWidth="1.2"
      strokeDasharray="10" strokeDashoffset={on ? 0 : 10}
      style={{ transition: "stroke-dashoffset .4s ease 1.1s" }} />
  </svg>
);

const IcExposure = ({ on }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M4 16a8 8 0 0 1 16 0" stroke="#F4C542" strokeWidth="1.4" strokeLinecap="round"
      strokeDasharray="28" strokeDashoffset={on ? 0 : 28}
      style={{ transition: "stroke-dashoffset .8s ease .2s" }} />
    <path d="M6 16h2M16 16h2M12 6v2" stroke="#F4C542" strokeWidth="1.2" strokeLinecap="round"
      strokeDasharray="8" strokeDashoffset={on ? 0 : 8}
      style={{ transition: "stroke-dashoffset .5s ease .8s" }} />
    <line x1="12" y1="16" x2="16" y2="10" stroke="#00BFFF" strokeWidth="1.6" strokeLinecap="round"
      strokeDasharray="8" strokeDashoffset={on ? 0 : 8}
      style={{ transition: "stroke-dashoffset .5s ease 1.05s", filter: "drop-shadow(0 0 3px #00BFFF)" }} />
    <circle cx="12" cy="16" r="1.4" fill="#F4C542" opacity={on ? 1 : 0}
      style={{ transition: "opacity .4s ease 1.2s" }} />
  </svg>
);

const IcDrawdown = ({ on }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M3 7l5 6 4-3 4 4 5-6" stroke="#F4C542" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
      strokeDasharray="40" strokeDashoffset={on ? 0 : 40}
      style={{ transition: "stroke-dashoffset 1s ease .2s" }} />
    <line x1="3" y1="20" x2="21" y2="20" stroke="#00BFFF" strokeWidth="1.4" strokeLinecap="round"
      strokeDasharray="18" strokeDashoffset={on ? 0 : 18}
      style={{ transition: "stroke-dashoffset .7s ease 1.1s", filter: "drop-shadow(0 0 3px #00BFFF)" }} />
    <path d="M8 17l-2 3M16 17l2 3M12 17v3" stroke="rgba(244,197,66,.6)" strokeWidth="1.1" strokeLinecap="round"
      strokeDasharray="14" strokeDashoffset={on ? 0 : 14}
      style={{ transition: "stroke-dashoffset .6s ease 1.4s" }} />
  </svg>
);

const IcValidation = ({ on }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect x="5" y="4" width="14" height="17" rx="2" stroke="#F4C542" strokeWidth="1.4"
      strokeDasharray="62" strokeDashoffset={on ? 0 : 62}
      style={{ transition: "stroke-dashoffset 1s ease .2s" }} />
    <rect x="9" y="2.5" width="6" height="3" rx=".7" fill="rgba(244,197,66,.18)" stroke="#F4C542" strokeWidth="1.1"
      strokeDasharray="18" strokeDashoffset={on ? 0 : 18}
      style={{ transition: "stroke-dashoffset .5s ease 1s" }} />
    <path d="M8 13l3 3 5-6" stroke="#00BFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
      strokeDasharray="14" strokeDashoffset={on ? 0 : 14}
      style={{ transition: "stroke-dashoffset .6s ease 1.25s", filter: "drop-shadow(0 0 3px #00BFFF)" }} />
  </svg>
);

const IcApproval = ({ on }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="9" cy="8" r="3" stroke="#F4C542" strokeWidth="1.4"
      strokeDasharray="20" strokeDashoffset={on ? 0 : 20}
      style={{ transition: "stroke-dashoffset .6s ease .2s" }} />
    <path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6" stroke="#F4C542" strokeWidth="1.4" strokeLinecap="round"
      strokeDasharray="22" strokeDashoffset={on ? 0 : 22}
      style={{ transition: "stroke-dashoffset .8s ease .7s" }} />
    <path d="M14 13l3 3 4-5" stroke="#00BFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
      strokeDasharray="14" strokeDashoffset={on ? 0 : 14}
      style={{ transition: "stroke-dashoffset .6s ease 1.2s", filter: "drop-shadow(0 0 3px #00BFFF)" }} />
  </svg>
);

const PROTOCOLS = [
  { name: "Capital Protection Protocols", short: "Capital",     icon: IcCapital },
  { name: "Exposure Management Systems",  short: "Exposure",    icon: IcExposure },
  { name: "Drawdown Control Framework",   short: "Drawdown",    icon: IcDrawdown },
  { name: "Strategic Trade Validation",   short: "Validation",  icon: IcValidation },
  { name: "Human Approval Oversight",     short: "Approval",    icon: IcApproval },
];

/* ── Orbital diagram with central shield + 5 protocol satellites ── */
function ShieldOrbit({ visible, activeIdx, setActiveIdx }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const rx = (0.5 - y) * 8;
    const ry = (x - 0.5) * 10;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
  };

  return (
    <div
      ref={ref}
      className="rg-orbit"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ opacity: visible ? 1 : 0, transition: "opacity 1s ease .3s" }}
    >
      {/* outer pulsing rings */}
      <span aria-hidden className="rg-ring rg-ring-1" />
      <span aria-hidden className="rg-ring rg-ring-2" />
      <span aria-hidden className="rg-ring rg-ring-3" />

      {/* connector svg: lines from center to each satellite */}
      <svg className="rg-connect" viewBox="-180 -180 360 360" aria-hidden>
        {PROTOCOLS.map((_, i) => {
          const ang = -90 + i * 72;
          const rad = (ang * Math.PI) / 180;
          const r = 140;
          const x = Math.cos(rad) * r;
          const y = Math.sin(rad) * r;
          const len = Math.sqrt(x * x + y * y);
          const active = activeIdx === i;
          return (
            <line
              key={i}
              x1="0" y1="0" x2={x} y2={y}
              stroke={active ? "#00BFFF" : "rgba(212,175,55,0.35)"}
              strokeWidth={active ? 1.3 : 1}
              strokeDasharray={len}
              strokeDashoffset={visible ? 0 : len}
              style={{
                transition:
                  `stroke-dashoffset 1.1s ease ${0.5 + i * 0.1}s, stroke .35s ease, stroke-width .35s ease`,
                filter: active ? "drop-shadow(0 0 4px rgba(0,191,255,.6))" : "none",
              }}
            />
          );
        })}
      </svg>

      {/* central shield */}
      <div className="rg-core">
        <span aria-hidden className="rg-core-rot" />
        <span aria-hidden className="rg-core-rot rg-core-rot-2" />
        <div className="rg-core-inner">
          <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
            <defs>
              <linearGradient id="rg-shield" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F4C542" />
                <stop offset="100%" stopColor="#D4AF37" />
              </linearGradient>
            </defs>
            <path d="M16 3 L27 7 V16 C27 22 22 27 16 29 C10 27 5 22 5 16 V7 Z"
              stroke="url(#rg-shield)" strokeWidth="1.6"
              strokeDasharray="82" strokeDashoffset={visible ? 0 : 82}
              style={{ transition: "stroke-dashoffset 1s ease .3s" }} />
            <path d="M11 16 L15 20 L22 12"
              stroke="#00BFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
              strokeDasharray="20" strokeDashoffset={visible ? 0 : 20}
              style={{
                transition: "stroke-dashoffset .7s ease 1.1s",
                filter: "drop-shadow(0 0 3px rgba(0,191,255,.6))",
              }} />
          </svg>
        </div>
        <span aria-hidden className="rg-core-label">CORE</span>
      </div>

      {/* 5 satellite protocol nodes */}
      {PROTOCOLS.map((p, i) => {
        const ang = -90 + i * 72;
        const active = activeIdx === i;
        const Icon = p.icon;
        return (
          <div
            key={p.name}
            className={`rg-sat ${active ? "active" : ""}`}
            style={{
              transform: `rotate(${ang}deg) translateY(-140px) rotate(${-ang}deg)`,
              animation: visible ? `rgPop .6s ${0.85 + i * 0.1}s ease both` : "none",
              opacity: visible ? undefined : 0,
            }}
            onMouseEnter={() => setActiveIdx(i)}
            onMouseLeave={() => setActiveIdx(null)}
          >
            <span aria-hidden className="rg-sat-pulse" />
            <span className="rg-sat-disc">
              <Icon on={visible} />
            </span>
            <span className="rg-sat-tag">{p.short}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function RiskGovernance() {
  const rootRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(null);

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

  return (
    <section ref={rootRef} className="rg-section">
      <div aria-hidden className="rg-orb rg-orb-l" />
      <div aria-hidden className="rg-orb rg-orb-r" />
      <div aria-hidden className="rg-grid" />

      <div className="rg-inner">
        {/* Eyebrow */}
        <div className="rg-eyebrow"
          style={{ animation: visible ? "rgFadeUp .8s ease both" : "none", opacity: visible ? 1 : 0 }}>
          <span className="rg-eb-line" />
          <span className="rg-eb-text">RISK GOVERNANCE</span>
          <span className="rg-eb-dot" />
          <span className="rg-eb-line rg-eb-line-r" />
        </div>

        {/* Heading */}
        <h2 className="rg-h2"
          style={{ animation: visible ? "rgFadeUp .9s .15s ease both" : "none", opacity: visible ? undefined : 0 }}>
          <em className="rg-h2-grad">Risk Governance</em> Is the Foundation of{" "}
          <em className="rg-h2-italic">Every Decision</em>
        </h2>

        <div className="rg-rule" style={{ width: visible ? 140 : 0 }} />

        {/* Two-column body */}
        <div className="rg-body-grid">
          {/* LEFT — Orbit visual */}
          <div className="rg-visual">
            <ShieldOrbit visible={visible} activeIdx={activeIdx} setActiveIdx={setActiveIdx} />
          </div>

          {/* RIGHT — Text + protocol list */}
          <div className="rg-text">
            <p className="rg-lead"
              style={{ animation: visible ? "rgFadeUp .8s .3s ease both" : "none", opacity: visible ? undefined : 0 }}>
              At MetaSynexa Capital,{" "}
              <span className="rg-em-gold">capital preservation</span> remains
              central to our operational framework.
            </p>
            <p className="rg-body"
              style={{ animation: visible ? "rgFadeUp .8s .42s ease both" : "none", opacity: visible ? undefined : 0 }}>
              Every market action follows internal risk governance protocols
              designed to support{" "}
              <span className="rg-em-blue">exposure discipline</span>,{" "}
              <span className="rg-em-blue">drawdown management</span>, and{" "}
              <span className="rg-em-blue">structured capital protection</span>.
            </p>

            <span className="rg-list-label"
              style={{ animation: visible ? "rgFadeUp .8s .55s ease both" : "none", opacity: visible ? undefined : 0 }}>
              Our governance framework includes
            </span>

            <ul className="rg-list">
              {PROTOCOLS.map((p, i) => {
                const active = activeIdx === i;
                const Icon = p.icon;
                return (
                  <li
                    key={p.name}
                    className={`rg-li ${active ? "active" : ""}`}
                    style={{
                      animation: visible ? `rgFadeUp .7s ${0.7 + i * 0.1}s ease both` : "none",
                      opacity: visible ? undefined : 0,
                    }}
                    onMouseEnter={() => setActiveIdx(i)}
                    onMouseLeave={() => setActiveIdx(null)}
                  >
                    <span className="rg-li-mark">
                      <span aria-hidden className="rg-li-ring" />
                      <Icon on={visible} />
                    </span>
                    <span className="rg-li-text">{p.name}</span>
                    <span aria-hidden className="rg-li-arrow">
                      <svg width="18" height="9" viewBox="0 0 18 9" fill="none">
                        <path d="M1 4.5h15m-4-3.5l4 3.5-4 3.5" stroke="currentColor"
                          strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Tagline strip */}
        <div className="rg-tagline"
          style={{ animation: visible ? "rgFadeUp 1s 1.3s ease both" : "none", opacity: visible ? undefined : 0 }}>
          <span aria-hidden className="rg-tag-glow" />
          <span aria-hidden className="rg-tag-line rg-tag-line-l" />
          <h3 className="rg-tag-text">
            <em className="rg-tag-gold">Protection First.</em>
            <span className="rg-tag-sep">•</span>
            <em className="rg-tag-blue">Performance Second.</em>
          </h3>
          <span aria-hidden className="rg-tag-line rg-tag-line-r" />
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&display=swap');
        @property --rg-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @property --rg-a2 { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

        @keyframes rgFadeUp { from { opacity:0; transform:translateY(28px) } to { opacity:1; transform:translateY(0) } }
        @keyframes rgPop { 0% { opacity:0; transform: rotate(var(--ang)) translateY(-140px) rotate(calc(-1 * var(--ang))) scale(.5); }
          to { opacity:1; } }
        @keyframes rgPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.45;transform:scale(.85)} }
        @keyframes rgSpin { to { --rg-a: 360deg; } }
        @keyframes rgSpin2 { to { --rg-a2: -360deg; } }
        @keyframes rgRingPulse { 0%,100% { transform:scale(1); opacity:.45 } 50% { transform:scale(1.1); opacity:.18 } }
        @keyframes rgRingBreathe { 0%,100% { box-shadow: 0 0 28px rgba(244,197,66,.3), 0 0 60px rgba(0,191,255,.25) }
          50% { box-shadow: 0 0 40px rgba(244,197,66,.45), 0 0 90px rgba(0,191,255,.4) } }
        @keyframes rgGridPan { 0%{background-position:0 0,0 0} 100%{background-position:80px 80px,80px 80px} }
        @keyframes rgRotate { to { transform: rotate(360deg) } }

        .rg-section {
          position:relative; width:100%; overflow:hidden;
          padding: clamp(2.5rem,5vw,4rem) clamp(1.25rem,5vw,4rem);
          background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%);
          font-family: 'Outfit', sans-serif;
        }
        .rg-orb { position:absolute; border-radius:50%; pointer-events:none; z-index:0; filter:blur(8px); }
        .rg-orb-l { top:8%; left:-12%; width:560px; height:560px;
          background:radial-gradient(circle, rgba(0,191,255,.12) 0%, transparent 72%); }
        .rg-orb-r { bottom:-8%; right:-10%; width:600px; height:600px;
          background:radial-gradient(circle, rgba(212,175,55,.13) 0%, transparent 70%); }
        .rg-grid {
          position:absolute; inset:0; pointer-events:none; z-index:0;
          background-image:
            linear-gradient(rgba(212,175,55,.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,191,255,.025) 1px, transparent 1px);
          background-size: 80px 80px;
          mask-image: radial-gradient(ellipse at center, black 35%, transparent 88%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 35%, transparent 88%);
          animation: rgGridPan 26s linear infinite;
        }

        .rg-inner { position:relative; z-index:2; max-width:1240px; margin:0 auto; }

        .rg-eyebrow { display:flex; align-items:center; justify-content:center; gap:12px; margin-bottom:1.75rem; }
        .rg-eb-line { display:block; width:48px; height:1px; background:linear-gradient(90deg,transparent,#b8962c); }
        .rg-eb-line-r { background:linear-gradient(90deg,#b8962c,transparent); }
        .rg-eb-text { font-family:'Cinzel',serif; font-size:.7rem; font-weight:600; letter-spacing:.34em; color:#FFFFFF; }
        .rg-eb-dot { width:6px; height:6px; border-radius:50%; background:#F4C542;
          box-shadow:0 0 10px rgba(244,197,66,.7),0 0 20px rgba(0,191,255,.25); animation:rgPulse 2.4s ease-in-out infinite; }

        .rg-h2 { text-align:center; font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(2rem,4.4vw,3.4rem); color:#FFFFFF; line-height:1.15;
          letter-spacing:-.005em; margin-bottom:2rem; max-width:920px; margin-left:auto; margin-right:auto; }
        .rg-h2-grad { font-style:italic;
          background:linear-gradient(135deg,#D4AF37 0%,#F4C542 50%,#D4AF37 100%);
          -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:#FFFFFF; color:transparent; }
        .rg-h2-italic { font-style:italic; color:#FFFFFF; }
        .rg-rule { height:1px; margin:0 auto 4rem;
          background:linear-gradient(90deg,transparent,rgba(212,175,55,.7),rgba(0,191,255,.6),transparent);
          transition: width 1s ease .35s; }

        /* Two-column body */
        .rg-body-grid {
          display:grid; grid-template-columns:1fr; gap:3rem; align-items:center;
        }
        @media (min-width: 1024px) {
          .rg-body-grid { grid-template-columns: 1fr 1.1fr; gap:5rem; }
        }

        /* ORBIT (visual) */
        .rg-visual {
          position:relative;
          display:flex; align-items:center; justify-content:center;
          min-height: 460px;
          perspective: 1000px;
        }
        .rg-orbit {
          position:relative;
          width: 380px; height: 380px;
          transform: perspective(900px) rotateX(0) rotateY(0);
          transition: transform .25s ease;
          will-change: transform;
        }
        @media (max-width: 480px) {
          .rg-orbit { width: 320px; height: 320px; }
          .rg-sat { transform: rotate(var(--ang,0deg)) translateY(-115px) rotate(calc(-1 * var(--ang,0deg))); }
        }
        .rg-ring {
          position:absolute; left:50%; top:50%; border-radius:50%;
          transform: translate(-50%,-50%);
          border:1px dashed rgba(212,175,55,.22);
        }
        .rg-ring-1 { width: 200px; height: 200px; animation: rgRotate 30s linear infinite; }
        .rg-ring-2 { width: 280px; height: 280px; border-color:#FFFFFF rgba(0,191,255,.22);
          animation: rgRotate 50s linear infinite reverse; }
        .rg-ring-3 { width: 360px; height: 360px; border-color:#FFFFFF rgba(212,175,55,.14);
          animation: rgRotate 80s linear infinite; }

        .rg-connect {
          position:absolute; left:50%; top:50%; width:100%; height:100%;
          transform: translate(-50%,-50%);
          pointer-events:none;
        }

        /* Central core */
        .rg-core {
          position:absolute; left:50%; top:50%;
          width: 110px; height: 110px;
          transform: translate(-50%,-50%);
          display:flex; align-items:center; justify-content:center;
          z-index: 3;
        }
        .rg-core-rot {
          position:absolute; inset:0; border-radius:50%;
          background: conic-gradient(from var(--rg-a),
            transparent 0deg, rgba(244,197,66,.85) 70deg, rgba(0,191,255,.7) 180deg, transparent 260deg);
          mask: radial-gradient(circle, transparent 70%, black 72%);
          -webkit-mask: radial-gradient(circle, transparent 70%, black 72%);
          animation: rgSpin 6s linear infinite;
        }
        .rg-core-rot-2 {
          inset:-12px;
          background: conic-gradient(from var(--rg-a2),
            transparent 0deg, rgba(244,197,66,.25) 90deg, rgba(0,191,255,.25) 200deg, transparent 280deg);
          mask: radial-gradient(circle, transparent 80%, black 82%);
          -webkit-mask: radial-gradient(circle, transparent 80%, black 82%);
          animation: rgSpin2 10s linear infinite;
          filter: blur(2px);
        }
        .rg-core-inner {
          position:relative; width:78px; height:78px; border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          background:
            radial-gradient(circle at 30% 30%, rgba(244,197,66,.22), transparent 60%),
            linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98));
          border:1px solid rgba(244,197,66,.5);
          animation: rgRingBreathe 3s ease-in-out infinite;
        }
        .rg-core-label {
          position:absolute; bottom:-22px;
          font-family:'Cinzel',serif; font-size:.55rem; font-weight:600;
          letter-spacing:.4em; color:#FFFFFF rgba(201,168,76,.7);
        }

        /* Satellite */
        .rg-sat {
          position:absolute; left:50%; top:50%;
          width: 60px; height: 60px;
          margin-left:-30px; margin-top:-30px;
          display:flex; flex-direction:column; align-items:center;
          cursor: pointer;
          transition: filter .35s ease;
        }
        .rg-sat-pulse {
          position:absolute; inset:0; border-radius:50%;
          border:1px solid rgba(0,191,255,.3);
          animation: rgRingPulse 2.6s ease-in-out infinite;
          opacity: 0;
          transition: opacity .35s ease;
        }
        .rg-sat.active .rg-sat-pulse { opacity:1; }
        .rg-sat-disc {
          position:relative;
          width:48px; height:48px; border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          background:
            radial-gradient(circle at 30% 30%, rgba(244,197,66,.18), transparent 60%),
            linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98));
          border: 1px solid rgba(212,175,55,.45);
          box-shadow: inset 0 0 10px rgba(212,175,55,.1);
          transition: border-color .35s ease, box-shadow .35s ease, transform .35s ease;
        }
        .rg-sat.active .rg-sat-disc, .rg-sat:hover .rg-sat-disc {
          border-color:#FFFFFF ;
          box-shadow: inset 0 0 12px rgba(0,191,255,.15), 0 0 18px rgba(0,191,255,.35);
          transform: scale(1.08);
        }
        .rg-sat-tag {
          margin-top: 7px;
          font-family:'Cinzel',serif; font-size:.55rem; font-weight:600;
          letter-spacing:.28em; color:#FFFFFF ;
          white-space: nowrap;
          transition: color .35s ease;
        }
        .rg-sat.active .rg-sat-tag, .rg-sat:hover .rg-sat-tag { color:#FFFFFF ; }

        /* TEXT side */
        .rg-lead { font-family:'Cormorant Garamond',Georgia,serif;
          font-size:clamp(1.1rem,1.6vw,1.25rem); line-height:1.7; font-weight:400;
          color:#FFFFFF; margin-bottom:1.1rem; }
        .rg-body { font-family:'Cormorant Garamond',Georgia,serif;
          font-size:clamp(1.3rem,1.5vw,1.12rem); line-height:1.85; font-weight:300;
          color:#FFFFFF; margin-bottom:2.25rem; }
        .rg-em-gold { color:#FFFFFF; font-style:italic; }
        .rg-em-blue { color:#FFFFFF; font-style:italic; }

        .rg-list-label {
          display:inline-block;
          font-family:'Cinzel',serif; font-size:.66rem; font-weight:600;
          letter-spacing:.32em; text-transform:uppercase; color:#FFFFFF;
          margin-bottom:1.25rem;
          padding-bottom: 8px;
          border-bottom: 1px solid rgba(212,175,55,.2);
        }

        .rg-list { list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap: .6rem; }
        .rg-li {
          position:relative;
          display:flex; align-items:center; gap:14px;
          padding: .85rem 1rem;
          border-radius: 8px;
          background: linear-gradient(160deg, rgba(6,19,37,.4), rgba(2,11,30,.55));
          border: 1px solid rgba(212,175,55,.16);
          cursor: pointer;
          transition: border-color .3s ease, background .3s ease, transform .3s ease, box-shadow .3s ease;
        }
        .rg-li:hover, .rg-li.active {
          border-color:#FFFFFF ;
          background: linear-gradient(160deg, rgba(6,19,37,.6), rgba(2,11,30,.78));
          transform: translateX(6px);
          box-shadow: 0 14px 28px rgba(2,11,30,.4), 0 0 18px rgba(0,191,255,.15);
        }
        .rg-li-mark {
          position:relative;
          width: 38px; height: 38px; flex-shrink:0;
          border-radius: 50%;
          display:flex; align-items:center; justify-content:center;
          background: linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98));
          border: 1px solid rgba(212,175,55,.4);
          box-shadow: inset 0 0 10px rgba(212,175,55,.1);
          transition: border-color .3s ease, box-shadow .3s ease;
        }
        .rg-li:hover .rg-li-mark, .rg-li.active .rg-li-mark {
          border-color:#FFFFFF ;
          box-shadow: inset 0 0 10px rgba(0,191,255,.12), 0 0 14px rgba(0,191,255,.25);
        }
        .rg-li-ring {
          position:absolute; inset:-3px; border-radius:50%;
          background: conic-gradient(from var(--rg-a),
            transparent 0deg, rgba(244,197,66,.7) 80deg, rgba(0,191,255,.6) 180deg, transparent 270deg);
          mask: radial-gradient(circle, transparent 60%, black 62%);
          -webkit-mask: radial-gradient(circle, transparent 60%, black 62%);
          animation: rgSpin 4s linear infinite;
          opacity: 0; transition: opacity .3s ease;
        }
        .rg-li:hover .rg-li-ring, .rg-li.active .rg-li-ring { opacity:1; }
        .rg-li-text {
          flex:1;
          font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(1rem,1.3vw,1.08rem); font-weight:500;
          color:#FFFFFF ; line-height: 1.3;
        }
        .rg-li-arrow {
          color:#FFFFFF rgba(201,168,76,.6);
          transform: translateX(-4px); opacity: .35;
          transition: transform .3s ease, opacity .3s ease, color .3s ease;
        }
        .rg-li:hover .rg-li-arrow, .rg-li.active .rg-li-arrow {
          transform: translateX(0); opacity:1; color:#FFFFFF;
        }

        /* Tagline strip */
        .rg-tagline {
          position:relative; margin-top: 4.5rem;
          display:flex; align-items:center; gap:1.5rem; justify-content:center;
          padding: 1.75rem 2rem; border-radius: 999px;
          background: linear-gradient(90deg, rgba(6,19,37,.65), rgba(2,11,30,.8), rgba(6,19,37,.65));
          border: 1px solid rgba(212,175,55,.28);
          backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 24px 60px rgba(2,11,30,.55);
          flex-wrap: wrap; overflow: hidden;
        }
        .rg-tag-glow {
          position:absolute; inset:0; pointer-events:none; border-radius:999px;
          background:
            radial-gradient(ellipse 40% 100% at 0% 50%, rgba(244,197,66,.18), transparent 70%),
            radial-gradient(ellipse 40% 100% at 100% 50%, rgba(0,191,255,.18), transparent 70%);
        }
        .rg-tag-line { flex:1; height:1px; max-width:120px;
          background: linear-gradient(90deg, transparent, rgba(212,175,55,.55), transparent); }
        .rg-tag-line-r { background: linear-gradient(90deg, transparent, rgba(0,191,255,.55), transparent); }
        .rg-tag-text {
          font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(1rem,2.6vw,2rem); font-weight:600;
          line-height:1.2; margin:0; text-align:center;
          display:flex; align-items:center; gap:1rem; flex-wrap:wrap; justify-content:center;
        }
        .rg-tag-gold { font-style:italic;
          background:linear-gradient(135deg,#D4AF37 0%,#F4C542 50%,#D4AF37 100%);
          -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:#FFFFFF; color:#FFFFFF; }
        .rg-tag-blue { font-style:italic;
          background:linear-gradient(135deg,#0090CC 0%,#00BFFF 50%,#0090CC 100%);
          -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:#FFFFFF; color:#FFFFFF; }
        .rg-tag-sep { color:#FFFFFF rgba(240,234,216,.4); font-size: 1rem; }
      `}</style>
    </section>
  );
}
