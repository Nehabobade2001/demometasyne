import { useEffect, useRef, useState } from "react";

/* ── Rotating "Limited Access" seal with curved text ── */
function MembershipSeal({ visible }) {
  return (
    <div className="fc-seal">
      {/* outer aura rings */}
      <span aria-hidden className="fc-seal-aura fc-seal-aura-1" />
      <span aria-hidden className="fc-seal-aura fc-seal-aura-2" />

      {/* curved rotating text */}
      <svg className="fc-seal-text" viewBox="0 0 200 200">
        <defs>
          <path id="fc-seal-arc" d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0" />
        </defs>
        <text fontFamily="'Cinzel', serif" fontSize="10" fontWeight="600" letterSpacing="6" fill="#c9a84c">
          <textPath href="#fc-seal-arc" startOffset="0">
            · LIMITED ACCESS · PRIVATE CAPITAL MEMBERS · LIMITED ACCESS · PRIVATE CAPITAL
          </textPath>
        </text>
      </svg>

      {/* spinning conic rings */}
      <span aria-hidden className="fc-seal-rot fc-seal-rot-1" />
      <span aria-hidden className="fc-seal-rot fc-seal-rot-2" />

      {/* center medallion */}
      <div className="fc-seal-core">
        <span aria-hidden className="fc-seal-core-glow" />
        <svg width="44" height="44" viewBox="0 0 48 48" fill="none">
          <defs>
            <linearGradient id="fc-seal-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F4C542" />
              <stop offset="100%" stopColor="#D4AF37" />
            </linearGradient>
          </defs>
          {/* hexagon */}
          <path d="M24 4 L40 14 V34 L24 44 L8 34 V14 Z"
            stroke="url(#fc-seal-grad)" strokeWidth="1.5" fill="rgba(244,197,66,.08)"
            strokeDasharray="140" strokeDashoffset={visible ? 0 : 140}
            style={{ transition: "stroke-dashoffset 1.2s ease .3s" }} />
          {/* star */}
          <path d="M24 14 L26.5 21.5 L34 21.5 L28 26 L30.5 33.5 L24 28.5 L17.5 33.5 L20 26 L14 21.5 L21.5 21.5 Z"
            fill="url(#fc-seal-grad)" opacity={visible ? 1 : 0}
            style={{ transition: "opacity .8s ease 1.2s", filter: "drop-shadow(0 0 5px rgba(244,197,66,.5))" }} />
          <circle cx="24" cy="24" r="2" fill="#00BFFF" opacity={visible ? 1 : 0}
            style={{ transition: "opacity .5s ease 1.7s", filter: "drop-shadow(0 0 4px #00BFFF)" }}>
            <animate attributeName="opacity" values="1;.5;1" dur="2s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
    </div>
  );
}

export default function FinalCTA() {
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

  /* 10 seat dots — 7 filled, 3 open, to imply scarcity */
  const seats = Array.from({ length: 10 }, (_, i) => i < 7);

  return (
    <section ref={rootRef} className="fc-section">
      {/* Background layers */}
      <div aria-hidden className="fc-bg-stars" />
      <div aria-hidden className="fc-bg-spot fc-bg-spot-tl" />
      <div aria-hidden className="fc-bg-spot fc-bg-spot-tr" />
      <div aria-hidden className="fc-bg-spot fc-bg-spot-b" />
      <div aria-hidden className="fc-grid" />

      {/* Corner ornaments */}
      <span aria-hidden className="fc-corner tl" />
      <span aria-hidden className="fc-corner tr" />
      <span aria-hidden className="fc-corner bl" />
      <span aria-hidden className="fc-corner br" />

      <div className="fc-inner">
        {/* Eyebrow */}
        <div className="fc-eyebrow"
          style={{ animation: visible ? "fcFadeUp .8s ease both" : "none", opacity: visible ? 1 : 0 }}>
          <span className="fc-eb-line" />
          <span className="fc-eb-text">FINAL CAPITAL INVITATION</span>
          <span className="fc-eb-dot" />
          <span className="fc-eb-line fc-eb-line-r" />
        </div>

        {/* Membership Seal */}
        <div
          style={{
            animation: visible ? "fcFadeUp 1s .15s ease both" : "none",
            opacity: visible ? undefined : 0,
          }}
        >
          <MembershipSeal visible={visible} />
        </div>

        {/* Heading */}
        <h2 className="fc-h2"
          style={{ animation: visible ? "fcFadeUp 1s .35s ease both" : "none", opacity: visible ? undefined : 0 }}>
          Join a <em className="fc-h2-gold">Structured Financial Ecosystem</em>
          <br />
          Built for <em className="fc-h2-blue">Long-Term Strategic Participation</em>
        </h2>

        <div className="fc-rule" style={{ width: visible ? 180 : 0 }} />

        {/* Body */}
        <p className="fc-body fc-body-1"
          style={{ animation: visible ? "fcFadeUp .9s .55s ease both" : "none", opacity: visible ? undefined : 0 }}>
          MetaSynexa Capital is designed for{" "}
          <span className="fc-em-gold">selected individuals</span> who value
          disciplined financial participation, structured market intelligence,
          and long-term strategic growth.
        </p>

        <p className="fc-body fc-body-2"
          style={{ animation: visible ? "fcFadeUp .9s .7s ease both" : "none", opacity: visible ? undefined : 0 }}>
          Become part of a{" "}
          <span className="fc-em-blue">limited-capacity ecosystem</span> designed for
          serious capital participation and structured corporate advancement.
        </p>

        {/* Seat scarcity indicator */}
        <div className="fc-seats"
          style={{ animation: visible ? "fcFadeUp .9s .85s ease both" : "none", opacity: visible ? undefined : 0 }}>
          <div className="fc-seats-head">
            <span className="fc-seats-label">Capital Member Seats</span>
            <span className="fc-seats-status">
              <span aria-hidden className="fc-seats-status-dot" />
              Active &middot; Limited
            </span>
          </div>
          <div className="fc-seats-bar">
            {seats.map((filled, i) => (
              <span
                key={i}
                className={`fc-seat ${filled ? "filled" : ""}`}
                style={{ transitionDelay: `${1 + i * 0.06}s` }}
              />
            ))}
          </div>
          <div className="fc-seats-foot">
            <span>Cohort 2025 &mdash; 2026</span>
            <span className="fc-seats-foot-r">Selected Applications</span>
          </div>
        </div>

        {/* CTAs */}
        <div className="fc-ctas"
          style={{ animation: visible ? "fcFadeUp 1s 1.1s ease both" : "none", opacity: visible ? undefined : 0 }}>
          {/* Primary */}
          <div className="fc-btn-wrap">
            <span aria-hidden className="fc-btn-ring fc-btn-ring-gold" />
            <span aria-hidden className="fc-btn-halo fc-btn-halo-gold" />
            <button
              className="fc-btn fc-btn-primary"
              onMouseMove={e => {
                const r = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - r.left) / r.width) * 100;
                const y = ((e.clientY - r.top) / r.height) * 100;
                e.currentTarget.style.setProperty("--fcbx", `${x}%`);
                e.currentTarget.style.setProperty("--fcby", `${y}%`);
              }}
            >
              <span aria-hidden className="fc-btn-spot" />
              <span className="fc-btn-label">Become a Capital Member</span>
              <span aria-hidden className="fc-btn-arrow">
                <svg width="22" height="10" viewBox="0 0 22 10" fill="none">
                  <path d="M1 5h19m-5-4l5 4-5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
          </div>

          {/* Secondary */}
          <div className="fc-btn-wrap fc-btn-wrap-secondary">
            <span aria-hidden className="fc-btn-ring fc-btn-ring-blue" />
            <button
              className="fc-btn fc-btn-secondary"
              onMouseMove={e => {
                const r = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - r.left) / r.width) * 100;
                const y = ((e.clientY - r.top) / r.height) * 100;
                e.currentTarget.style.setProperty("--fcbx", `${x}%`);
                e.currentTarget.style.setProperty("--fcby", `${y}%`);
              }}
            >
              <span aria-hidden className="fc-btn-spot fc-btn-spot-blue" />
              <span className="fc-btn-label">Connect With Our Team</span>
              <span aria-hidden className="fc-btn-arrow fc-btn-arrow-blue">
                <svg width="22" height="10" viewBox="0 0 22 10" fill="none">
                  <path d="M1 5h19m-5-4l5 4-5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
          </div>
        </div>

        {/* Footer trust line */}
        <div className="fc-trust"
          style={{ animation: visible ? "fcFadeUp 1s 1.3s ease both" : "none", opacity: visible ? undefined : 0 }}>
          <span className="fc-trust-dash" />
          <span className="fc-trust-text">PRIVATE REVIEW &middot; CONFIDENTIAL CORRESPONDENCE &middot; INDIA / DUBAI</span>
          <span className="fc-trust-dash" />
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&display=swap');
        @property --fc-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @property --fc-a2 { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

        @keyframes fcFadeUp { from { opacity:0; transform:translateY(28px) } to { opacity:1; transform:translateY(0) } }
        @keyframes fcPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.45;transform:scale(.85)} }
        @keyframes fcSpin { to { --fc-a: 360deg; } }
        @keyframes fcSpin2 { to { --fc-a2: -360deg; } }
        @keyframes fcRotate { to { transform: rotate(360deg); } }
        @keyframes fcRotateRev { to { transform: rotate(-360deg); } }
        @keyframes fcRing { 0%,100%{transform: translate(-50%,-50%) scale(1);opacity:.5} 50%{transform: translate(-50%,-50%) scale(1.12);opacity:.18} }
        @keyframes fcGridPan { 0%{background-position:0 0,0 0} 100%{background-position:80px 80px,80px 80px} }
        @keyframes fcStarTwinkle { 0%,100%{opacity:.6;transform:scale(1)} 50%{opacity:1;transform:scale(1.15)} }

        .fc-section {
          position:relative; width:100%; overflow:hidden;
          padding: clamp(3rem,6vw,5rem) clamp(1.25rem,5vw,4rem);
          background:
            radial-gradient(ellipse 60% 50% at 50% 0%, rgba(6,19,37,.85) 0%, transparent 60%),
            radial-gradient(ellipse 60% 50% at 50% 100%, rgba(0,191,255,.06) 0%, transparent 60%),
            linear-gradient(180deg, #020B1E 0%, #020B1E 45%, #020B1E 100%);
          font-family: 'Outfit', sans-serif;
        }

        /* Spotlights */
        .fc-bg-spot {
          position:absolute; pointer-events:none; z-index:0;
          width: 560px; height: 560px; border-radius: 50%; filter: blur(8px);
        }
        .fc-bg-spot-tl {
          top:-12%; left:-10%;
          background: radial-gradient(circle, rgba(244,197,66,.14) 0%, transparent 72%);
        }
        .fc-bg-spot-tr {
          top:-12%; right:-10%;
          background: radial-gradient(circle, rgba(0,191,255,.14) 0%, transparent 72%);
        }
        .fc-bg-spot-b {
          bottom:-20%; left:50%; transform: translateX(-50%);
          width: 800px; height: 600px;
          background: radial-gradient(ellipse, rgba(212,175,55,.1) 0%, transparent 70%);
        }

        /* Star field background */
        .fc-bg-stars {
          position:absolute; inset:0; pointer-events:none; z-index:0;
          background-image:
            radial-gradient(1.5px 1.5px at 12% 18%, rgba(244,197,66,.55) 50%, transparent 51%),
            radial-gradient(1.2px 1.2px at 38% 8%, rgba(240,234,216,.5) 50%, transparent 51%),
            radial-gradient(1.5px 1.5px at 75% 22%, rgba(0,191,255,.5) 50%, transparent 51%),
            radial-gradient(1px 1px at 88% 14%, rgba(244,197,66,.4) 50%, transparent 51%),
            radial-gradient(1.5px 1.5px at 25% 78%, rgba(240,234,216,.4) 50%, transparent 51%),
            radial-gradient(1.2px 1.2px at 62% 88%, rgba(244,197,66,.55) 50%, transparent 51%),
            radial-gradient(1px 1px at 10% 55%, rgba(0,191,255,.45) 50%, transparent 51%),
            radial-gradient(1.4px 1.4px at 90% 60%, rgba(244,197,66,.5) 50%, transparent 51%),
            radial-gradient(1px 1px at 50% 35%, rgba(240,234,216,.35) 50%, transparent 51%),
            radial-gradient(1.2px 1.2px at 80% 75%, rgba(0,191,255,.4) 50%, transparent 51%);
          background-size: 100% 100%;
          opacity: .8;
          animation: fcStarTwinkle 4s ease-in-out infinite;
        }
        .fc-grid {
          position:absolute; inset:0; pointer-events:none; z-index:0;
          background-image:
            linear-gradient(rgba(212,175,55,.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,191,255,.022) 1px, transparent 1px);
          background-size: 80px 80px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
          animation: fcGridPan 26s linear infinite;
        }

        /* Section corner ornaments */
        .fc-corner {
          position:absolute; width:36px; height:36px; z-index: 2;
          border-style:solid; border-width:0;
          border-color: rgba(212,175,55,.4);
          opacity: 0;
          animation: fcFadeUp 1.2s 1.4s ease both;
        }
        .fc-corner.tl { top: 28px; left: 28px; border-top-width:1px; border-left-width:1px; }
        .fc-corner.tr { top: 28px; right: 28px; border-top-width:1px; border-right-width:1px; }
        .fc-corner.bl { bottom: 28px; left: 28px; border-bottom-width:1px; border-left-width:1px; }
        .fc-corner.br { bottom: 28px; right: 28px; border-bottom-width:1px; border-right-width:1px; }

        .fc-inner { position:relative; z-index:2; max-width:920px; margin:0 auto;
          display:flex; flex-direction:column; align-items:center; text-align:center; }

        /* Eyebrow */
        .fc-eyebrow { display:flex; align-items:center; gap:12px; margin-bottom:2rem; }
        .fc-eb-line { display:block; width:48px; height:1px; background:linear-gradient(90deg,transparent,#b8962c); }
        .fc-eb-line-r { background:linear-gradient(90deg,#b8962c,transparent); }
        .fc-eb-text { font-family:'Cinzel',serif; font-size:.7rem; font-weight:600; letter-spacing:.34em; color:#c9a84c; }
        .fc-eb-dot { width:6px; height:6px; border-radius:50%; background:#F4C542;
          box-shadow:0 0 10px rgba(244,197,66,.7),0 0 20px rgba(0,191,255,.25); animation:fcPulse 2.4s ease-in-out infinite; }

        /* SEAL */
        .fc-seal {
          position:relative;
          width: 200px; height: 200px;
          margin-bottom: 2.5rem;
        }
        .fc-seal-aura {
          position:absolute; left:50%; top:50%;
          border-radius:50%;
          animation: fcRing 4s ease-in-out infinite;
        }
        .fc-seal-aura-1 {
          width: 240px; height: 240px;
          border: 1px dashed rgba(244,197,66,.25);
        }
        .fc-seal-aura-2 {
          width: 300px; height: 300px;
          border: 1px solid rgba(0,191,255,.15);
          animation-delay: 1.5s;
        }
        .fc-seal-text {
          position:absolute; inset:0;
          width: 100%; height: 100%;
          animation: fcRotate 22s linear infinite;
          filter: drop-shadow(0 0 6px rgba(244,197,66,.2));
        }
        .fc-seal-rot {
          position:absolute; inset:6px; border-radius:50%;
          mask: radial-gradient(circle, transparent 70%, black 72%);
          -webkit-mask: radial-gradient(circle, transparent 70%, black 72%);
        }
        .fc-seal-rot-1 {
          background: conic-gradient(from var(--fc-a),
            transparent 0deg, rgba(244,197,66,.85) 60deg, rgba(0,191,255,.6) 150deg, transparent 230deg);
          animation: fcSpin 5s linear infinite;
        }
        .fc-seal-rot-2 {
          inset: 24px;
          background: conic-gradient(from var(--fc-a2),
            transparent 0deg, rgba(212,175,55,.4) 100deg, rgba(0,191,255,.3) 200deg, transparent 290deg);
          mask: radial-gradient(circle, transparent 76%, black 78%);
          -webkit-mask: radial-gradient(circle, transparent 76%, black 78%);
          animation: fcSpin2 8s linear infinite;
          filter: blur(2px);
        }
        .fc-seal-core {
          position:absolute; left:50%; top:50%;
          width: 96px; height: 96px;
          margin-left:-48px; margin-top:-48px;
          border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          background:
            radial-gradient(circle at 35% 30%, rgba(244,197,66,.2), transparent 60%),
            linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98));
          border:1px solid rgba(244,197,66,.5);
          box-shadow:
            inset 0 0 22px rgba(244,197,66,.15),
            0 0 30px rgba(0,191,255,.2),
            0 0 50px rgba(244,197,66,.15);
        }
        .fc-seal-core-glow {
          position:absolute; inset:-3px; border-radius:50%;
          background: radial-gradient(circle, rgba(244,197,66,.25), transparent 70%);
          filter: blur(4px);
        }

        /* Heading */
        .fc-h2 {
          font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(2rem,4.6vw,3.8rem); color:#f0ead8;
          line-height: 1.15; letter-spacing:-.005em;
          margin-bottom: 1.75rem; max-width: 880px;
        }
        .fc-h2-gold { font-style:italic;
          background:linear-gradient(135deg,#D4AF37 0%,#F4C542 50%,#D4AF37 100%);
          -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:transparent; }
        .fc-h2-blue { font-style:italic;
          background:linear-gradient(135deg,#0090CC 0%,#00BFFF 50%,#0090CC 100%);
          -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:transparent; }
        .fc-rule { height:1px; margin:0 auto 2rem;
          background:linear-gradient(90deg,transparent,rgba(212,175,55,.75),rgba(0,191,255,.55),transparent);
          transition: width 1s ease .55s; }

        /* Body */
        .fc-body {
          font-family:'Cormorant Garamond',Georgia,serif;
          font-size: clamp(1.3rem, 1.6vw, 1.22rem);
          line-height: 1.8;
          max-width: 760px;
          margin: 0 auto 1.25rem;
        }
        .fc-body-1 { color: rgba(240,234,216,.7); font-weight: 400; }
        .fc-body-2 { color: rgba(240,234,216,.58); font-weight: 300; margin-bottom: 3rem; }
        .fc-em-gold { color:#F4C542; font-style:italic; }
        .fc-em-blue { color:#00BFFF; font-style:italic; }

        /* SEATS */
        .fc-seats {
          width: 100%; max-width: 520px;
          padding: 1.25rem 1.5rem;
          border-radius: 12px;
          background: linear-gradient(160deg, rgba(6,19,37,.6) 0%, rgba(2,11,30,.78) 100%);
          border: 1px solid rgba(212,175,55,.25);
          backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 18px 48px rgba(2,11,30,.55);
          margin-bottom: 2.5rem;
        }
        .fc-seats-head {
          display:flex; justify-content:space-between; align-items:center;
          margin-bottom: .9rem;
        }
        .fc-seats-label {
          font-family:'Cinzel',serif; font-size:.62rem; font-weight:600;
          letter-spacing:.32em; text-transform:uppercase; color: rgba(201,168,76,.85);
        }
        .fc-seats-status {
          display:inline-flex; align-items:center; gap: 6px;
          font-family:'DM Mono', monospace; font-size:.62rem; letter-spacing: .14em;
          color: rgba(244,197,66,.85);
        }
        .fc-seats-status-dot {
          width:6px; height:6px; border-radius:50%;
          background: #22c55e;
          box-shadow: 0 0 6px #22c55e, 0 0 12px rgba(34,197,94,.5);
          animation: fcPulse 1.8s ease-in-out infinite;
        }
        .fc-seats-bar {
          display:flex; gap: 6px;
          padding: .65rem 0;
        }
        .fc-seat {
          flex:1; height: 10px; border-radius: 2px;
          background: rgba(240,234,216,.06);
          border: 1px solid rgba(212,175,55,.18);
          transition: background .6s ease, border-color .6s ease, box-shadow .6s ease;
        }
        .fc-seat.filled {
          background: linear-gradient(180deg, #F4C542, #D4AF37);
          border-color: transparent;
          box-shadow: 0 0 8px rgba(244,197,66,.5), inset 0 1px 0 rgba(255,255,255,.2);
        }
        .fc-seats-foot {
          display:flex; justify-content:space-between; align-items:center;
          font-family:'DM Mono', monospace; font-size:.62rem; letter-spacing: .14em;
          color: rgba(240,234,216,.5);
          margin-top: .35rem;
        }
        .fc-seats-foot-r { color: rgba(0,191,255,.65); }

        /* CTAs */
        .fc-ctas {
          display:flex; flex-wrap: wrap; gap: 1.25rem;
          justify-content:center; margin-bottom: 2.5rem;
        }
        .fc-btn-wrap { position:relative; display:inline-block; border-radius: 5px; padding: 2px; }
        .fc-btn-ring-gold {
          position:absolute; inset:-1px; border-radius:5px;
          background: conic-gradient(from var(--fc-a),
            transparent 0deg, rgba(212,175,55,.95) 50deg, rgba(244,197,66,.9) 90deg,
            rgba(0,191,255,.55) 150deg, transparent 220deg);
          animation: fcSpin 2.8s linear infinite;
          pointer-events:none;
        }
        .fc-btn-ring-blue {
          position:absolute; inset:-1px; border-radius:5px;
          background: conic-gradient(from var(--fc-a2),
            transparent 0deg, rgba(0,191,255,.9) 50deg, rgba(120,220,255,.95) 90deg,
            rgba(244,197,66,.45) 160deg, transparent 230deg);
          animation: fcSpin2 3.2s linear infinite;
          pointer-events:none;
        }
        .fc-btn-halo-gold {
          position:absolute; inset:-8px; border-radius:8px;
          background: conic-gradient(from var(--fc-a),
            transparent 0deg, rgba(212,175,55,.35) 60deg,
            rgba(0,191,255,.22) 140deg, transparent 220deg);
          animation: fcSpin 2.8s linear infinite;
          filter: blur(14px); pointer-events:none;
        }
        .fc-btn {
          position:relative; z-index:1; overflow:hidden;
          display:inline-flex; align-items:center; gap:14px;
          padding: 17px 36px; border-radius: 4px;
          font-family:'Cinzel',serif; font-weight:600; font-size:.82rem;
          letter-spacing:.16em; text-transform:uppercase; cursor:pointer;
          transition: filter .25s ease, transform .25s ease, box-shadow .25s ease, color .3s ease, border-color .3s ease, background .3s ease;
          white-space: nowrap;
        }
        .fc-btn-primary {
          border:none;
          background: linear-gradient(135deg, #b78f1c 0%, #D4AF37 45%, #F4C542 100%);
          color:#020B1E;
          box-shadow: 0 6px 22px rgba(212,175,55,.3);
        }
        .fc-btn-primary:hover {
          filter: brightness(1.1);
          transform: translateY(-2px);
          box-shadow: 0 10px 32px rgba(244,197,66,.55), 0 0 26px rgba(0,191,255,.22);
        }
        .fc-btn-secondary {
          background: rgba(6,19,37,.45);
          backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(0,191,255,.45);
          color: #F0EAD8;
        }
        .fc-btn-secondary:hover {
          background: rgba(0,191,255,.1);
          border-color: rgba(0,191,255,.75);
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(0,191,255,.32);
        }
        .fc-btn-spot {
          position:absolute; inset:0; pointer-events:none; opacity:0;
          background: radial-gradient(160px circle at var(--fcbx,50%) var(--fcby,50%),
            rgba(240,234,216,.22), transparent 60%);
          transition: opacity .35s ease;
        }
        .fc-btn-spot-blue {
          background: radial-gradient(160px circle at var(--fcbx,50%) var(--fcby,50%),
            rgba(0,191,255,.22), transparent 60%);
        }
        .fc-btn:hover .fc-btn-spot { opacity:1; }
        .fc-btn-label { position:relative; z-index:1; }
        .fc-btn-arrow {
          display:inline-flex; color:#020B1E;
          transform: translateX(0); transition: transform .35s ease, color .3s ease;
        }
        .fc-btn-arrow-blue { color: #00BFFF; }
        .fc-btn:hover .fc-btn-arrow { transform: translateX(6px); }

        /* Trust line */
        .fc-trust {
          display:flex; align-items:center; gap: 14px; flex-wrap: wrap; justify-content:center;
        }
        .fc-trust-dash {
          display:inline-block; width: 40px; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(212,175,55,.4), transparent);
        }
        .fc-trust-text {
          font-family:'Cinzel',serif; font-size:.6rem; font-weight:600;
          letter-spacing: .4em; color: rgba(201,168,76,.6);
        }
      `}</style>
    </section>
  );
}
