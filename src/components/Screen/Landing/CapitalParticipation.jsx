import { useEffect, useRef, useState } from "react";

/* ── Animated icon: Foundation (Core) ── */
const IconFoundation = ({ on }) => (
  <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
    <defs>
      <linearGradient id="cp-grad-core" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F4C542" />
        <stop offset="100%" stopColor="#D4AF37" />
      </linearGradient>
    </defs>
    {/* base block */}
    <rect x="8" y="46" width="48" height="10" rx="1" stroke="url(#cp-grad-core)" strokeWidth="1.6"
      strokeDasharray="116" strokeDashoffset={on ? 0 : 116}
      style={{ transition: "stroke-dashoffset .9s ease .2s" }} />
    <line x1="20" y1="46" x2="20" y2="56" stroke="rgba(212,175,55,.4)" strokeWidth="1"
      strokeDasharray="10" strokeDashoffset={on ? 0 : 10} style={{ transition: "stroke-dashoffset .4s ease 1s" }} />
    <line x1="32" y1="46" x2="32" y2="56" stroke="rgba(212,175,55,.4)" strokeWidth="1"
      strokeDasharray="10" strokeDashoffset={on ? 0 : 10} style={{ transition: "stroke-dashoffset .4s ease 1.1s" }} />
    <line x1="44" y1="46" x2="44" y2="56" stroke="rgba(212,175,55,.4)" strokeWidth="1"
      strokeDasharray="10" strokeDashoffset={on ? 0 : 10} style={{ transition: "stroke-dashoffset .4s ease 1.2s" }} />

    {/* mid block */}
    <rect x="14" y="30" width="36" height="12" rx="1" stroke="url(#cp-grad-core)" strokeWidth="1.6"
      strokeDasharray="96" strokeDashoffset={on ? 0 : 96}
      style={{ transition: "stroke-dashoffset .9s ease .5s" }} />
    <line x1="24" y1="30" x2="24" y2="42" stroke="rgba(212,175,55,.4)" strokeWidth="1"
      strokeDasharray="12" strokeDashoffset={on ? 0 : 12} style={{ transition: "stroke-dashoffset .4s ease 1.3s" }} />
    <line x1="40" y1="30" x2="40" y2="42" stroke="rgba(212,175,55,.4)" strokeWidth="1"
      strokeDasharray="12" strokeDashoffset={on ? 0 : 12} style={{ transition: "stroke-dashoffset .4s ease 1.4s" }} />

    {/* top block */}
    <rect x="22" y="14" width="20" height="12" rx="1" stroke="url(#cp-grad-core)" strokeWidth="1.6"
      strokeDasharray="64" strokeDashoffset={on ? 0 : 64}
      style={{ transition: "stroke-dashoffset .8s ease .8s" }} />

    {/* crown sparkle */}
    <circle cx="32" cy="8" r="2" fill="#F4C542" opacity={on ? 1 : 0}
      style={{ transition: "opacity .4s ease 1.5s", filter: "drop-shadow(0 0 4px #F4C542)" }}>
      <animate attributeName="opacity" values="1;.4;1" dur="2s" repeatCount="indefinite" />
    </circle>
    <line x1="32" y1="14" x2="32" y2="10" stroke="rgba(244,197,66,.5)" strokeWidth="1"
      strokeDasharray="4" strokeDashoffset={on ? 0 : 4}
      style={{ transition: "stroke-dashoffset .4s ease 1.45s" }} />
  </svg>
);

/* ── Animated icon: Strategic (Growth) ── */
const IconStrategic = ({ on }) => (
  <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
    <defs>
      <linearGradient id="cp-grad-stra-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F4C542" />
        <stop offset="100%" stopColor="#D4AF37" />
      </linearGradient>
      <linearGradient id="cp-grad-stra-b" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#00BFFF" />
        <stop offset="100%" stopColor="#0090CC" />
      </linearGradient>
    </defs>
    {/* base axis */}
    <line x1="8" y1="54" x2="56" y2="54" stroke="rgba(212,175,55,.5)" strokeWidth="1.2"
      strokeDasharray="48" strokeDashoffset={on ? 0 : 48}
      style={{ transition: "stroke-dashoffset .7s ease .2s" }} />
    <line x1="8" y1="54" x2="8" y2="10" stroke="rgba(212,175,55,.5)" strokeWidth="1.2"
      strokeDasharray="44" strokeDashoffset={on ? 0 : 44}
      style={{ transition: "stroke-dashoffset .7s ease .35s" }} />

    {/* main growth line */}
    <path d="M10 46 L20 38 L26 42 L36 26 L44 30 L54 14"
      stroke="url(#cp-grad-stra-g)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"
      strokeDasharray="80" strokeDashoffset={on ? 0 : 80}
      style={{ transition: "stroke-dashoffset 1.2s ease .6s" }} />

    {/* branching strategic line */}
    <path d="M36 26 L40 18 L48 22 L52 16"
      stroke="url(#cp-grad-stra-b)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"
      strokeDasharray="40" strokeDashoffset={on ? 0 : 40}
      style={{ transition: "stroke-dashoffset .9s ease 1.4s", filter: "drop-shadow(0 0 3px rgba(0,191,255,.5))" }} />

    {/* data nodes */}
    <circle cx="20" cy="38" r="2" fill="#F4C542" opacity={on ? 1 : 0}
      style={{ transition: "opacity .3s ease 1.6s" }} />
    <circle cx="36" cy="26" r="2.5" fill="#F4C542" opacity={on ? 1 : 0}
      style={{ transition: "opacity .3s ease 1.75s", filter: "drop-shadow(0 0 4px #F4C542)" }}>
      <animate attributeName="opacity" values="1;.4;1" dur="2s" repeatCount="indefinite" />
    </circle>
    <circle cx="54" cy="14" r="3" fill="#00BFFF" opacity={on ? 1 : 0}
      style={{ transition: "opacity .3s ease 1.9s", filter: "drop-shadow(0 0 5px #00BFFF)" }}>
      <animate attributeName="opacity" values="1;.5;1" dur="1.8s" repeatCount="indefinite" />
    </circle>
    <circle cx="52" cy="16" r="1.5" fill="#00BFFF" opacity={on ? .7 : 0}
      style={{ transition: "opacity .3s ease 2s" }} />

    {/* arrow head */}
    <path d="M54 14 L48 16 M54 14 L52 20"
      stroke="url(#cp-grad-stra-g)" strokeWidth="1.5" strokeLinecap="round"
      strokeDasharray="14" strokeDashoffset={on ? 0 : 14}
      style={{ transition: "stroke-dashoffset .4s ease 2.05s" }} />
  </svg>
);

/* ── Plan card with 3D tilt, spotlight, tier bars ── */
function PlanCard({ idx, accent, scheme, name, body, tierLevels, icon: IconComp, visible, delay, badge }) {
  const ref = useRef(null);
  const [hover, setHover] = useState(false);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const rx = (0.5 - y) * 7;
    const ry = (x - 0.5) * 9;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    el.style.setProperty("--cpmx", `${x * 100}%`);
    el.style.setProperty("--cpmy", `${y * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
    setHover(false);
  };

  return (
    <div
      ref={ref}
      className={`cp-card cp-card-${scheme}`}
      onMouseEnter={() => setHover(true)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        animation: visible ? `cpFadeUp .9s ${delay}s ease both` : "none",
        opacity: visible ? undefined : 0,
        "--accent": accent,
      }}
    >
      <span aria-hidden className="cp-spot" />
      <span aria-hidden className="cp-corner tl" />
      <span aria-hidden className="cp-corner tr" />
      <span aria-hidden className="cp-corner bl" />
      <span aria-hidden className="cp-corner br" />

      {/* Plan ribbon */}
      <div className="cp-ribbon">
        <span className="cp-ribbon-no">{String(idx).padStart(2, "0")}</span>
        <span className="cp-ribbon-sep" />
        <span className="cp-ribbon-tag">{badge}</span>
      </div>

      {/* Watermark big number */}
      <span aria-hidden className="cp-watermark">{String(idx).padStart(2, "0")}</span>

      {/* Icon disc */}
      <div className="cp-icon-wrap">
        <span aria-hidden className={`cp-ring cp-ring-${scheme}`} />
        <span aria-hidden className="cp-ring-pulse" />
        <div className="cp-icon-disc">
          <IconComp on={visible} />
        </div>
      </div>

      <h3 className="cp-name">{name}</h3>
      <span aria-hidden className="cp-name-rule" />
      <p className="cp-body">{body}</p>

      {/* Tier indicator */}
      <div className="cp-tier">
        <span className="cp-tier-label">Engagement Tier</span>
        <div className="cp-tier-bars">
          {[0,1,2,3,4].map(i => (
            <span
              key={i}
              className={`cp-tier-bar ${i < tierLevels ? "filled" : ""}`}
              style={{ transitionDelay: `${delay + 0.6 + i * 0.08}s` }}
            />
          ))}
        </div>
      </div>

      <span aria-hidden className={`cp-sweep ${hover ? "on" : ""}`} />
    </div>
  );
}

export default function CapitalParticipation() {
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
    <section ref={rootRef} className="cp-section">
      <div aria-hidden className="cp-orb cp-orb-l" />
      <div aria-hidden className="cp-orb cp-orb-r" />
      <div aria-hidden className="cp-grid" />

      <div className="cp-inner">
        <div className="cp-eyebrow"
          style={{ animation: visible ? "cpFadeUp .8s ease both" : "none", opacity: visible ? 1 : 0 }}>
          <span className="cp-eb-line" />
          <span className="cp-eb-text">CAPITAL PARTICIPATION</span>
          <span className="cp-eb-dot" />
          <span className="cp-eb-line cp-eb-line-r" />
        </div>

        <h2 className="cp-h2"
          style={{ animation: visible ? "cpFadeUp .9s .15s ease both" : "none", opacity: visible ? undefined : 0 }}>
          Structured{" "}
          <em className="cp-h2-grad">Capital Participation</em> Models
        </h2>

        <div className="cp-rule" style={{ width: visible ? 140 : 0 }} />

        <p className="cp-lead"
          style={{ animation: visible ? "cpFadeUp .8s .35s ease both" : "none", opacity: visible ? undefined : 0 }}>
          MetaSynexa Capital offers structured capital participation frameworks designed
          for different levels of <span className="cp-em-gold">financial engagement</span>.
        </p>

        {/* Cards */}
        <div className="cp-cards">
          <PlanCard
            idx={1}
            scheme="gold"
            accent="#F4C542"
            name="Core Wealth Plan"
            body="Designed for entry-level capital participants seeking structured market participation under disciplined portfolio frameworks."
            tierLevels={3}
            badge="Foundation Tier"
            icon={IconFoundation}
            visible={visible}
            delay={0.5}
          />
          <PlanCard
            idx={2}
            scheme="dual"
            accent="#00BFFF"
            name="Strategic Wealth Plan"
            body="Designed for growth-oriented capital participants seeking broader market participation through advanced strategic portfolio structures."
            tierLevels={5}
            badge="Advanced Tier"
            icon={IconStrategic}
            visible={visible}
            delay={0.66}
          />
        </div>

        {/* Disclaimer */}
        <p className="cp-disclaimer"
          style={{ animation: visible ? "cpFadeUp .8s 1s ease both" : "none", opacity: visible ? undefined : 0 }}>
          <span aria-hidden className="cp-disclaimer-dot" />
          All performance structures operate under{" "}
          <span className="cp-em-disclaimer">market-linked</span> and{" "}
          <span className="cp-em-disclaimer">non-guaranteed</span> principles.
        </p>

        {/* CTA */}
        <div className="cp-cta-wrap"
          style={{ animation: visible ? "cpFadeUp .9s 1.15s ease both" : "none", opacity: visible ? undefined : 0 }}>
          <div className="cp-btn-wrap">
            <span aria-hidden className="cp-btn-ring" />
            <span aria-hidden className="cp-btn-halo" />
            <button
              className="cp-btn"
              onMouseMove={e => {
                const r = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - r.left) / r.width) * 100;
                const y = ((e.clientY - r.top) / r.height) * 100;
                e.currentTarget.style.setProperty("--cpbx", `${x}%`);
                e.currentTarget.style.setProperty("--cpby", `${y}%`);
              }}
            >
              <span aria-hidden className="cp-btn-spot" />
              <span className="cp-btn-label">View Capital Plans</span>
              <span aria-hidden className="cp-btn-arrow">
                <svg width="22" height="10" viewBox="0 0 22 10" fill="none">
                  <path d="M1 5h19m-5-4l5 4-5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&display=swap');
        @property --cp-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @property --cp-a2 { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

        @keyframes cpFadeUp { from { opacity:0; transform:translateY(28px) } to { opacity:1; transform:translateY(0) } }
        @keyframes cpPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.45;transform:scale(.85)} }
        @keyframes cpSpin { to { --cp-a: 360deg; } }
        @keyframes cpSpin2 { to { --cp-a2: -360deg; } }
        @keyframes cpRing { 0%,100%{transform:scale(1);opacity:.55} 50%{transform:scale(1.15);opacity:.2} }
        @keyframes cpGridPan { 0%{background-position:0 0,0 0} 100%{background-position:80px 80px,80px 80px} }

        .cp-section {
          position:relative; width:100%; overflow:hidden;
          padding: clamp(2.5rem,5vw,4rem) clamp(1.25rem,5vw,4rem);
          background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%);
          font-family: 'Outfit', sans-serif;
        }
        .cp-orb { position:absolute; border-radius:50%; pointer-events:none; z-index:0; filter:blur(8px); }
        .cp-orb-l { top:-8%; left:-10%; width:600px; height:600px;
          background:radial-gradient(circle, rgba(212,175,55,.12) 0%, transparent 72%); }
        .cp-orb-r { bottom:-8%; right:-10%; width:640px; height:640px;
          background:radial-gradient(circle, rgba(0,191,255,.13) 0%, transparent 70%); }
        .cp-grid {
          position:absolute; inset:0; pointer-events:none; z-index:0;
          background-image:
            linear-gradient(rgba(212,175,55,.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,191,255,.025) 1px, transparent 1px);
          background-size: 80px 80px;
          mask-image: radial-gradient(ellipse at center, black 35%, transparent 88%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 35%, transparent 88%);
          animation: cpGridPan 26s linear infinite;
        }

        .cp-inner { position:relative; z-index:2; max-width:1180px; margin:0 auto; }

        .cp-eyebrow { display:flex; align-items:center; justify-content:center; gap:12px; margin-bottom:1.75rem; }
        .cp-eb-line { display:block; width:48px; height:1px; background:linear-gradient(90deg,transparent,#b8962c); }
        .cp-eb-line-r { background:linear-gradient(90deg,#b8962c,transparent); }
        .cp-eb-text { font-family:'Cinzel',serif; font-size:.7rem; font-weight:600; letter-spacing:.34em; color:#c9a84c; }
        .cp-eb-dot { width:6px; height:6px; border-radius:50%; background:#F4C542;
          box-shadow:0 0 10px rgba(244,197,66,.7),0 0 20px rgba(0,191,255,.25); animation:cpPulse 2.4s ease-in-out infinite; }

        .cp-h2 { text-align:center; font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(2rem,4.4vw,3.4rem); color:#f0ead8; line-height:1.15;
          letter-spacing:-.005em; margin-bottom:1.5rem; }
        .cp-h2-grad { font-style:italic;
          background:linear-gradient(135deg,#D4AF37 0%,#F4C542 50%,#D4AF37 100%);
          -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:transparent; }
        .cp-rule { height:1px; margin:0 auto 1.75rem;
          background:linear-gradient(90deg,transparent,rgba(212,175,55,.7),rgba(0,191,255,.5),transparent);
          transition: width 1s ease .35s; }
        .cp-lead { text-align:center; font-family:'Cormorant Garamond',Georgia,serif;
          font-size:clamp(1.3rem,1.55vw,1.2rem); line-height:1.75; font-weight:300;
          color:rgba(240,234,216,.65); max-width:780px; margin:0 auto 4rem; }
        .cp-em-gold { color:#F4C542; font-style:italic; }

        /* CARDS */
        .cp-cards {
          display:grid; gap:1.75rem;
          grid-template-columns: 1fr;
        }
        @media (min-width: 900px) {
          .cp-cards { grid-template-columns: 1fr 1fr; gap: 2rem; align-items: stretch; }
        }

        .cp-card {
          position:relative; padding: 2.5rem 2rem 2rem; border-radius: 14px;
          background: linear-gradient(160deg, rgba(6,19,37,.62) 0%, rgba(2,11,30,.82) 100%);
          border:1px solid rgba(212,175,55,.26);
          backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px);
          box-shadow: 0 22px 56px rgba(2,11,30,.6), inset 0 1px 0 rgba(240,234,216,.05);
          transform: perspective(900px) rotateX(0) rotateY(0);
          transition: transform .25s ease, border-color .35s ease, box-shadow .35s ease;
          will-change: transform; overflow: hidden;
          display: flex; flex-direction: column;
        }
        .cp-card-dual { border-color: rgba(0,191,255,.32);
          box-shadow: 0 26px 64px rgba(2,11,30,.65), 0 0 26px rgba(0,191,255,.1), inset 0 1px 0 rgba(240,234,216,.05); }
        .cp-card:hover { box-shadow: 0 32px 78px rgba(2,11,30,.74), 0 0 36px rgba(0,191,255,.25), 0 0 24px rgba(212,175,55,.18), inset 0 1px 0 rgba(240,234,216,.06); }
        .cp-card-gold:hover { border-color: rgba(244,197,66,.65); }
        .cp-card-dual:hover { border-color: rgba(0,191,255,.7); }

        .cp-spot { position:absolute; inset:0; pointer-events:none; opacity:0;
          background: radial-gradient(360px circle at var(--cpmx,50%) var(--cpmy,50%),
            color-mix(in srgb, var(--accent) 16%, transparent), transparent 60%);
          transition: opacity .35s ease;
        }
        .cp-card:hover .cp-spot { opacity:1; }

        .cp-corner { position:absolute; width:20px; height:20px; border-style:solid; border-width:0;
          border-color: rgba(212,175,55,.55); transition: border-color .35s ease; }
        .cp-card-dual .cp-corner { border-color: rgba(0,191,255,.55); }
        .cp-corner.tl { top:12px; left:12px; border-top-width:1px; border-left-width:1px; }
        .cp-corner.tr { top:12px; right:12px; border-top-width:1px; border-right-width:1px; }
        .cp-corner.bl { bottom:12px; left:12px; border-bottom-width:1px; border-left-width:1px; }
        .cp-corner.br { bottom:12px; right:12px; border-bottom-width:1px; border-right-width:1px; }
        .cp-card-gold:hover .cp-corner { border-color: rgba(244,197,66,.8); }
        .cp-card-dual:hover .cp-corner { border-color: rgba(0,191,255,.85); }

        /* Ribbon */
        .cp-ribbon {
          display:inline-flex; align-items:center; gap:10px;
          padding: .5rem .85rem; border-radius: 999px;
          background: linear-gradient(90deg, rgba(244,197,66,.12), rgba(6,19,37,.6));
          border: 1px solid rgba(212,175,55,.35);
          margin-bottom: 1.75rem;
          align-self: flex-start;
          backdrop-filter: blur(6px);
        }
        .cp-card-dual .cp-ribbon {
          background: linear-gradient(90deg, rgba(0,191,255,.12), rgba(244,197,66,.08), rgba(6,19,37,.6));
          border-color: rgba(0,191,255,.4);
        }
        .cp-ribbon-no {
          font-family:'Playfair Display',serif; font-style:italic;
          font-size:1rem; color: var(--accent);
          line-height:1;
        }
        .cp-ribbon-sep { width:1px; height:12px; background: rgba(212,175,55,.4); display:inline-block; }
        .cp-ribbon-tag {
          font-family:'Cinzel',serif; font-size:.62rem; font-weight:600;
          letter-spacing:.3em; text-transform: uppercase; color: rgba(240,234,216,.85);
        }

        /* Watermark big number */
        .cp-watermark {
          position:absolute; top:-12px; right:-6px;
          font-family:'Playfair Display',serif; font-style:italic;
          font-size: 13rem; line-height: 1; font-weight: 700;
          color: transparent; -webkit-text-stroke: 1px rgba(212,175,55,.07);
          letter-spacing:-.04em; user-select:none; pointer-events:none;
          transition: -webkit-text-stroke-color .4s ease;
        }
        .cp-card-dual .cp-watermark { -webkit-text-stroke-color: rgba(0,191,255,.08); }
        .cp-card:hover .cp-watermark { -webkit-text-stroke-color: rgba(244,197,66,.15); }
        .cp-card-dual:hover .cp-watermark { -webkit-text-stroke-color: rgba(0,191,255,.18); }

        /* Icon */
        .cp-icon-wrap { position:relative; width:96px; height:96px; margin-bottom:1.5rem; }
        .cp-ring {
          position:absolute; inset:-4px; border-radius:50%;
          mask: radial-gradient(circle, transparent 60%, black 62%);
          -webkit-mask: radial-gradient(circle, transparent 60%, black 62%);
        }
        .cp-ring-gold {
          background: conic-gradient(from var(--cp-a),
            transparent 0deg, rgba(212,175,55,.85) 60deg, rgba(244,197,66,.95) 90deg,
            rgba(0,191,255,.35) 150deg, transparent 220deg);
          animation: cpSpin 4.5s linear infinite;
        }
        .cp-ring-dual {
          background: conic-gradient(from var(--cp-a2),
            transparent 0deg, rgba(0,191,255,.95) 50deg, rgba(120,220,255,.95) 90deg,
            rgba(244,197,66,.6) 160deg, transparent 230deg);
          animation: cpSpin2 4.5s linear infinite;
        }
        .cp-ring-pulse {
          position:absolute; inset:0; border-radius:50%;
          border:1px solid color-mix(in srgb, var(--accent) 35%, transparent);
          animation: cpRing 2.6s ease-in-out infinite;
        }
        .cp-icon-disc {
          position:relative; width:96px; height:96px; border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          background:
            radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 60%),
            linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98));
          border:1px solid color-mix(in srgb, var(--accent) 45%, rgba(212,175,55,.3));
          box-shadow:
            inset 0 0 22px color-mix(in srgb, var(--accent) 14%, transparent),
            0 0 30px color-mix(in srgb, var(--accent) 18%, transparent);
        }

        .cp-name { font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(1.5rem,2.4vw,2rem); font-weight:600; color:#f0ead8;
          line-height:1.2; margin-bottom:.85rem; }
        .cp-name-rule { display:block; width:50px; height:1px; margin-bottom:1.1rem;
          background:linear-gradient(90deg, var(--accent), transparent);
          transition: width .35s ease; }
        .cp-card:hover .cp-name-rule { width:100px; }
        .cp-body { font-family:'Cormorant Garamond',Georgia,serif;
          font-size:1.3rem; line-height:1.8; font-weight:400;
          color: rgba(240,234,216,.65);
          margin-bottom: 2rem;
          flex: 1;
        }

        /* Tier */
        .cp-tier {
          padding-top: 1.25rem;
          border-top: 1px dashed rgba(212,175,55,.18);
        }
        .cp-card-dual .cp-tier { border-top-color: rgba(0,191,255,.22); }
        .cp-tier-label {
          display:block;
          font-family:'Cinzel',serif; font-size:.62rem; font-weight:600;
          letter-spacing:.34em; text-transform:uppercase;
          color: rgba(201,168,76,.75);
          margin-bottom: .9rem;
        }
        .cp-tier-bars { display:flex; align-items:flex-end; gap:6px; height: 26px; }
        .cp-tier-bar {
          flex:1; height:8px; border-radius: 2px;
          background: rgba(240,234,216,.06);
          border: 1px solid rgba(212,175,55,.15);
          transition: height .6s ease, background .6s ease, border-color .6s ease, box-shadow .6s ease;
        }
        .cp-tier-bar.filled {
          background: var(--accent);
          border-color: transparent;
          box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 60%, transparent);
        }
        .cp-tier-bar:nth-child(1).filled { height: 8px; }
        .cp-tier-bar:nth-child(2).filled { height: 12px; }
        .cp-tier-bar:nth-child(3).filled { height: 16px; }
        .cp-tier-bar:nth-child(4).filled { height: 20px; }
        .cp-tier-bar:nth-child(5).filled { height: 24px; }

        .cp-sweep { position:absolute; left:0; bottom:0; height:2px; width:0;
          background:linear-gradient(90deg, transparent, var(--accent), transparent);
          box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 50%, transparent);
          transition: width .55s ease; }
        .cp-sweep.on { width:100%; }

        /* Disclaimer */
        .cp-disclaimer {
          display:flex; align-items:center; gap:10px; justify-content:center;
          margin: 2.5rem auto 0;
          font-family:'DM Mono', monospace; font-size:.74rem;
          letter-spacing: .04em; color: rgba(240,234,216,.45);
          text-align:center; max-width: 720px; flex-wrap: wrap;
        }
        .cp-disclaimer-dot { width:5px; height:5px; border-radius:50%;
          background: rgba(244,197,66,.6); box-shadow: 0 0 6px rgba(244,197,66,.5);
          flex-shrink: 0; }
        .cp-em-disclaimer { color: rgba(244,197,66,.85); font-style: italic; }

        /* CTA */
        .cp-cta-wrap { display:flex; justify-content:center; margin-top: 2.5rem; }
        .cp-btn-wrap { position:relative; display:inline-block; border-radius:6px; padding:2px; }
        .cp-btn-ring {
          position:absolute; inset:-1px; border-radius:6px;
          background: conic-gradient(from var(--cp-a),
            transparent 0deg, rgba(212,175,55,.95) 50deg, rgba(244,197,66,.9) 90deg,
            rgba(0,191,255,.55) 150deg, transparent 220deg);
          animation: cpSpin 2.8s linear infinite;
          pointer-events:none;
        }
        .cp-btn-halo {
          position:absolute; inset:-8px; border-radius:8px;
          background: conic-gradient(from var(--cp-a),
            transparent 0deg, rgba(212,175,55,.35) 60deg,
            rgba(0,191,255,.22) 140deg, transparent 220deg);
          animation: cpSpin 2.8s linear infinite;
          filter: blur(14px); pointer-events:none;
        }
        .cp-btn {
          position:relative; z-index:1; overflow:hidden;
          display:inline-flex; align-items:center; gap:14px;
          padding: 18px 38px; border:none; border-radius: 5px;
          background: linear-gradient(135deg, #b78f1c 0%, #D4AF37 45%, #F4C542 100%);
          color:#020B1E; font-family:'Cinzel',serif; font-weight:600; font-size:.85rem;
          letter-spacing:.18em; text-transform:uppercase; cursor:pointer;
          transition: filter .25s ease, transform .25s ease, box-shadow .25s ease;
          white-space: nowrap;
          box-shadow: 0 6px 22px rgba(212,175,55,.28);
        }
        .cp-btn:hover {
          filter: brightness(1.1);
          transform: translateY(-2px);
          box-shadow: 0 10px 32px rgba(244,197,66,.5), 0 0 26px rgba(0,191,255,.22);
        }
        .cp-btn-spot {
          position:absolute; inset:0; pointer-events:none; opacity:0;
          background: radial-gradient(160px circle at var(--cpbx,50%) var(--cpby,50%),
            rgba(240,234,216,.22), transparent 60%);
          transition: opacity .35s ease;
        }
        .cp-btn:hover .cp-btn-spot { opacity:1; }
        .cp-btn-label { position:relative; z-index:1; }
        .cp-btn-arrow { display:inline-flex; color:#020B1E;
          transform: translateX(0); transition: transform .35s ease; }
        .cp-btn:hover .cp-btn-arrow { transform: translateX(6px); }
      `}</style>
    </section>
  );
}
