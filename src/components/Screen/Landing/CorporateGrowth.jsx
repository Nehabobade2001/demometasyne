import { useEffect, useRef, useState } from "react";

/* ── Stage icons ── */
const IcFoundation = ({ on }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect x="4" y="14" width="16" height="6" rx="1" stroke="#F4C542" strokeWidth="1.4"
      strokeDasharray="44" strokeDashoffset={on ? 0 : 44}
      style={{ transition: "stroke-dashoffset .9s ease .2s" }} />
    <rect x="7" y="8" width="10" height="6" rx="1" stroke="#F4C542" strokeWidth="1.4"
      strokeDasharray="32" strokeDashoffset={on ? 0 : 32}
      style={{ transition: "stroke-dashoffset .7s ease .8s" }} />
    <rect x="10" y="4" width="4" height="4" rx=".6" stroke="#F4C542" strokeWidth="1.4"
      strokeDasharray="16" strokeDashoffset={on ? 0 : 16}
      style={{ transition: "stroke-dashoffset .5s ease 1.2s" }} />
  </svg>
);

const IcDevelopment = ({ on }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="8" cy="9" r="2.5" stroke="#F4C542" strokeWidth="1.4"
      strokeDasharray="18" strokeDashoffset={on ? 0 : 18}
      style={{ transition: "stroke-dashoffset .6s ease .2s" }} />
    <circle cx="16" cy="9" r="2.5" stroke="#F4C542" strokeWidth="1.4"
      strokeDasharray="18" strokeDashoffset={on ? 0 : 18}
      style={{ transition: "stroke-dashoffset .6s ease .35s" }} />
    <path d="M3 20c0-3 2.5-5 5-5s5 2 5 5" stroke="#F4C542" strokeWidth="1.4" strokeLinecap="round"
      strokeDasharray="18" strokeDashoffset={on ? 0 : 18}
      style={{ transition: "stroke-dashoffset .7s ease .9s" }} />
    <path d="M11 20c0-3 2.5-5 5-5s5 2 5 5" stroke="#F4C542" strokeWidth="1.4" strokeLinecap="round"
      strokeDasharray="18" strokeDashoffset={on ? 0 : 18}
      style={{ transition: "stroke-dashoffset .7s ease 1.05s" }} />
    <circle cx="12" cy="6" r="1.4" fill="#00BFFF" opacity={on ? 1 : 0}
      style={{ transition: "opacity .4s ease 1.5s", filter: "drop-shadow(0 0 3px #00BFFF)" }} />
  </svg>
);

const IcExpansion = ({ on }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="8" stroke="#F4C542" strokeWidth="1.4"
      strokeDasharray="52" strokeDashoffset={on ? 0 : 52}
      style={{ transition: "stroke-dashoffset 1s ease .2s" }} />
    <ellipse cx="12" cy="12" rx="8" ry="3.5" stroke="rgba(244,197,66,.6)" strokeWidth="1"
      strokeDasharray="34" strokeDashoffset={on ? 0 : 34}
      style={{ transition: "stroke-dashoffset .8s ease .6s" }} />
    <line x1="4" y1="12" x2="20" y2="12" stroke="rgba(244,197,66,.5)" strokeWidth="1"
      strokeDasharray="16" strokeDashoffset={on ? 0 : 16}
      style={{ transition: "stroke-dashoffset .5s ease .9s" }} />
    <path d="M16 6l3 0 0 3M8 18l-3 0 0-3" stroke="#00BFFF" strokeWidth="1.4" strokeLinecap="round"
      strokeDasharray="14" strokeDashoffset={on ? 0 : 14}
      style={{ transition: "stroke-dashoffset .5s ease 1.2s", filter: "drop-shadow(0 0 3px #00BFFF)" }} />
    <path d="M14 10l5-4M10 14l-5 4" stroke="#00BFFF" strokeWidth="1.4" strokeLinecap="round"
      strokeDasharray="14" strokeDashoffset={on ? 0 : 14}
      style={{ transition: "stroke-dashoffset .5s ease 1.35s" }} />
  </svg>
);

const IcLeadership = ({ on }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    {/* crown */}
    <path d="M4 16 L6 7 L10 11 L12 5 L14 11 L18 7 L20 16 Z"
      stroke="#F4C542" strokeWidth="1.5" strokeLinejoin="round" fill="rgba(244,197,66,.15)"
      strokeDasharray="64" strokeDashoffset={on ? 0 : 64}
      style={{ transition: "stroke-dashoffset 1.1s ease .2s" }} />
    <line x1="5" y1="19" x2="19" y2="19" stroke="#F4C542" strokeWidth="1.4" strokeLinecap="round"
      strokeDasharray="16" strokeDashoffset={on ? 0 : 16}
      style={{ transition: "stroke-dashoffset .5s ease 1.2s" }} />
    {/* gems */}
    <circle cx="12" cy="5" r="1.2" fill="#00BFFF" opacity={on ? 1 : 0}
      style={{ transition: "opacity .4s ease 1.4s", filter: "drop-shadow(0 0 4px #00BFFF)" }}>
      <animate attributeName="opacity" values="1;.4;1" dur="1.8s" repeatCount="indefinite" />
    </circle>
    <circle cx="6" cy="7" r=".9" fill="#F4C542" opacity={on ? 1 : 0}
      style={{ transition: "opacity .4s ease 1.55s" }} />
    <circle cx="18" cy="7" r=".9" fill="#F4C542" opacity={on ? 1 : 0}
      style={{ transition: "opacity .4s ease 1.65s" }} />
  </svg>
);

const STAGES = [
  { tag: "Stage 04", name: "Leadership Excellence",   detail: "Performance-driven professional advancement", icon: IcLeadership, accent: "#00BFFF" },
  { tag: "Stage 03", name: "Strategic Expansion",     detail: "Broader corporate growth opportunities",      icon: IcExpansion,  accent: "#7BD8FF" },
  { tag: "Stage 02", name: "Business Development",    detail: "Leadership-based market growth",              icon: IcDevelopment, accent: "#F4C542" },
  { tag: "Stage 01", name: "Foundation Pathway",      detail: "Structured entry & professional grounding",   icon: IcFoundation,  accent: "#D4AF37" },
];

/* ── Career pathway (vertical, ascending bottom→top) ── */
function CareerPathway({ visible }) {
  const ref = useRef(null);
  const [activeIdx, setActiveIdx] = useState(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const rx = (0.5 - y) * 6;
    const ry = (x - 0.5) * 8;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
  };

  return (
    <div
      ref={ref}
      className="cg-path"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* vertical trajectory line */}
      <span aria-hidden className="cg-trail">
        <span aria-hidden className="cg-trail-fill" style={{ height: visible ? "100%" : 0 }} />
        <span aria-hidden className="cg-trail-dot" />
      </span>

      {/* apex glow */}
      <span aria-hidden className="cg-apex" style={{ opacity: visible ? 1 : 0 }} />

      {STAGES.map((s, i) => {
        const Icon = s.icon;
        const isApex = i === 0;
        return (
          <div
            key={s.tag}
            className={`cg-stage ${activeIdx === i ? "active" : ""} ${isApex ? "apex" : ""}`}
            onMouseEnter={() => setActiveIdx(i)}
            onMouseLeave={() => setActiveIdx(null)}
            style={{
              animation: visible ? `cgFadeIn .8s ${0.55 + i * 0.18}s ease both` : "none",
              opacity: visible ? undefined : 0,
              "--accent": s.accent,
            }}
          >
            {/* node */}
            <div className="cg-node">
              <span aria-hidden className="cg-node-ring" />
              <span aria-hidden className="cg-node-pulse" />
              <div className="cg-node-disc">
                <Icon on={visible} />
              </div>
            </div>

            {/* card */}
            <div className="cg-stage-card">
              <span aria-hidden className="cg-stage-corner tl" />
              <span aria-hidden className="cg-stage-corner br" />
              <span className="cg-stage-tag">{s.tag}</span>
              <h4 className="cg-stage-name">{s.name}</h4>
              <span className="cg-stage-rule" />
              <p className="cg-stage-detail">{s.detail}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function CorporateGrowth() {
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

  return (
    <section ref={rootRef} className="cg-section">
      <div aria-hidden className="cg-orb cg-orb-l" />
      <div aria-hidden className="cg-orb cg-orb-r" />
      <div aria-hidden className="cg-grid" />

      <div className="cg-inner">
        <div className="cg-layout">
          {/* LEFT — text + CTA */}
          <div className="cg-left">
            <div className="cg-eyebrow"
              style={{ animation: visible ? "cgFadeUp .8s ease both" : "none", opacity: visible ? 1 : 0 }}>
              <span className="cg-eb-line" />
              <span className="cg-eb-text">CORPORATE GROWTH</span>
              <span className="cg-eb-dot" />
            </div>

            <h2 className="cg-h2"
              style={{ animation: visible ? "cgFadeUp .9s .15s ease both" : "none", opacity: visible ? undefined : 0 }}>
              More Than{" "}
              <em className="cg-h2-grad">Capital Participation</em>
            </h2>

            <div className="cg-rule" style={{ width: visible ? 80 : 0 }} />

            <p className="cg-lead"
              style={{ animation: visible ? "cgFadeUp .8s .3s ease both" : "none", opacity: visible ? undefined : 0 }}>
              MetaSynexa Capital is also designed for professionals seeking{" "}
              <span className="cg-em-gold">structured corporate growth opportunities</span>.
            </p>

            <p className="cg-body"
              style={{ animation: visible ? "cgFadeUp .8s .42s ease both" : "none", opacity: visible ? undefined : 0 }}>
              Through our{" "}
              <span className="cg-em-blue">Corporate Growth Network</span>, individuals can participate
              in leadership-based business development, strategic expansion, and performance-driven
              professional advancement.
            </p>

            <p className="cg-body"
              style={{ animation: visible ? "cgFadeUp .8s .54s ease both" : "none", opacity: visible ? undefined : 0 }}>
              A structured career pathway supports{" "}
              <span className="cg-em-gold">long-term corporate growth</span> within the MetaSynexa ecosystem.
            </p>

            {/* CTA */}
            <div className="cg-cta-wrap"
              style={{ animation: visible ? "cgFadeUp .9s .75s ease both" : "none", opacity: visible ? undefined : 0 }}>
              <div className="cg-btn-wrap">
                <span aria-hidden className="cg-btn-ring" />
                <span aria-hidden className="cg-btn-halo" />
                <button
                  className="cg-btn"
                  onMouseMove={e => {
                    const r = e.currentTarget.getBoundingClientRect();
                    const x = ((e.clientX - r.left) / r.width) * 100;
                    const y = ((e.clientY - r.top) / r.height) * 100;
                    e.currentTarget.style.setProperty("--cgbx", `${x}%`);
                    e.currentTarget.style.setProperty("--cgby", `${y}%`);
                  }}
                >
                  <span aria-hidden className="cg-btn-spot" />
                  <span className="cg-btn-label">Explore Corporate Growth</span>
                  <span aria-hidden className="cg-btn-arrow">
                    <svg width="22" height="10" viewBox="0 0 22 10" fill="none">
                      <path d="M1 5h19m-5-4l5 4-5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT — career pathway */}
          <div className="cg-right">
            <span className="cg-path-cap" style={{ opacity: visible ? 1 : 0 }}>APEX</span>
            <CareerPathway visible={visible} />
            <span className="cg-path-base" style={{ opacity: visible ? 1 : 0 }}>BASE</span>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&display=swap');
        @property --cg-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

        @keyframes cgFadeUp { from { opacity:0; transform:translateY(28px) } to { opacity:1; transform:translateY(0) } }
        @keyframes cgFadeIn { from { opacity:0; transform: translateX(-12px) } to { opacity:1; transform: translateX(0) } }
        @keyframes cgPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.45;transform:scale(.85)} }
        @keyframes cgSpin { to { --cg-a: 360deg; } }
        @keyframes cgRing { 0%,100%{transform:scale(1);opacity:.55} 50%{transform:scale(1.18);opacity:.18} }
        @keyframes cgGridPan { 0%{background-position:0 0,0 0} 100%{background-position:80px 80px,80px 80px} }
        @keyframes cgTrailDot { 0% { top:100% } 100% { top:0% } }
        @keyframes cgApexBreathe { 0%,100%{ box-shadow: 0 0 40px rgba(0,191,255,.35), 0 0 80px rgba(244,197,66,.18) }
          50% { box-shadow: 0 0 60px rgba(0,191,255,.55), 0 0 100px rgba(244,197,66,.3) } }

        .cg-section {
          position:relative; width:100%; overflow:hidden;
          padding: clamp(2.5rem,5vw,4rem) clamp(1.25rem,5vw,4rem);
          background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%);
          font-family: 'Outfit', sans-serif;
        }
        .cg-orb { position:absolute; border-radius:50%; pointer-events:none; z-index:0; filter:blur(8px); }
        .cg-orb-l { top:-8%; left:-10%; width:540px; height:540px;
          background:radial-gradient(circle, rgba(212,175,55,.13) 0%, transparent 72%); }
        .cg-orb-r { bottom:-12%; right:-10%; width:620px; height:620px;
          background:radial-gradient(circle, rgba(0,191,255,.13) 0%, transparent 70%); }
        .cg-grid {
          position:absolute; inset:0; pointer-events:none; z-index:0;
          background-image:
            linear-gradient(rgba(212,175,55,.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,191,255,.025) 1px, transparent 1px);
          background-size: 80px 80px;
          mask-image: radial-gradient(ellipse at center, black 35%, transparent 88%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 35%, transparent 88%);
          animation: cgGridPan 26s linear infinite;
        }

        .cg-inner { position:relative; z-index:2; max-width:1200px; margin:0 auto; }
        .cg-layout { display:grid; grid-template-columns: 1fr; gap: 3rem; align-items: center; }
        @media (min-width: 1024px) {
          .cg-layout { grid-template-columns: 1fr 1.05fr; gap: 5rem; }
        }

        /* LEFT */
        .cg-eyebrow { display:flex; align-items:center; gap:12px; margin-bottom:1.75rem; }
        .cg-eb-line { display:block; width:48px; height:1px; background:linear-gradient(90deg,transparent,#b8962c); }
        .cg-eb-text { font-family:'Cinzel',serif; font-size:.7rem; font-weight:600; letter-spacing:.34em; color:#c9a84c; }
        .cg-eb-dot { width:6px; height:6px; border-radius:50%; background:#F4C542;
          box-shadow:0 0 10px rgba(244,197,66,.7),0 0 20px rgba(0,191,255,.25); animation:cgPulse 2.4s ease-in-out infinite; }

        .cg-h2 { font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(2rem,4.5vw,3.6rem); color:#f0ead8; line-height:1.1;
          letter-spacing:-.005em; margin-bottom:1.5rem; }
        .cg-h2-grad { font-style:italic;
          background:linear-gradient(135deg,#D4AF37 0%,#F4C542 50%,#D4AF37 100%);
          -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:transparent; }
        .cg-rule { height:1px; margin-bottom:1.5rem;
          background:linear-gradient(90deg, rgba(212,175,55,.7), rgba(0,191,255,.5), transparent);
          transition: width 1s ease .3s; }
        .cg-lead { font-family:'Cormorant Garamond',Georgia,serif;
          font-size:clamp(1.3rem,1.6vw,1.25rem); line-height:1.7; font-weight:400;
          color:rgba(240,234,216,.78); margin-bottom:1.1rem; }
        .cg-body { font-family:'Cormorant Garamond',Georgia,serif;
          font-size:clamp(1.3rem,1.5vw,1.12rem); line-height:1.85; font-weight:300;
          color:rgba(240,234,216,.6); margin-bottom:1.25rem; }
        .cg-em-gold { color:#F4C542; font-style:italic; }
        .cg-em-blue { color:#00BFFF; font-style:italic; }

        /* CTA */
        .cg-cta-wrap { margin-top: 2rem; }
        .cg-btn-wrap { position:relative; display:inline-block; border-radius:5px; padding:2px; }
        .cg-btn-ring {
          position:absolute; inset:-1px; border-radius:5px;
          background: conic-gradient(from var(--cg-a),
            transparent 0deg, rgba(212,175,55,.95) 50deg, rgba(244,197,66,.9) 90deg,
            rgba(0,191,255,.55) 150deg, transparent 220deg);
          animation: cgSpin 2.8s linear infinite;
          pointer-events:none;
        }
        .cg-btn-halo {
          position:absolute; inset:-7px; border-radius:7px;
          background: conic-gradient(from var(--cg-a),
            transparent 0deg, rgba(212,175,55,.32) 60deg,
            rgba(0,191,255,.22) 140deg, transparent 220deg);
          animation: cgSpin 2.8s linear infinite;
          filter: blur(12px); pointer-events:none;
        }
        .cg-btn {
          position:relative; z-index:1; overflow:hidden;
          display:inline-flex; align-items:center; gap:14px;
          padding: 16px 32px; border:none; border-radius: 4px;
          background: linear-gradient(135deg, #b78f1c 0%, #D4AF37 45%, #F4C542 100%);
          color:#020B1E; font-family:'Cinzel',serif; font-weight:600; font-size:.82rem;
          letter-spacing:.16em; text-transform:uppercase; cursor:pointer;
          transition: filter .25s ease, transform .25s ease, box-shadow .25s ease;
          white-space: nowrap;
          box-shadow: 0 6px 22px rgba(212,175,55,.28);
        }
        .cg-btn:hover {
          filter: brightness(1.1);
          transform: translateY(-2px);
          box-shadow: 0 10px 32px rgba(244,197,66,.5), 0 0 26px rgba(0,191,255,.22);
        }
        .cg-btn-spot {
          position:absolute; inset:0; pointer-events:none; opacity:0;
          background: radial-gradient(160px circle at var(--cgbx,50%) var(--cgby,50%),
            rgba(240,234,216,.22), transparent 60%);
          transition: opacity .35s ease;
        }
        .cg-btn:hover .cg-btn-spot { opacity:1; }
        .cg-btn-label { position:relative; z-index:1; }
        .cg-btn-arrow { display:inline-flex; color:#020B1E;
          transform: translateX(0); transition: transform .35s ease; }
        .cg-btn:hover .cg-btn-arrow { transform: translateX(6px); }

        /* RIGHT — Pathway */
        .cg-right {
          position:relative;
          display:flex; flex-direction:column; align-items:center;
          gap: .75rem;
        }
        .cg-path-cap, .cg-path-base {
          font-family:'Cinzel',serif; font-size:.6rem; font-weight:600;
          letter-spacing:.38em; transition: opacity .8s ease .3s;
        }
        .cg-path-cap { color: rgba(0,191,255,.85); }
        .cg-path-base { color: rgba(201,168,76,.75); }

        .cg-path {
          position:relative;
          width:100%; max-width: 480px;
          display:flex; flex-direction:column; gap: 1rem;
          padding: 1rem 0 1rem 60px;
          transform: perspective(900px) rotateX(0) rotateY(0);
          transition: transform .25s ease;
          will-change: transform;
        }

        /* trajectory line */
        .cg-trail {
          position:absolute;
          left: 36px; top: 26px; bottom: 26px; width: 2px;
          background: linear-gradient(180deg, rgba(0,191,255,.15), rgba(212,175,55,.15));
          border-radius: 2px;
          overflow: hidden;
        }
        .cg-trail-fill {
          position:absolute; left:0; right:0; top:0;
          background: linear-gradient(180deg,
            rgba(0,191,255,.9) 0%, rgba(123,216,255,.85) 25%,
            rgba(244,197,66,.85) 60%, rgba(212,175,55,.85) 100%);
          box-shadow: 0 0 12px rgba(0,191,255,.4), 0 0 8px rgba(244,197,66,.3);
          transition: height 1.6s ease .35s;
        }
        .cg-trail-dot {
          position:absolute; left:50%; top:100%; transform: translate(-50%,-50%);
          width:6px; height:6px; border-radius:50%;
          background: #F4C542;
          box-shadow: 0 0 10px #F4C542, 0 0 18px rgba(244,197,66,.6);
          animation: cgTrailDot 4s ease-in-out infinite;
        }

        /* apex glow */
        .cg-apex {
          position:absolute; left: 30px; top: 6px;
          width: 16px; height: 16px; border-radius: 50%;
          background: radial-gradient(circle, rgba(0,191,255,.9) 0%, rgba(0,191,255,0) 70%);
          animation: cgApexBreathe 3s ease-in-out infinite;
          transition: opacity 1s ease .8s;
        }

        /* stage */
        .cg-stage {
          position:relative;
          display:flex; align-items:center; gap: 1rem;
          cursor: pointer;
        }
        .cg-stage.apex { margin-bottom: .5rem; }

        .cg-node {
          position:relative;
          width: 56px; height: 56px; flex-shrink: 0;
          margin-left: -44px;
          z-index: 2;
        }
        .cg-node-ring {
          position:absolute; inset:-3px; border-radius:50%;
          background: conic-gradient(from var(--cg-a),
            transparent 0deg, color-mix(in srgb, var(--accent) 80%, transparent) 70deg,
            color-mix(in srgb, var(--accent) 50%, transparent) 150deg, transparent 230deg);
          mask: radial-gradient(circle, transparent 60%, black 62%);
          -webkit-mask: radial-gradient(circle, transparent 60%, black 62%);
          animation: cgSpin 5s linear infinite;
          opacity: .8; transition: opacity .35s ease;
        }
        .cg-stage:hover .cg-node-ring, .cg-stage.active .cg-node-ring { opacity: 1; }
        .cg-node-pulse {
          position:absolute; inset:0; border-radius:50%;
          border:1px solid color-mix(in srgb, var(--accent) 40%, transparent);
          animation: cgRing 2.6s ease-in-out infinite;
        }
        .cg-node-disc {
          position:relative;
          width: 56px; height: 56px; border-radius: 50%;
          display:flex; align-items:center; justify-content:center;
          background:
            radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 60%),
            linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98));
          border:1px solid color-mix(in srgb, var(--accent) 55%, transparent);
          box-shadow:
            inset 0 0 14px color-mix(in srgb, var(--accent) 14%, transparent),
            0 0 18px color-mix(in srgb, var(--accent) 22%, transparent);
          transition: box-shadow .35s ease, transform .35s ease;
        }
        .cg-stage:hover .cg-node-disc, .cg-stage.active .cg-node-disc {
          transform: scale(1.06);
          box-shadow:
            inset 0 0 14px color-mix(in srgb, var(--accent) 18%, transparent),
            0 0 26px color-mix(in srgb, var(--accent) 38%, transparent);
        }

        /* stage card */
        .cg-stage-card {
          position:relative;
          flex: 1;
          padding: .9rem 1.1rem;
          border-radius: 10px;
          background: linear-gradient(160deg, rgba(6,19,37,.5) 0%, rgba(2,11,30,.7) 100%);
          border: 1px solid color-mix(in srgb, var(--accent) 25%, rgba(212,175,55,.16));
          backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
          transition: border-color .35s ease, transform .35s ease, box-shadow .35s ease, background .35s ease;
        }
        .cg-stage:hover .cg-stage-card, .cg-stage.active .cg-stage-card {
          transform: translateX(6px);
          border-color: color-mix(in srgb, var(--accent) 60%, transparent);
          background: linear-gradient(160deg, rgba(6,19,37,.7) 0%, rgba(2,11,30,.82) 100%);
          box-shadow: 0 14px 30px rgba(2,11,30,.5),
            0 0 20px color-mix(in srgb, var(--accent) 25%, transparent);
        }

        .cg-stage-corner {
          position:absolute; width: 12px; height: 12px;
          border-style: solid; border-width: 0;
          border-color: color-mix(in srgb, var(--accent) 55%, transparent);
          transition: border-color .35s ease;
        }
        .cg-stage-corner.tl { top:6px; left:6px; border-top-width:1px; border-left-width:1px; }
        .cg-stage-corner.br { bottom:6px; right:6px; border-bottom-width:1px; border-right-width:1px; }
        .cg-stage:hover .cg-stage-corner, .cg-stage.active .cg-stage-corner {
          border-color: color-mix(in srgb, var(--accent) 85%, transparent);
        }

        .cg-stage-tag {
          display:block; font-family:'DM Mono', monospace;
          font-size:.6rem; letter-spacing:.32em; text-transform:uppercase;
          color: color-mix(in srgb, var(--accent) 80%, white 15%);
          margin-bottom: .25rem;
        }
        .cg-stage-name {
          font-family:'Playfair Display',Georgia,serif;
          font-size: clamp(1.05rem, 1.5vw, 1.2rem);
          font-weight: 600; color: #f0ead8;
          line-height: 1.25; margin-bottom: .35rem;
        }
        .cg-stage-rule {
          display:block; width: 32px; height: 1px; margin-bottom: .5rem;
          background: linear-gradient(90deg, var(--accent), transparent);
          transition: width .35s ease;
        }
        .cg-stage:hover .cg-stage-rule, .cg-stage.active .cg-stage-rule { width: 60px; }
        .cg-stage-detail {
          font-family:'Cormorant Garamond',Georgia,serif;
          font-size: .95rem; line-height: 1.55;
          color: rgba(240,234,216,.55); font-style: italic;
        }

        /* ──────────── RESPONSIVE ──────────── */
        @media (max-width: 1023px) {
          .cg-layout { gap: 4rem; }
          .cg-right { margin: 0 auto; max-width: 560px; width: 100%; }
        }

        @media (max-width: 768px) {
          .cg-section { padding: clamp(2rem, 4vw, 3rem) clamp(1rem, 4vw, 1.75rem); }
          .cg-layout { gap: 3rem; }
          .cg-h2 { font-size: clamp(1.85rem, 7vw, 2.4rem); margin-bottom: 1.25rem; }
          .cg-rule { margin-bottom: 1.25rem; }
          .cg-lead { font-size: 1.05rem; line-height: 1.65; }
          .cg-body { font-size: 1rem; line-height: 1.75; margin-bottom: 1rem; }
          .cg-cta-wrap { margin-top: 1.75rem; }

          /* Disable 3D tilt on touch / small screens */
          .cg-path { transform: none !important; }

          /* Tighter pathway geometry */
          .cg-path { padding: .75rem 0 .75rem 52px; gap: .85rem; max-width: 100%; }
          .cg-trail { left: 30px; top: 22px; bottom: 22px; }
          .cg-apex { left: 24px; top: 4px; width: 14px; height: 14px; }
          .cg-node { width: 50px; height: 50px; margin-left: -38px; }
          .cg-node-disc { width: 50px; height: 50px; }
          .cg-stage { gap: .85rem; }
          .cg-stage-card { padding: .8rem 1rem; }
          .cg-stage-tag { font-size: .56rem; letter-spacing: .26em; }
          .cg-stage-name { font-size: 1rem; }
          .cg-stage-detail { font-size: .9rem; line-height: 1.5; }

          /* Path caps */
          .cg-path-cap, .cg-path-base { font-size: .56rem; letter-spacing: .32em; }
        }

        @media (max-width: 480px) {
          .cg-section { padding: 1.5rem .9rem; }
          .cg-eyebrow { gap: 8px; margin-bottom: 1.25rem; }
          .cg-eb-line { width: 32px; }
          .cg-eb-text { font-size: .62rem; letter-spacing: .26em; }
          .cg-h2 { font-size: 1.85rem; line-height: 1.15; }
          .cg-lead { font-size: 1rem; }
          .cg-body { font-size: .95rem; line-height: 1.7; }

          /* Full-width CTA */
          .cg-cta-wrap { width: 100%; }
          .cg-btn-wrap { display: block; width: 100%; }
          .cg-btn {
            width: 100%; justify-content: center;
            padding: 14px 18px; font-size: .68rem;
            letter-spacing: .12em; gap: 10px;
            white-space: normal; text-align: center;
          }
          .cg-btn-arrow svg { width: 18px; height: 9px; }

          /* Pathway compact */
          .cg-path { padding: .5rem 0 .5rem 46px; gap: .75rem; }
          .cg-trail { left: 26px; }
          .cg-apex { left: 20px; width: 12px; height: 12px; }
          .cg-node { width: 44px; height: 44px; margin-left: -34px; }
          .cg-node-disc { width: 44px; height: 44px; }
          .cg-node-disc svg { width: 18px; height: 18px; }
          .cg-stage-card { padding: .75rem .85rem; border-radius: 8px; }
          .cg-stage-name { font-size: .95rem; }
          .cg-stage-detail { font-size: .85rem; line-height: 1.45; }
          .cg-stage:hover .cg-stage-card, .cg-stage.active .cg-stage-card { transform: none; }
        }
      `}</style>
    </section>
  );
}
