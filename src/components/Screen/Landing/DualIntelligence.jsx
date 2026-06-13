import { useEffect, useRef, useState } from "react";

/* ── Human trader icon (draws on mount) ── */
const IconHuman = ({ on }) => (
  <svg width="48" height="48" viewBox="0 0 64 64" fill="none">
    <defs>
      <linearGradient id="di-grad-h" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F4C542" />
        <stop offset="100%" stopColor="#D4AF37" />
      </linearGradient>
    </defs>
    {/* head */}
    <circle cx="32" cy="22" r="10" stroke="url(#di-grad-h)" strokeWidth="1.6"
      strokeDasharray="64" strokeDashoffset={on ? 0 : 64}
      style={{ transition: "stroke-dashoffset 1s ease .2s" }} />
    {/* shoulders */}
    <path d="M14 54 C14 42 22 36 32 36 C42 36 50 42 50 54"
      stroke="url(#di-grad-h)" strokeWidth="1.6" strokeLinecap="round"
      strokeDasharray="60" strokeDashoffset={on ? 0 : 60}
      style={{ transition: "stroke-dashoffset 1.1s ease .55s" }} />
    {/* thought node */}
    <circle cx="46" cy="14" r="2.5" fill="#F4C542" opacity={on ? 1 : 0}
      style={{ transition: "opacity .5s ease 1.2s", filter: "drop-shadow(0 0 4px #F4C542)" }}>
      <animate attributeName="opacity" values="1;.35;1" dur="2s" repeatCount="indefinite" />
    </circle>
    <circle cx="50" cy="10" r="1.5" fill="#F4C542" opacity={on ? .8 : 0}
      style={{ transition: "opacity .5s ease 1.4s" }} />
    <circle cx="53" cy="7" r="1" fill="#F4C542" opacity={on ? .6 : 0}
      style={{ transition: "opacity .5s ease 1.55s" }} />
    {/* heart/brain pulse line */}
    <path d="M22 22 L26 22 L28 18 L30 26 L32 22 L42 22"
      stroke="#F4C542" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none"
      strokeDasharray="36" strokeDashoffset={on ? 0 : 36}
      style={{ transition: "stroke-dashoffset .8s ease 1.5s", opacity: on ? .85 : 0 }} />
  </svg>
);

/* ── AI/Robot icon (draws on mount with glowing eyes) ── */
const IconAI = ({ on }) => (
  <svg width="48" height="48" viewBox="0 0 64 64" fill="none">
    <defs>
      <linearGradient id="di-grad-a" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#00BFFF" />
        <stop offset="100%" stopColor="#0090CC" />
      </linearGradient>
    </defs>
    {/* antenna */}
    <line x1="32" y1="4" x2="32" y2="12" stroke="url(#di-grad-a)" strokeWidth="1.6" strokeLinecap="round"
      strokeDasharray="10" strokeDashoffset={on ? 0 : 10}
      style={{ transition: "stroke-dashoffset .5s ease .2s" }} />
    <circle cx="32" cy="4" r="2" fill="#00BFFF" opacity={on ? 1 : 0}
      style={{ transition: "opacity .5s ease .6s", filter: "drop-shadow(0 0 4px #00BFFF)" }}>
      <animate attributeName="opacity" values="1;.4;1" dur="1.4s" repeatCount="indefinite" />
    </circle>
    {/* head */}
    <rect x="12" y="14" width="40" height="34" rx="7" stroke="url(#di-grad-a)" strokeWidth="1.6"
      strokeDasharray="180" strokeDashoffset={on ? 0 : 180}
      style={{ transition: "stroke-dashoffset 1.2s ease .35s" }} />
    {/* eyes */}
    <circle cx="23" cy="29" r="3.5" fill="#00BFFF" opacity={on ? 1 : 0}
      style={{ transition: "opacity .5s ease 1s", filter: "drop-shadow(0 0 5px #00BFFF)" }}>
      <animate attributeName="opacity" values="1;.5;1" dur="2.2s" repeatCount="indefinite" />
    </circle>
    <circle cx="41" cy="29" r="3.5" fill="#00BFFF" opacity={on ? 1 : 0}
      style={{ transition: "opacity .5s ease 1.15s", filter: "drop-shadow(0 0 5px #00BFFF)" }}>
      <animate attributeName="opacity" values="1;.5;1" dur="2.2s" begin=".4s" repeatCount="indefinite" />
    </circle>
    {/* mouth grid */}
    <line x1="20" y1="40" x2="44" y2="40" stroke="rgba(244,197,66,.85)" strokeWidth="1.2" strokeLinecap="round"
      strokeDasharray="26" strokeDashoffset={on ? 0 : 26}
      style={{ transition: "stroke-dashoffset .6s ease 1.3s" }} />
    <line x1="26" y1="42" x2="26" y2="44" stroke="rgba(244,197,66,.7)" strokeWidth="1"
      strokeDasharray="3" strokeDashoffset={on ? 0 : 3}
      style={{ transition: "stroke-dashoffset .3s ease 1.55s" }} />
    <line x1="32" y1="42" x2="32" y2="45" stroke="rgba(244,197,66,.85)" strokeWidth="1"
      strokeDasharray="4" strokeDashoffset={on ? 0 : 4}
      style={{ transition: "stroke-dashoffset .3s ease 1.65s" }} />
    <line x1="38" y1="42" x2="38" y2="44" stroke="rgba(244,197,66,.7)" strokeWidth="1"
      strokeDasharray="3" strokeDashoffset={on ? 0 : 3}
      style={{ transition: "stroke-dashoffset .3s ease 1.75s" }} />
    {/* ears/sensors */}
    <line x1="8" y1="26" x2="12" y2="26" stroke="url(#di-grad-a)" strokeWidth="1.6" strokeLinecap="round"
      strokeDasharray="4" strokeDashoffset={on ? 0 : 4}
      style={{ transition: "stroke-dashoffset .4s ease 1.8s" }} />
    <line x1="8" y1="34" x2="12" y2="34" stroke="url(#di-grad-a)" strokeWidth="1.6" strokeLinecap="round"
      strokeDasharray="4" strokeDashoffset={on ? 0 : 4}
      style={{ transition: "stroke-dashoffset .4s ease 1.88s" }} />
    <line x1="52" y1="26" x2="56" y2="26" stroke="url(#di-grad-a)" strokeWidth="1.6" strokeLinecap="round"
      strokeDasharray="4" strokeDashoffset={on ? 0 : 4}
      style={{ transition: "stroke-dashoffset .4s ease 1.96s" }} />
    <line x1="52" y1="34" x2="56" y2="34" stroke="url(#di-grad-a)" strokeWidth="1.6" strokeLinecap="round"
      strokeDasharray="4" strokeDashoffset={on ? 0 : 4}
      style={{ transition: "stroke-dashoffset .4s ease 2.04s" }} />
    {/* base */}
    <rect x="22" y="52" width="20" height="6" rx="1.5" stroke="url(#di-grad-a)" strokeWidth="1.4"
      strokeDasharray="52" strokeDashoffset={on ? 0 : 52}
      style={{ transition: "stroke-dashoffset .7s ease 2.05s" }} />
  </svg>
);

/* ── Card with 3D tilt + spotlight ── */
function SideCard({ side, title, body, icon: IconComp, visible, delay, accent }) {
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
    el.style.setProperty("--dimx", `${x * 100}%`);
    el.style.setProperty("--dimy", `${y * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
    setHover(false);
  };

  return (
    <div
      ref={ref}
      className={`di-card di-card-${side}`}
      onMouseEnter={() => setHover(true)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        animation: visible ? `diFadeUp .9s ${delay}s ease both` : "none",
        opacity: visible ? undefined : 0,
      }}
    >
      <span aria-hidden className="di-spot" style={{ "--accent": accent }} />
      <span aria-hidden className="di-corner tl" />
      <span aria-hidden className="di-corner tr" />
      <span aria-hidden className="di-corner bl" />
      <span aria-hidden className="di-corner br" />

      <span aria-hidden className="di-side-tag">
        {side === "left" ? "PRIMARY · HUMAN" : "SECONDARY · MACHINE"}
      </span>

      <div className="di-icon-wrap">
        <span aria-hidden className={`di-ring di-ring-${side}`} />
        <span aria-hidden className="di-ring-pulse" style={{ "--accent": accent }} />
        <div className="di-icon-disc" style={{ "--accent": accent }}>
          <IconComp on={visible} />
        </div>
      </div>

      <h3 className="di-card-title">{title}</h3>
      <span aria-hidden className="di-card-rule" style={{ "--accent": accent }} />
      <p className="di-card-body">{body}</p>

      {/* signal bars (status row) */}
      <div className="di-signals">
        {[0, 1, 2, 3, 4].map(i => (
          <span key={i} className="di-sig" style={{
            background: accent,
            opacity: visible ? .85 : 0,
            transitionDelay: `${delay + 0.6 + i * 0.08}s`,
            height: `${6 + i * 3}px`,
            boxShadow: `0 0 6px ${accent}`,
          }} />
        ))}
        <span className="di-sig-label" style={{ color: accent }}>
          {side === "left" ? "JUDGMENT" : "INFERENCE"}
        </span>
      </div>

      <span aria-hidden className={`di-sweep ${hover ? "on" : ""}`} style={{ "--accent": accent }} />
    </div>
  );
}

/* ── Central connector with flowing dots ── */
function CenterBridge({ visible }) {
  return (
    <div className="di-bridge" aria-hidden style={{ opacity: visible ? 1 : 0 }}>
      <div className="di-bridge-core">
        <span className="di-bridge-rot" />
        <span className="di-bridge-rot di-bridge-rot-2" />
        <span className="di-bridge-inner">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M8 12h8M12 8v8" stroke="#F4C542" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
      </div>
      {/* flowing dots */}
      <span className="di-flow di-flow-l1" />
      <span className="di-flow di-flow-l2" />
      <span className="di-flow di-flow-r1" />
      <span className="di-flow di-flow-r2" />
      <span className="di-bridge-label di-bridge-label-l">HUMAN</span>
      <span className="di-bridge-label di-bridge-label-r">MACHINE</span>
    </div>
  );
}

export default function DualIntelligence() {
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
    <section ref={rootRef} className="di-section">
      <div aria-hidden className="di-orb di-orb-l" />
      <div aria-hidden className="di-orb di-orb-r" />
      <div aria-hidden className="di-grid" />

      <div className="di-inner">
        {/* Eyebrow */}
        <div className="di-eyebrow"
          style={{ animation: visible ? "diFadeUp .8s ease both" : "none", opacity: visible ? 1 : 0 }}>
          <span className="di-eb-line" />
          <span className="di-eb-text">DUAL INTELLIGENCE</span>
          <span className="di-eb-dot" />
          <span className="di-eb-line di-eb-line-r" />
        </div>

        {/* Heading */}
        <h2 className="di-h2"
          style={{ animation: visible ? "diFadeUp .9s .15s ease both" : "none", opacity: visible ? undefined : 0 }}>
          <em className="di-h2-gold">Human Judgment.</em>{" "}
          <em className="di-h2-blue">Machine Intelligence.</em>
          <br />
          <span className="di-h2-white">Strategic Execution.</span>
        </h2>

        <div className="di-rule" style={{ width: visible ? 140 : 0 }} />

        <p className="di-lead"
          style={{ animation: visible ? "diFadeUp .8s .35s ease both" : "none", opacity: visible ? undefined : 0 }}>
          MetaSynexa Capital operates through an integrated market intelligence framework
          combining <span className="di-em-gold">human expertise</span> and{" "}
          <span className="di-em-blue">AI-supported analytical systems</span>.
        </p>

        {/* Dual cards with center bridge */}
        <div className="di-dual">
          <SideCard
            side="left"
            title="Human Trading Desk"
            body="Our professional market teams evaluate economic movements, market sentiment, and strategic trade opportunities with disciplined decision-making frameworks."
            icon={IconHuman}
            visible={visible}
            delay={0.5}
            accent="#F4C542"
          />
          <CenterBridge visible={visible} />
          <SideCard
            side="right"
            title="AI Intelligence Systems"
            body="Our AI infrastructure continuously analyzes market behavior, identifies patterns, evaluates probabilities, and strengthens market intelligence capabilities."
            icon={IconAI}
            visible={visible}
            delay={0.66}
            accent="#00BFFF"
          />
        </div>

        {/* Hybrid summary strip */}
        <div className="di-hybrid"
          style={{ animation: visible ? "diFadeUp 1s 1s ease both" : "none", opacity: visible ? undefined : 0 }}>
          <span aria-hidden className="di-hybrid-glow" />
          <span aria-hidden className="di-hybrid-line di-hybrid-line-l" />
          <div className="di-hybrid-icon">
            <span aria-hidden className="di-hybrid-ring" />
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M6 12a6 6 0 0 1 12 0M6 12a6 6 0 0 0 12 0" stroke="#F4C542" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="12" cy="12" r="2" fill="#00BFFF" />
            </svg>
          </div>
          <p className="di-hybrid-text">
            This <span className="di-em-gold">hybrid model</span> supports stronger execution
            discipline and improved <span className="di-em-blue">market adaptability</span>.
          </p>
          <span aria-hidden className="di-hybrid-line di-hybrid-line-r" />
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&display=swap');
        @property --di-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @property --di-a2 { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

        @keyframes diFadeUp { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
        @keyframes diPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.45;transform:scale(.85)} }
        @keyframes diSpin { to { --di-a: 360deg; } }
        @keyframes diSpin2 { to { --di-a2: -360deg; } }
        @keyframes diRing { 0%,100%{transform:scale(1);opacity:.55} 50%{transform:scale(1.15);opacity:.2} }
        @keyframes diGridPan { 0%{background-position:0 0,0 0} 100%{background-position:80px 80px,80px 80px} }
        @keyframes diFlowR { 0%{left:0; opacity:0} 8%{opacity:1} 92%{opacity:1} 100%{left:100%; opacity:0} }
        @keyframes diFlowL { 0%{right:0; opacity:0} 8%{opacity:1} 92%{opacity:1} 100%{right:100%; opacity:0} }
        @keyframes diBridgePulse { 0%,100%{box-shadow:0 0 28px rgba(244,197,66,.4),0 0 50px rgba(0,191,255,.35)}
          50%{box-shadow:0 0 38px rgba(244,197,66,.6),0 0 70px rgba(0,191,255,.55)} }

        .di-section {
          position:relative; width:100%; overflow:hidden;
          padding: clamp(2.5rem,5vw,4rem) clamp(1.25rem,5vw,4rem);
          background: linear-gradient(180deg,#020B1E 0%,#061325 50%,#020B1E 100%);
          font-family: 'Outfit', sans-serif;
        }
        .di-orb { position:absolute; border-radius:50%; pointer-events:none; z-index:0; filter:blur(8px); }
        .di-orb-l { top:10%; left:-12%; width:600px; height:600px;
          background:radial-gradient(circle, rgba(212,175,55,.13) 0%, transparent 72%); }
        .di-orb-r { bottom:5%; right:-12%; width:620px; height:620px;
          background:radial-gradient(circle, rgba(0,191,255,.14) 0%, transparent 70%); }
        .di-grid {
          position:absolute; inset:0; pointer-events:none; z-index:0;
          background-image:
            linear-gradient(rgba(212,175,55,.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,191,255,.025) 1px, transparent 1px);
          background-size: 80px 80px;
          mask-image: radial-gradient(ellipse at center, black 35%, transparent 88%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 35%, transparent 88%);
          animation: diGridPan 26s linear infinite;
        }

        .di-inner { position:relative; z-index:2; max-width:1280px; margin:0 auto; }

        .di-eyebrow { display:flex; align-items:center; justify-content:center; gap:12px; margin-bottom:1.75rem; }
        .di-eb-line { display:block; width:48px; height:1px; background:linear-gradient(90deg,transparent,#b8962c); }
        .di-eb-line-r { background:linear-gradient(90deg,#b8962c,transparent); }
        .di-eb-text { font-family:'Cinzel',serif; font-size:.7rem; font-weight:600; letter-spacing:.34em; color:#c9a84c; }
        .di-eb-dot { width:6px; height:6px; border-radius:50%; background:#F4C542;
          box-shadow:0 0 10px rgba(244,197,66,.7),0 0 20px rgba(0,191,255,.25); animation:diPulse 2.4s ease-in-out infinite; }

        .di-h2 { text-align:center; font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(2rem,4.4vw,3.4rem); color:#f0ead8; line-height:1.15;
          letter-spacing:-.005em; margin-bottom:2rem; }
        .di-h2-gold { font-style:italic;
          background:linear-gradient(135deg,#D4AF37 0%,#F4C542 50%,#D4AF37 100%);
          -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:transparent; }
        .di-h2-blue { font-style:italic;
          background:linear-gradient(135deg,#0090CC 0%,#00BFFF 50%,#0090CC 100%);
          -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:transparent; }
        .di-h2-white { color:#f0ead8; }
        .di-rule { height:1px; margin:0 auto 2rem;
          background:linear-gradient(90deg,transparent,rgba(212,175,55,.7),rgba(0,191,255,.6),transparent);
          transition: width 1s ease .35s; }
        .di-lead { text-align:center; font-family:'Cormorant Garamond',Georgia,serif;
          font-size:clamp(1.05rem,1.55vw,1.2rem); line-height:1.8; font-weight:300;
          color:rgba(240,234,216,.65); max-width:760px; margin:0 auto 4rem; }
        .di-em-gold { color:#F4C542; font-style:italic; }
        .di-em-blue { color:#00BFFF; font-style:italic; }

        /* DUAL */
        .di-dual {
          display:grid;
          grid-template-columns:1fr;
          gap:2.5rem;
          align-items:stretch;
        }
        @media (min-width: 1024px) {
          .di-dual { grid-template-columns: 1fr auto 1fr; gap:0; }
        }

        /* CARD */
        .di-card {
          position:relative; padding:2.5rem 2rem 1.75rem; border-radius:14px;
          background:linear-gradient(160deg, rgba(6,19,37,.62) 0%, rgba(2,11,30,.8) 100%);
          border:1px solid rgba(212,175,55,.24);
          backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px);
          box-shadow:0 22px 56px rgba(2,11,30,.6), inset 0 1px 0 rgba(240,234,216,.04);
          transform:perspective(900px) rotateX(0) rotateY(0);
          transition: transform .25s ease, border-color .35s ease, box-shadow .35s ease;
          will-change:transform; overflow:hidden;
        }
        .di-card-right { border-color: rgba(0,191,255,.28); }
        .di-card:hover { box-shadow: 0 32px 78px rgba(2,11,30,.72), 0 0 36px rgba(0,191,255,.25), 0 0 24px rgba(212,175,55,.18), inset 0 1px 0 rgba(240,234,216,.05); }
        .di-card-left:hover { border-color: rgba(244,197,66,.6); }
        .di-card-right:hover { border-color: rgba(0,191,255,.65); }

        .di-spot { position:absolute; inset:0; pointer-events:none; opacity:0;
          background:radial-gradient(360px circle at var(--dimx,50%) var(--dimy,50%),
            color-mix(in srgb, var(--accent) 16%, transparent), transparent 60%);
          transition: opacity .35s ease;
        }
        .di-card:hover .di-spot { opacity:1; }

        .di-corner { position:absolute; width:18px; height:18px; border-style:solid; border-width:0;
          border-color:rgba(212,175,55,.55); transition: border-color .35s ease; }
        .di-card-right .di-corner { border-color:rgba(0,191,255,.55); }
        .di-corner.tl { top:12px; left:12px; border-top-width:1px; border-left-width:1px; }
        .di-corner.tr { top:12px; right:12px; border-top-width:1px; border-right-width:1px; }
        .di-corner.bl { bottom:12px; left:12px; border-bottom-width:1px; border-left-width:1px; }
        .di-corner.br { bottom:12px; right:12px; border-bottom-width:1px; border-right-width:1px; }
        .di-card-left:hover .di-corner { border-color:rgba(244,197,66,.8); }
        .di-card-right:hover .di-corner { border-color:rgba(0,191,255,.85); }

        .di-side-tag {
          display:block; font-family:'DM Mono', monospace; font-size:.62rem;
          letter-spacing:.34em; text-transform:uppercase;
          color:rgba(201,168,76,.7);
          margin-bottom:1.5rem;
        }
        .di-card-right .di-side-tag { color: rgba(0,191,255,.7); }

        .di-icon-wrap { position:relative; width:88px; height:88px; margin-bottom:1.5rem; }
        .di-ring {
          position:absolute; inset:-4px; border-radius:50%;
          mask: radial-gradient(circle, transparent 60%, black 62%);
          -webkit-mask: radial-gradient(circle, transparent 60%, black 62%);
        }
        .di-ring-left {
          background: conic-gradient(from var(--di-a),
            transparent 0deg, rgba(212,175,55,.85) 60deg, rgba(244,197,66,.95) 90deg,
            rgba(0,191,255,.4) 150deg, transparent 220deg);
          animation: diSpin 4.5s linear infinite;
        }
        .di-ring-right {
          background: conic-gradient(from var(--di-a2),
            transparent 0deg, rgba(0,191,255,.9) 60deg, rgba(120,220,255,.95) 100deg,
            rgba(244,197,66,.4) 160deg, transparent 230deg);
          animation: diSpin2 4.5s linear infinite;
        }
        .di-ring-pulse {
          position:absolute; inset:0; border-radius:50%;
          border:1px solid color-mix(in srgb, var(--accent) 35%, transparent);
          animation: diRing 2.6s ease-in-out infinite;
        }
        .di-icon-disc {
          position:relative; width:88px; height:88px; border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          background:
            radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 60%),
            linear-gradient(160deg, rgba(6,19,37,.92), rgba(2,11,30,.96));
          border:1px solid color-mix(in srgb, var(--accent) 45%, rgba(212,175,55,.25));
          box-shadow:
            inset 0 0 22px color-mix(in srgb, var(--accent) 15%, transparent),
            0 0 28px color-mix(in srgb, var(--accent) 18%, transparent);
        }

        .di-card-title { font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(1.4rem,2vw,1.7rem); font-weight:600; color:#f0ead8;
          line-height:1.25; margin-bottom:.85rem; }
        .di-card-rule { display:block; width:46px; height:1px; margin-bottom:1.1rem;
          background:linear-gradient(90deg, var(--accent), transparent);
          transition: width .35s ease; }
        .di-card:hover .di-card-rule { width:90px; }

        .di-card-body { font-family:'Cormorant Garamond',Georgia,serif;
          font-size:1.3rem; line-height:1.75; color:rgba(240,234,216,.62); font-weight:400;
          margin-bottom:1.75rem; }

        .di-signals { display:flex; align-items:flex-end; gap:5px;
          padding-top:1rem; border-top:1px dashed rgba(212,175,55,.15); }
        .di-card-right .di-signals { border-top-color: rgba(0,191,255,.18); }
        .di-sig { display:inline-block; width:3px; border-radius:1px; transition: opacity .5s ease; }
        .di-sig-label { font-family:'Cinzel',serif; font-size:.62rem; font-weight:600;
          letter-spacing:.32em; margin-left:auto; }

        .di-sweep { position:absolute; left:0; bottom:0; height:2px; width:0;
          background:linear-gradient(90deg, transparent, var(--accent), transparent);
          box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 50%, transparent);
          transition: width .55s ease; }
        .di-sweep.on { width:100%; }

        /* BRIDGE */
        .di-bridge {
          position:relative;
          display:flex; flex-direction:column; align-items:center; justify-content:center;
          padding: 1rem 2rem; min-width: 80px;
          transition: opacity .8s ease .5s;
        }
        @media (max-width: 1023px) {
          .di-bridge { flex-direction:row; padding: 0 0 .5rem; min-height: 60px; }
        }

        .di-bridge-core {
          position:relative; width:64px; height:64px;
          display:flex; align-items:center; justify-content:center;
          border-radius:50%;
          background:
            radial-gradient(circle at 30% 30%, rgba(244,197,66,.25), transparent 60%),
            radial-gradient(circle at 70% 70%, rgba(0,191,255,.25), transparent 60%),
            linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98));
          border:1px solid rgba(212,175,55,.4);
          animation: diBridgePulse 3s ease-in-out infinite;
          z-index: 2;
        }
        .di-bridge-rot {
          position:absolute; inset:-6px; border-radius:50%;
          background: conic-gradient(from var(--di-a),
            transparent 0deg, rgba(244,197,66,.7) 70deg,
            rgba(0,191,255,.7) 180deg, transparent 260deg);
          mask: radial-gradient(circle, transparent 62%, black 64%);
          -webkit-mask: radial-gradient(circle, transparent 62%, black 64%);
          animation: diSpin 6s linear infinite;
        }
        .di-bridge-rot-2 {
          inset:-12px;
          background: conic-gradient(from var(--di-a2),
            transparent 0deg, rgba(244,197,66,.25) 90deg,
            rgba(0,191,255,.25) 200deg, transparent 280deg);
          mask: radial-gradient(circle, transparent 76%, black 78%);
          -webkit-mask: radial-gradient(circle, transparent 76%, black 78%);
          animation: diSpin2 9s linear infinite;
          filter: blur(2px);
        }
        .di-bridge-inner {
          display:flex; align-items:center; justify-content:center;
          width:46px; height:46px; border-radius:50%;
          background: linear-gradient(160deg, rgba(6,19,37,.98), rgba(2,11,30,1));
          border:1px solid rgba(244,197,66,.5);
          z-index:2;
        }

        /* flowing dots between cards (desktop only) */
        .di-flow {
          position:absolute; top:50%; transform:translateY(-50%);
          width:6px; height:6px; border-radius:50%;
          box-shadow: 0 0 8px currentColor;
          opacity:0; pointer-events:none;
        }
        @media (max-width: 1023px) { .di-flow { display:none; } }
        .di-flow-r1 { color:#F4C542; background:#F4C542;
          left:0; right:auto; width:100%; height:auto; top:48%;
          /* this won't work for absolute travel, use pseudo */
        }
        /* Use proper traveling dots via pseudo */
        .di-bridge::before, .di-bridge::after {
          content:''; position:absolute; top:42%;
          width:5px; height:5px; border-radius:50%;
          background:#F4C542; box-shadow:0 0 8px #F4C542;
          left: -240px; opacity:0;
          animation: diFlowR 3.6s linear infinite;
        }
        .di-bridge::after {
          background:#00BFFF; box-shadow:0 0 8px #00BFFF;
          top: 58%;
          left: auto; right: -240px;
          animation: diFlowL 3.6s linear infinite 1.8s;
        }
        @media (max-width: 1023px) { .di-bridge::before, .di-bridge::after { display:none; } }

        /* the four .di-flow spans not used for travel but kept as ambient dots */
        .di-flow-l1, .di-flow-l2, .di-flow-r1, .di-flow-r2 { display:none; }

        .di-bridge-label {
          position:absolute; font-family:'Cinzel',serif; font-size:.58rem; font-weight:600;
          letter-spacing:.4em; opacity:.6;
        }
        .di-bridge-label-l { top:8px; left:50%; transform:translateX(-50%); color:#F4C542; }
        .di-bridge-label-r { bottom:8px; left:50%; transform:translateX(-50%); color:#00BFFF; }
        @media (max-width: 1023px) {
          .di-bridge-label-l { top:50%; left:8px; transform:translateY(-50%) rotate(0); }
          .di-bridge-label-r { bottom:50%; right:8px; left:auto;
            transform:translateY(50%) rotate(0); }
        }

        /* HYBRID strip */
        .di-hybrid {
          position:relative;
          margin-top: 4rem;
          display:flex; align-items:center; gap:1.25rem;
          padding: 1.5rem 2rem; border-radius: 999px;
          background: linear-gradient(90deg, rgba(6,19,37,.6), rgba(2,11,30,.78), rgba(6,19,37,.6));
          border: 1px solid rgba(212,175,55,.25);
          backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 18px 48px rgba(2,11,30,.5);
          flex-wrap: wrap; justify-content: center;
          overflow: hidden;
        }
        .di-hybrid-glow {
          position:absolute; inset:0; pointer-events:none; border-radius:999px;
          background:
            radial-gradient(ellipse 30% 100% at 0% 50%, rgba(244,197,66,.15), transparent 70%),
            radial-gradient(ellipse 30% 100% at 100% 50%, rgba(0,191,255,.15), transparent 70%);
        }
        .di-hybrid-line { flex:1; height:1px; max-width:120px;
          background: linear-gradient(90deg, transparent, rgba(212,175,55,.5), transparent); }
        .di-hybrid-line-r { background: linear-gradient(90deg, transparent, rgba(0,191,255,.5), transparent); }
        .di-hybrid-icon {
          position:relative; width:44px; height:44px; border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          background: linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98));
          border:1px solid rgba(244,197,66,.5);
          box-shadow: inset 0 0 14px rgba(244,197,66,.15), 0 0 18px rgba(0,191,255,.18);
          flex-shrink:0;
        }
        .di-hybrid-ring {
          position:absolute; inset:-3px; border-radius:50%;
          background:conic-gradient(from var(--di-a),
            transparent 0deg, rgba(244,197,66,.8) 90deg, rgba(0,191,255,.7) 200deg, transparent 290deg);
          mask: radial-gradient(circle, transparent 60%, black 62%);
          -webkit-mask: radial-gradient(circle, transparent 60%, black 62%);
          animation: diSpin 5s linear infinite;
        }
        .di-hybrid-text { font-family:'Cormorant Garamond',Georgia,serif;
          font-size:clamp(1rem,1.4vw,1.12rem); line-height:1.6;
          color:rgba(240,234,216,.75); font-weight:400; margin:0; text-align:center; }
      `}</style>
    </section>
  );
}
