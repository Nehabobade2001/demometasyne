import { useEffect, useRef, useState } from "react";

/* ── Stylized founder silhouette SVG (draws on mount, eye/forehead beacon glows) ── */
const FounderAvatar = ({ on }) => (
  <svg width="120" height="120" viewBox="0 0 140 140" fill="none">
    <defs>
      <linearGradient id="fv-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F4C542" />
        <stop offset="100%" stopColor="#D4AF37" />
      </linearGradient>
      <radialGradient id="fv-aura" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor="rgba(244,197,66,0.25)" />
        <stop offset="100%" stopColor="rgba(244,197,66,0)" />
      </radialGradient>
    </defs>
    {/* aura halo */}
    <circle cx="70" cy="55" r="44" fill="url(#fv-aura)" opacity={on ? 1 : 0}
      style={{ transition: "opacity 1s ease 1.2s" }} />
    {/* head */}
    <circle cx="70" cy="55" r="22" stroke="url(#fv-grad)" strokeWidth="1.6"
      strokeDasharray="140" strokeDashoffset={on ? 0 : 140}
      style={{ transition: "stroke-dashoffset 1.3s ease .25s" }} />
    {/* shoulders / bust */}
    <path d="M30 128 C30 100 46 86 70 86 C94 86 110 100 110 128"
      stroke="url(#fv-grad)" strokeWidth="1.6" strokeLinecap="round"
      strokeDasharray="120" strokeDashoffset={on ? 0 : 120}
      style={{ transition: "stroke-dashoffset 1.4s ease .6s" }} />
    {/* collar / lapel ornament */}
    <path d="M58 96 L70 110 L82 96"
      stroke="rgba(212,175,55,.55)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
      strokeDasharray="40" strokeDashoffset={on ? 0 : 40}
      style={{ transition: "stroke-dashoffset .9s ease 1.4s" }} />
    {/* forehead beacon */}
    <circle cx="70" cy="42" r="2.5" fill="#00BFFF" opacity={on ? 1 : 0}
      style={{ transition: "opacity .5s ease 1.6s", filter: "drop-shadow(0 0 5px #00BFFF)" }}>
      <animate attributeName="opacity" values="1;.4;1" dur="2.4s" repeatCount="indefinite" />
    </circle>
    {/* eye line subtle */}
    <line x1="60" y1="55" x2="66" y2="55" stroke="rgba(244,197,66,.55)" strokeWidth="1.2" strokeLinecap="round"
      strokeDasharray="6" strokeDashoffset={on ? 0 : 6}
      style={{ transition: "stroke-dashoffset .4s ease 1.8s" }} />
    <line x1="74" y1="55" x2="80" y2="55" stroke="rgba(244,197,66,.55)" strokeWidth="1.2" strokeLinecap="round"
      strokeDasharray="6" strokeDashoffset={on ? 0 : 6}
      style={{ transition: "stroke-dashoffset .4s ease 1.88s" }} />
    {/* lapel pin */}
    <circle cx="70" cy="100" r="1.6" fill="#F4C542" opacity={on ? 1 : 0}
      style={{ transition: "opacity .4s ease 2s", filter: "drop-shadow(0 0 4px #F4C542)" }} />
  </svg>
);

/* ── Pillar chip ── */
function PillarChip({ label, icon, visible, delay, accent }) {
  return (
    <span
      className="fv-chip"
      style={{
        "--accent": accent,
        animation: visible ? `fvFadeUp .8s ${delay}s ease both` : "none",
        opacity: visible ? undefined : 0,
      }}
    >
      <span className="fv-chip-ico">{icon}</span>
      <span className="fv-chip-label">{label}</span>
    </span>
  );
}

export default function FounderVision() {
  const rootRef = useRef(null);
  const avatarRef = useRef(null);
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

  const onAvatarMove = (e) => {
    const el = avatarRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const rx = (0.5 - y) * 10;
    const ry = (x - 0.5) * 12;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };
  const onAvatarLeave = () => {
    const el = avatarRef.current;
    if (el) el.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
  };

  return (
    <section ref={rootRef} className="fv-section">
      <div aria-hidden className="fv-orb fv-orb-l" />
      <div aria-hidden className="fv-orb fv-orb-r" />
      <div aria-hidden className="fv-grid" />
      <div aria-hidden className="fv-vignette" />

      <div className="fv-inner">
        {/* Eyebrow */}
        <div className="fv-eyebrow"
          style={{ animation: visible ? "fvFadeUp .8s ease both" : "none", opacity: visible ? 1 : 0 }}>
          <span className="fv-eb-line" />
          <span className="fv-eb-text">FOUNDER VISION</span>
          <span className="fv-eb-dot" />
          <span className="fv-eb-line fv-eb-line-r" />
        </div>

        {/* Avatar */}
        <div
          ref={avatarRef}
          className="fv-avatar"
          onMouseMove={onAvatarMove}
          onMouseLeave={onAvatarLeave}
          style={{
            animation: visible ? "fvFadeUp 1s .15s ease both" : "none",
            opacity: visible ? undefined : 0,
          }}
        >
          {/* outer aura rings */}
          <span aria-hidden className="fv-aura fv-aura-1" />
          <span aria-hidden className="fv-aura fv-aura-2" />
          <span aria-hidden className="fv-aura fv-aura-3" />

          {/* central disc */}
          <div className="fv-avatar-disc">
            <span aria-hidden className="fv-disc-rot" />
            <span aria-hidden className="fv-disc-rot fv-disc-rot-2" />
            <div className="fv-disc-inner">
              <FounderAvatar on={visible} />
            </div>
          </div>

          {/* orbiting dots */}
          <span aria-hidden className="fv-orbit-dot fv-orbit-dot-1" />
          <span aria-hidden className="fv-orbit-dot fv-orbit-dot-2" />
        </div>

        {/* Pillar chips */}
        <div className="fv-pillars">
          <PillarChip
            label="VISION"
            accent="#F4C542"
            visible={visible}
            delay={0.42}
            icon={
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            }
          />
          <PillarChip
            label="DISCIPLINE"
            accent="#D4AF37"
            visible={visible}
            delay={0.55}
            icon={
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M12 3l8 4v5c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9V7l8-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                <path d="M8 12l3 3 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            }
          />
          <PillarChip
            label="STRATEGIC INTELLIGENCE"
            accent="#00BFFF"
            visible={visible}
            delay={0.68}
            icon={
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M12 6v2M12 16v2M6 12h2M16 12h2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                <circle cx="12" cy="12" r="1.6" fill="currentColor"/>
              </svg>
            }
          />
        </div>

        {/* Heading */}
        <h2 className="fv-h2"
          style={{ animation: visible ? "fvFadeUp .9s .8s ease both" : "none", opacity: visible ? undefined : 0 }}>
          Leadership Built on{" "}
          <em className="fv-h2-gold">Vision,</em>{" "}
          <em className="fv-h2-gold">Discipline,</em> and{" "}
          <em className="fv-h2-blue">Strategic Intelligence</em>
        </h2>

        <div className="fv-rule" style={{ width: visible ? 160 : 0 }} />

        {/* Manifesto body */}
        <p className="fv-body"
          style={{ animation: visible ? "fvFadeUp .9s 1s ease both" : "none", opacity: visible ? undefined : 0 }}>
          MetaSynexa Capital was established with the vision of building a{" "}
          <span className="fv-em-gold">disciplined financial intelligence ecosystem</span> where
          structured capital participation, market intelligence, and corporate leadership growth
          operate together under one integrated framework.
        </p>

        <p className="fv-body fv-body-2"
          style={{ animation: visible ? "fvFadeUp .9s 1.15s ease both" : "none", opacity: visible ? undefined : 0 }}>
          Our goal is to build a{" "}
          <span className="fv-em-blue">globally respected private capital intelligence model</span>{" "}
          based on discipline, governance, and innovation.
        </p>

        {/* Signature flourish */}
        <div className="fv-signature"
          style={{ animation: visible ? "fvFadeUp 1s 1.3s ease both" : "none", opacity: visible ? undefined : 0 }}>
          <svg className="fv-sig-svg" width="220" height="40" viewBox="0 0 220 40" fill="none">
            <path
              d="M10 22 C 30 6, 45 30, 60 18 S 90 8, 105 22 S 140 30, 160 14 S 200 24, 215 18"
              stroke="url(#fv-sig-grad)" strokeWidth="1.6" strokeLinecap="round" fill="none"
              strokeDasharray="260" strokeDashoffset={visible ? 0 : 260}
              style={{ transition: "stroke-dashoffset 2s ease 1.4s" }}
            />
            <defs>
              <linearGradient id="fv-sig-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="50%" stopColor="#F4C542" />
                <stop offset="100%" stopColor="#00BFFF" />
              </linearGradient>
            </defs>
          </svg>
          <span className="fv-sig-meta">
            <span className="fv-sig-dash" />
            <span className="fv-sig-text">FOUNDER · METASYNEXA CAPITAL</span>
            <span className="fv-sig-dash" />
          </span>
        </div>

        {/* CTA */}
        <div className="fv-cta-wrap"
          style={{ animation: visible ? "fvFadeUp 1s 1.55s ease both" : "none", opacity: visible ? undefined : 0 }}>
          <div className="fv-btn-wrap">
            <span aria-hidden className="fv-btn-ring" />
            <span aria-hidden className="fv-btn-halo" />
            <button
              className="fv-btn"
              onMouseMove={e => {
                const r = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - r.left) / r.width) * 100;
                const y = ((e.clientY - r.top) / r.height) * 100;
                e.currentTarget.style.setProperty("--fvbx", `${x}%`);
                e.currentTarget.style.setProperty("--fvby", `${y}%`);
              }}
            >
              <span aria-hidden className="fv-btn-spot" />
              <span className="fv-btn-label">Read Founder&rsquo;s Message</span>
              <span aria-hidden className="fv-btn-arrow">
                <svg width="22" height="10" viewBox="0 0 22 10" fill="none">
                  <path d="M1 5h19m-5-4l5 4-5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&display=swap');
        @property --fv-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @property --fv-a2 { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

        @keyframes fvFadeUp { from { opacity:0; transform:translateY(28px) } to { opacity:1; transform:translateY(0) } }
        @keyframes fvPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.45;transform:scale(.85)} }
        @keyframes fvSpin { to { --fv-a: 360deg; } }
        @keyframes fvSpin2 { to { --fv-a2: -360deg; } }
        @keyframes fvAuraBreathe { 0%,100% { transform: translate(-50%,-50%) scale(1); opacity:.6 }
          50% { transform: translate(-50%,-50%) scale(1.06); opacity:.4 } }
        @keyframes fvOrbit { to { transform: rotate(360deg); } }
        @keyframes fvGridPan { 0%{background-position:0 0,0 0} 100%{background-position:80px 80px,80px 80px} }

        .fv-section {
          position:relative; width:100%; overflow:hidden;
          padding: clamp(2.5rem,5vw,4.5rem) clamp(1.25rem,5vw,4rem);
          background: radial-gradient(ellipse at top, #061325 0%, #020B1E 55%, #020B1E 100%);
          font-family: 'Outfit', sans-serif;
        }
        .fv-orb { position:absolute; border-radius:50%; pointer-events:none; z-index:0; filter:blur(8px); }
        .fv-orb-l { top:5%; left:-15%; width:620px; height:620px;
          background:radial-gradient(circle, rgba(212,175,55,.13) 0%, transparent 72%); }
        .fv-orb-r { bottom:-12%; right:-10%; width:580px; height:580px;
          background:radial-gradient(circle, rgba(0,191,255,.13) 0%, transparent 70%); }
        .fv-grid {
          position:absolute; inset:0; pointer-events:none; z-index:0;
          background-image:
            linear-gradient(rgba(212,175,55,.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,191,255,.025) 1px, transparent 1px);
          background-size: 80px 80px;
          mask-image: radial-gradient(ellipse at center, black 35%, transparent 88%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 35%, transparent 88%);
          animation: fvGridPan 26s linear infinite;
        }
        .fv-vignette {
          position:absolute; inset:0; pointer-events:none; z-index:1;
          background: radial-gradient(ellipse 60% 50% at 50% 38%,
            rgba(244,197,66,.06) 0%, transparent 60%);
        }

        .fv-inner { position:relative; z-index:2; max-width:880px; margin:0 auto;
          display:flex; flex-direction:column; align-items:center; text-align:center; }

        /* Eyebrow */
        .fv-eyebrow { display:flex; align-items:center; gap:12px; margin-bottom:2rem; }
        .fv-eb-line { display:block; width:48px; height:1px; background:linear-gradient(90deg,transparent,#b8962c); }
        .fv-eb-line-r { background:linear-gradient(90deg,#b8962c,transparent); }
        .fv-eb-text { font-family:'Cinzel',serif; font-size:.7rem; font-weight:600; letter-spacing:.34em; color:#c9a84c; }
        .fv-eb-dot { width:6px; height:6px; border-radius:50%; background:#F4C542;
          box-shadow:0 0 10px rgba(244,197,66,.7),0 0 20px rgba(0,191,255,.25); animation:fvPulse 2.4s ease-in-out infinite; }

        /* AVATAR */
        .fv-avatar {
          position:relative;
          width: 220px; height: 220px;
          margin-bottom: 1.75rem;
          transform: perspective(900px) rotateX(0) rotateY(0);
          transition: transform .3s ease;
          will-change: transform;
        }
        .fv-aura {
          position:absolute; left:50%; top:50%;
          border-radius:50%;
          transform: translate(-50%,-50%);
          animation: fvAuraBreathe 4s ease-in-out infinite;
        }
        .fv-aura-1 {
          width: 220px; height: 220px;
          border: 1px solid rgba(244,197,66,.25);
          box-shadow: inset 0 0 28px rgba(244,197,66,.12);
        }
        .fv-aura-2 {
          width: 280px; height: 280px;
          border: 1px dashed rgba(0,191,255,.2);
          animation-delay: 1s;
        }
        .fv-aura-3 {
          width: 340px; height: 340px;
          border: 1px solid rgba(212,175,55,.1);
          animation-delay: 2s;
        }

        .fv-avatar-disc {
          position:relative;
          width: 180px; height: 180px;
          margin: 20px auto 0;
          border-radius: 50%;
          display:flex; align-items:center; justify-content:center;
        }
        .fv-disc-rot {
          position:absolute; inset:-6px; border-radius:50%;
          background: conic-gradient(from var(--fv-a),
            transparent 0deg, rgba(244,197,66,.9) 70deg,
            rgba(0,191,255,.7) 180deg, transparent 260deg);
          mask: radial-gradient(circle, transparent 72%, black 74%);
          -webkit-mask: radial-gradient(circle, transparent 72%, black 74%);
          animation: fvSpin 7s linear infinite;
        }
        .fv-disc-rot-2 {
          inset:-16px;
          background: conic-gradient(from var(--fv-a2),
            transparent 0deg, rgba(244,197,66,.3) 90deg,
            rgba(0,191,255,.25) 200deg, transparent 280deg);
          mask: radial-gradient(circle, transparent 80%, black 82%);
          -webkit-mask: radial-gradient(circle, transparent 80%, black 82%);
          animation: fvSpin2 12s linear infinite;
          filter: blur(2px);
        }
        .fv-disc-inner {
          position:relative;
          width: 168px; height: 168px;
          border-radius: 50%;
          display:flex; align-items:flex-end; justify-content:center;
          background:
            radial-gradient(circle at 50% 35%, rgba(244,197,66,.18), transparent 65%),
            linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.99));
          border: 1px solid rgba(244,197,66,.45);
          box-shadow:
            inset 0 0 28px rgba(244,197,66,.15),
            0 0 36px rgba(0,191,255,.18);
          overflow: hidden;
        }

        /* orbiting dots */
        .fv-orbit-dot {
          position:absolute; left:50%; top:50%;
          width: 6px; height: 6px; border-radius:50%;
          margin-left: -3px; margin-top: -3px;
          transform-origin: center;
        }
        .fv-orbit-dot-1 {
          background: #F4C542;
          box-shadow: 0 0 10px #F4C542, 0 0 18px rgba(244,197,66,.6);
          animation: fvOrbit 7s linear infinite;
          --r: 105px;
        }
        .fv-orbit-dot-1::before {
          content:''; position:absolute; left:50%; top:50%;
          width:6px; height:6px; border-radius:50%; background: inherit; box-shadow: inherit;
          transform: translate(-50%,-50%) translateX(105px);
        }
        .fv-orbit-dot-2 {
          background: #00BFFF;
          box-shadow: 0 0 10px #00BFFF, 0 0 18px rgba(0,191,255,.6);
          animation: fvOrbit 11s linear infinite reverse;
        }
        .fv-orbit-dot-2::before {
          content:''; position:absolute; left:50%; top:50%;
          width:6px; height:6px; border-radius:50%; background: inherit; box-shadow: inherit;
          transform: translate(-50%,-50%) translateY(135px);
        }

        /* clear the dot itself, use only ::before traveling */
        .fv-orbit-dot { background: transparent !important; box-shadow: none !important; }

        /* Pillar chips */
        .fv-pillars {
          display:flex; flex-wrap:wrap; gap: .75rem; justify-content:center;
          margin-bottom: 2.5rem;
        }
        .fv-chip {
          display:inline-flex; align-items:center; gap: 8px;
          padding: .5rem .9rem;
          border-radius: 999px;
          background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 12%, rgba(6,19,37,.6)),
            rgba(6,19,37,.6));
          border: 1px solid color-mix(in srgb, var(--accent) 35%, rgba(212,175,55,.18));
          backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
          transition: transform .35s ease, border-color .35s ease, box-shadow .35s ease;
        }
        .fv-chip:hover {
          transform: translateY(-2px);
          border-color: color-mix(in srgb, var(--accent) 65%, transparent);
          box-shadow: 0 6px 18px rgba(2,11,30,.5),
            0 0 14px color-mix(in srgb, var(--accent) 35%, transparent);
        }
        .fv-chip-ico {
          display:inline-flex; align-items:center; justify-content:center;
          color: var(--accent);
          filter: drop-shadow(0 0 4px color-mix(in srgb, var(--accent) 60%, transparent));
        }
        .fv-chip-label {
          font-family:'Cinzel',serif; font-size:.6rem; font-weight:600;
          letter-spacing:.3em; text-transform: uppercase;
          color: rgba(240,234,216,.88);
        }

        /* Heading */
        .fv-h2 { font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(2rem,4.4vw,3.4rem); color:#f0ead8; line-height:1.15;
          letter-spacing:-.005em; margin-bottom: 1.5rem; max-width: 820px; }
        .fv-h2-gold { font-style:italic;
          background:linear-gradient(135deg,#D4AF37 0%,#F4C542 50%,#D4AF37 100%);
          -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:transparent; }
        .fv-h2-blue { font-style:italic;
          background:linear-gradient(135deg,#0090CC 0%,#00BFFF 50%,#0090CC 100%);
          -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:transparent; }

        .fv-rule { height:1px; margin:0 auto 2rem;
          background:linear-gradient(90deg,transparent,rgba(212,175,55,.7),rgba(0,191,255,.5),transparent);
          transition: width 1s ease .35s; }

        .fv-body {
          font-family:'Cormorant Garamond',Georgia,serif;
          font-size:clamp(1.3rem,1.7vw,1.3rem);
          line-height: 1.8;
          color: rgba(240,234,216,.72);
          font-weight: 400; font-style: italic;
          max-width: 720px;
          margin: 0 auto 1.25rem;
        }
        .fv-body-2 { color: rgba(240,234,216,.58); font-weight: 400; }
        .fv-em-gold { color:#F4C542; font-style:italic; }
        .fv-em-blue { color:#00BFFF; font-style:italic; }

        /* Signature */
        .fv-signature {
          margin-top: 1rem; margin-bottom: 2rem;
          display:flex; flex-direction:column; align-items:center; gap: .65rem;
        }
        .fv-sig-svg { filter: drop-shadow(0 0 8px rgba(244,197,66,.25)); }
        .fv-sig-meta { display:flex; align-items:center; gap: 10px; }
        .fv-sig-dash {
          display:inline-block; width:34px; height:1px;
          background: linear-gradient(90deg, transparent, rgba(212,175,55,.6), transparent);
        }
        .fv-sig-text {
          font-family:'Cinzel',serif; font-size:.6rem; font-weight:600;
          letter-spacing: .38em; color: rgba(201,168,76,.85);
          text-transform: uppercase;
        }

        /* CTA */
        .fv-cta-wrap { display:flex; justify-content:center; }
        .fv-btn-wrap { position:relative; display:inline-block; border-radius:5px; padding:2px; }
        .fv-btn-ring {
          position:absolute; inset:-1px; border-radius:5px;
          background: conic-gradient(from var(--fv-a),
            transparent 0deg, rgba(212,175,55,.95) 50deg, rgba(244,197,66,.9) 90deg,
            rgba(0,191,255,.55) 150deg, transparent 220deg);
          animation: fvSpin 2.8s linear infinite;
          pointer-events:none;
        }
        .fv-btn-halo {
          position:absolute; inset:-7px; border-radius:7px;
          background: conic-gradient(from var(--fv-a),
            transparent 0deg, rgba(212,175,55,.32) 60deg,
            rgba(0,191,255,.22) 140deg, transparent 220deg);
          animation: fvSpin 2.8s linear infinite;
          filter: blur(12px); pointer-events:none;
        }
        .fv-btn {
          position:relative; z-index:1; overflow:hidden;
          display:inline-flex; align-items:center; gap:14px;
          padding: 16px 34px; border:none; border-radius: 4px;
          background: linear-gradient(135deg, #b78f1c 0%, #D4AF37 45%, #F4C542 100%);
          color:#020B1E; font-family:'Cinzel',serif; font-weight:600; font-size:.82rem;
          letter-spacing:.16em; text-transform:uppercase; cursor:pointer;
          transition: filter .25s ease, transform .25s ease, box-shadow .25s ease;
          white-space: nowrap;
          box-shadow: 0 6px 22px rgba(212,175,55,.28);
        }
        .fv-btn:hover {
          filter: brightness(1.1);
          transform: translateY(-2px);
          box-shadow: 0 10px 32px rgba(244,197,66,.5), 0 0 26px rgba(0,191,255,.22);
        }
        .fv-btn-spot {
          position:absolute; inset:0; pointer-events:none; opacity:0;
          background: radial-gradient(160px circle at var(--fvbx,50%) var(--fvby,50%),
            rgba(240,234,216,.22), transparent 60%);
          transition: opacity .35s ease;
        }
        .fv-btn:hover .fv-btn-spot { opacity:1; }
        .fv-btn-label { position:relative; z-index:1; }
        .fv-btn-arrow { display:inline-flex; color:#020B1E;
          transform: translateX(0); transition: transform .35s ease; }
        .fv-btn:hover .fv-btn-arrow { transform: translateX(6px); }
      `}</style>
    </section>
  );
}
