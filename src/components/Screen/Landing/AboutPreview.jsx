// import { useEffect, useRef, useState } from "react";

// /* ── Animated shield SVG (stroke draws + sparkle) ── */
// const ShieldIcon = ({ on }) => (
//   <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
//     <defs>
//       <linearGradient id="ap-grad" x1="0" y1="0" x2="1" y2="1">
//         <stop offset="0%" stopColor="#F4C542" />
//         <stop offset="100%" stopColor="#D4AF37" />
//       </linearGradient>
//     </defs>
//     <path d="M16 3 L27 7 V16 C27 22 22 27 16 29 C10 27 5 22 5 16 V7 Z"
//       stroke="url(#ap-grad)" strokeWidth="1.4"
//       strokeDasharray="80" strokeDashoffset={on ? 0 : 80}
//       style={{ transition: "stroke-dashoffset 1s ease .2s" }} />
//     <path d="M11 16 L15 20 L22 12" stroke="#00BFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
//       strokeDasharray="20" strokeDashoffset={on ? 0 : 20}
//       style={{ transition: "stroke-dashoffset .6s ease 1s", filter: "drop-shadow(0 0 3px rgba(0,191,255,.5))" }} />
//   </svg>
// );

// export default function AboutPreview() {
//   const rootRef = useRef(null);
//   const cardRef = useRef(null);
//   const [visible, setVisible] = useState(false);
//   const [hover, setHover] = useState(false);

//   useEffect(() => {
//     if (!rootRef.current) return;
//     const obs = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setVisible(true);
//           obs.disconnect();
//         }
//       },
//       { threshold: 0.15 }
//     );
//     obs.observe(rootRef.current);
//     return () => obs.disconnect();
//   }, []);

//   const onMove = (e) => {
//     const el = cardRef.current;
//     if (!el) return;
//     const r = el.getBoundingClientRect();
//     const x = (e.clientX - r.left) / r.width;
//     const y = (e.clientY - r.top) / r.height;
//     const rx = (0.5 - y) * 6;
//     const ry = (x - 0.5) * 8;
//     el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
//     el.style.setProperty("--apmx", `${x * 100}%`);
//     el.style.setProperty("--apmy", `${y * 100}%`);
//   };
//   const onLeave = () => {
//     const el = cardRef.current;
//     if (el) el.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
//     setHover(false);
//   };

//   return (
//     <section ref={rootRef} className="ap-section">
//       <div aria-hidden className="ap-orb ap-orb-1" />
//       <div aria-hidden className="ap-orb ap-orb-2" />
//       <div aria-hidden className="ap-grid" />
//       <div aria-hidden className="ap-vline" style={{ opacity: visible ? 1 : 0 }} />

//       <div className="ap-inner">
//         <div className="ap-grid-layout">
//           {/* LEFT */}
//           <div className="ap-left">
//             <div className="ap-eyebrow"
//               style={{ animation: visible ? "apFadeUp .8s ease both" : "none", opacity: visible ? 1 : 0 }}>
//               <span className="ap-eb-line" />
//               <span className="ap-eb-text">ABOUT PREVIEW</span>
//               <span className="ap-eb-dot" />
//             </div>

//             <h2 className="ap-h2"
//               style={{ animation: visible ? "apFadeUp .9s .12s ease both" : "none", opacity: visible ? undefined : 0 }}>
//               A New Approach to{" "}
//               <em className="ap-h2-grad">Private Portfolio Intelligence</em>
//             </h2>

//             <div className="ap-rule" style={{ width: visible ? 84 : 0 }} />

//             <p className="ap-body ap-body-1"
//               style={{ animation: visible ? "apFadeUp .8s .28s ease both" : "none", opacity: visible ? undefined : 0 }}>
//               Modern financial markets demand{" "}
//               <span className="ap-em">speed</span>,{" "}
//               <span className="ap-em">discipline</span>, and{" "}
//               <span className="ap-em">analytical depth</span>.
//             </p>

//             <p className="ap-body ap-body-2"
//               style={{ animation: visible ? "apFadeUp .8s .4s ease both" : "none", opacity: visible ? undefined : 0 }}>
//               MetaSynexa Capital was created to build a more structured and
//               intelligence-driven model for capital participation by combining
//               professional market expertise with advanced AI-supported market intelligence.
//             </p>

//             <p className="ap-body ap-body-3"
//               style={{ animation: visible ? "apFadeUp .8s .52s ease both" : "none", opacity: visible ? undefined : 0 }}>
//               Unlike traditional models, our framework focuses on{" "}
//               <span className="ap-strong">disciplined market participation</span>,{" "}
//               <span className="ap-strong">strategic capital deployment</span>, and{" "}
//               <span className="ap-strong">risk-governed portfolio operations</span>.
//             </p>
//           </div>

//           {/* RIGHT — Philosophy card with 3D tilt */}
//           <div className="ap-right">
//             <div
//               ref={cardRef}
//               className="ap-card"
//               onMouseEnter={() => setHover(true)}
//               onMouseMove={onMove}
//               onMouseLeave={onLeave}
//               style={{
//                 animation: visible ? "apFadeUp 1s .55s ease both" : "none",
//                 opacity: visible ? undefined : 0,
//               }}
//             >
//               <span aria-hidden className="ap-spot" />
//               <span aria-hidden className="ap-corner tl" />
//               <span aria-hidden className="ap-corner tr" />
//               <span aria-hidden className="ap-corner bl" />
//               <span aria-hidden className="ap-corner br" />

//               <span aria-hidden className="ap-hairline" />
//               <span aria-hidden className="ap-quote">&ldquo;</span>

//               <div className="ap-philo-head">
//                 <div className="ap-philo-icon">
//                   <span aria-hidden className="ap-philo-ring" />
//                   <span aria-hidden className="ap-philo-pulse" />
//                   <div className="ap-philo-disc">
//                     <ShieldIcon on={visible} />
//                   </div>
//                 </div>
//                 <span className="ap-philo-label">Our Philosophy</span>
//               </div>

//               <p className="ap-philo-intro">Our philosophy remains simple</p>

//               <h3 className="ap-philo-line1">
//                 <em className="ap-em-strong">Protect capital</em> first.
//               </h3>
//               <h3 className="ap-philo-line2">
//                 Pursue{" "}
//                 <em className="ap-em-grad">opportunity</em> second.
//               </h3>

//               <div className="ap-foot-rule" />
//               <p className="ap-foot-attrib">— MetaSynexa Capital</p>

//               <span aria-hidden className={`ap-sweep ${hover ? "on" : ""}`} />
//             </div>
//           </div>
//         </div>
//       </div>

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&display=swap');
//         @property --ap-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

//         @keyframes apFadeUp { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
//         @keyframes apPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.45;transform:scale(.85)} }
//         @keyframes apSpin { to { --ap-a: 360deg; } }
//         @keyframes apRing { 0%,100%{transform:scale(1);opacity:.55} 50%{transform:scale(1.15);opacity:.2} }
//         @keyframes apGridPan { 0%{background-position:0 0,0 0} 100%{background-position:80px 80px,80px 80px} }
//         @keyframes apFloatQuote { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }

//         .ap-section {
//           position:relative; width:100%; overflow:hidden;
//           padding: clamp(5rem,10vw,8rem) clamp(1.25rem,5vw,4rem);
//           background: linear-gradient(180deg,#000814 0%,#061325 50%,#020B1E 100%);
//           font-family: 'Outfit', sans-serif;
//         }
//         .ap-orb { position:absolute; border-radius:50%; pointer-events:none; z-index:0; filter:blur(8px); }
//         .ap-orb-1 { top:20%; right:-12%; width:620px; height:620px;
//           background: radial-gradient(circle, rgba(212,175,55,.10) 0%, rgba(244,197,66,.04) 40%, transparent 72%); }
//         .ap-orb-2 { bottom:-10%; left:-10%; width:540px; height:540px;
//           background: radial-gradient(circle, rgba(0,191,255,.12) 0%, transparent 70%); }
//         .ap-grid {
//           position:absolute; inset:0; pointer-events:none; z-index:0;
//           background-image:
//             linear-gradient(rgba(212,175,55,.03) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(0,191,255,.025) 1px, transparent 1px);
//           background-size: 80px 80px;
//           mask-image: radial-gradient(ellipse at center, black 35%, transparent 88%);
//           -webkit-mask-image: radial-gradient(ellipse at center, black 35%, transparent 88%);
//           animation: apGridPan 26s linear infinite;
//         }
//         .ap-vline {
//           position:absolute; left:50%; top:10%; bottom:10%; width:1px; z-index:1;
//           background: linear-gradient(180deg, transparent, rgba(212,175,55,.25), rgba(0,191,255,.2), transparent);
//           transition: opacity 1.2s ease .6s;
//         }
//         @media (max-width: 1024px) { .ap-vline { display:none; } }

//         .ap-inner { position:relative; z-index:2; max-width:1200px; margin:0 auto; }
//         .ap-grid-layout { display:grid; grid-template-columns:1fr; gap:3rem; align-items:start; }
//         @media (min-width: 1024px) { .ap-grid-layout { grid-template-columns:1.05fr .95fr; gap:5rem; } }

//         /* LEFT */
//         .ap-eyebrow { display:flex; align-items:center; gap:12px; margin-bottom:1.75rem; }
//         .ap-eb-line { display:block; width:48px; height:1px; background:linear-gradient(90deg,transparent,#b8962c); }
//         .ap-eb-text { font-family:'Cinzel',serif; font-size:.66rem; font-weight:600; letter-spacing:.34em; color:#c9a84c; }
//         .ap-eb-dot { width:6px; height:6px; border-radius:50%; background:#F4C542;
//           box-shadow:0 0 10px rgba(244,197,66,.7),0 0 18px rgba(0,191,255,.22); animation: apPulse 2.4s ease-in-out infinite; }

//         .ap-h2 {
//           font-family:'Playfair Display',Georgia,serif;
//           font-size:clamp(2rem,4.2vw,3.4rem); color:#f0ead8;
//           line-height:1.1; letter-spacing:-.005em; margin-bottom:2rem;
//         }
//         .ap-h2-grad {
//           font-style:italic;
//           background:linear-gradient(135deg,#D4AF37 0%,#F4C542 50%,#D4AF37 100%);
//           -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:transparent;
//         }
//         .ap-rule { height:1px; margin-bottom:1.75rem;
//           background:linear-gradient(90deg, rgba(212,175,55,.7), rgba(0,191,255,.45), transparent);
//           transition: width 1s ease .3s; }

//         .ap-body { font-family:'Cormorant Garamond',Georgia,serif; line-height:1.85;
//           font-size:clamp(1.02rem,1.55vw,1.18rem); margin-bottom:1.25rem; }
//         .ap-body-1 { color:rgba(240,234,216,.7); font-weight:400; }
//         .ap-body-2 { color:rgba(240,234,216,.6); font-weight:300; }
//         .ap-body-3 { color:rgba(240,234,216,.5); font-weight:300; }
//         .ap-em { color:#c9a84c; font-style:italic; }
//         .ap-strong { color:rgba(244,197,66,.85); }

//         /* PHILOSOPHY CARD */
//         .ap-card {
//           position:relative; padding:2.5rem 2rem; border-radius:12px;
//           background: linear-gradient(160deg, rgba(6,19,37,.65) 0%, rgba(2,11,30,.78) 100%);
//           border:1px solid rgba(212,175,55,.28);
//           backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px);
//           box-shadow:0 24px 60px rgba(2,11,30,.6), inset 0 1px 0 rgba(240,234,216,.04);
//           transform:perspective(900px) rotateX(0) rotateY(0);
//           transition: transform .25s ease, border-color .35s ease, box-shadow .35s ease;
//           will-change: transform; overflow:hidden;
//         }
//         .ap-card:hover {
//           border-color:rgba(0,191,255,.5);
//           box-shadow:0 28px 70px rgba(2,11,30,.7),
//             0 0 32px rgba(0,191,255,.22), 0 0 22px rgba(212,175,55,.18),
//             inset 0 1px 0 rgba(240,234,216,.05);
//         }
//         .ap-spot {
//           position:absolute; inset:0; pointer-events:none; opacity:0;
//           background: radial-gradient(360px circle at var(--apmx,50%) var(--apmy,50%), rgba(244,197,66,.10), transparent 60%);
//           transition: opacity .35s ease;
//         }
//         .ap-card:hover .ap-spot { opacity:1; }
//         .ap-corner { position:absolute; width:18px; height:18px; border-style:solid; border-width:0;
//           border-color:rgba(212,175,55,.6); transition: border-color .35s ease; }
//         .ap-corner.tl { top:12px; left:12px; border-top-width:1px; border-left-width:1px; }
//         .ap-corner.tr { top:12px; right:12px; border-top-width:1px; border-right-width:1px; }
//         .ap-corner.bl { bottom:12px; left:12px; border-bottom-width:1px; border-left-width:1px; }
//         .ap-corner.br { bottom:12px; right:12px; border-bottom-width:1px; border-right-width:1px; }
//         .ap-card:hover .ap-corner { border-color:rgba(0,191,255,.75); }

//         .ap-hairline { position:absolute; top:0; left:24px; right:24px; height:1px;
//           background:linear-gradient(90deg,transparent,rgba(212,175,55,.7),rgba(0,191,255,.55),transparent); }
//         .ap-quote {
//           position:absolute; top:8px; right:18px;
//           font-family:'Playfair Display',serif; font-size:8rem; line-height:1;
//           color:rgba(212,175,55,.12); pointer-events:none;
//           animation: apFloatQuote 5s ease-in-out infinite;
//         }

//         .ap-philo-head { display:flex; align-items:center; gap:14px; margin-bottom:1.5rem; }
//         .ap-philo-icon { position:relative; width:46px; height:46px; }
//         .ap-philo-ring {
//           position:absolute; inset:-3px; border-radius:50%;
//           background: conic-gradient(from var(--ap-a),
//             transparent 0deg, rgba(212,175,55,.85) 60deg, rgba(244,197,66,.95) 90deg,
//             rgba(0,191,255,.6) 150deg, transparent 220deg);
//           animation: apSpin 4.5s linear infinite;
//           mask: radial-gradient(circle, transparent 60%, black 62%);
//           -webkit-mask: radial-gradient(circle, transparent 60%, black 62%);
//         }
//         .ap-philo-pulse {
//           position:absolute; inset:0; border-radius:50%;
//           border:1px solid rgba(0,191,255,.35);
//           animation: apRing 2.6s ease-in-out infinite;
//         }
//         .ap-philo-disc {
//           position:relative; width:46px; height:46px; border-radius:50%;
//           display:flex; align-items:center; justify-content:center;
//           background:
//             radial-gradient(circle at 35% 30%, rgba(244,197,66,.18), transparent 60%),
//             linear-gradient(160deg, rgba(6,19,37,.9), rgba(2,11,30,.95));
//           border:1px solid rgba(212,175,55,.45);
//           box-shadow: inset 0 0 12px rgba(212,175,55,.12);
//         }
//         .ap-philo-label {
//           font-family:'Cinzel',serif; font-size:.7rem; font-weight:600;
//           letter-spacing:.28em; text-transform:uppercase; color:rgba(201,168,76,.88);
//         }

//         .ap-philo-intro {
//           font-family:'Cormorant Garamond',Georgia,serif; font-size:1.05rem; font-style:italic;
//           color:rgba(240,234,216,.55); margin-bottom:1.25rem;
//         }
//         .ap-philo-line1 {
//           font-family:'Playfair Display',Georgia,serif; font-size:clamp(1.5rem,2.6vw,2rem);
//           line-height:1.25; color:#f0ead8; font-weight:600; margin-bottom:.75rem;
//         }
//         .ap-philo-line2 {
//           font-family:'Playfair Display',Georgia,serif; font-size:clamp(1.5rem,2.6vw,2rem);
//           line-height:1.25; color:rgba(240,234,216,.78); font-weight:400; margin-bottom:1.75rem;
//         }
//         .ap-em-strong { font-style:italic; color:#c9a84c; }
//         .ap-em-grad {
//           font-style:italic;
//           background:linear-gradient(135deg,#D4AF37 0%,#F4C542 50%,#D4AF37 100%);
//           -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:transparent;
//         }

//         .ap-foot-rule { height:1px;
//           background:linear-gradient(90deg, transparent, rgba(212,175,55,.4), rgba(0,191,255,.3), transparent); }
//         .ap-foot-attrib { margin-top:1rem; font-family:'Cinzel',serif; font-size:.65rem;
//           letter-spacing:.34em; text-transform:uppercase; color:rgba(201,168,76,.7); }

//         .ap-sweep { position:absolute; left:0; bottom:0; height:2px; width:0;
//           background:linear-gradient(90deg, rgba(212,175,55,.9), rgba(244,197,66,.95), rgba(0,191,255,.7));
//           box-shadow:0 0 14px rgba(0,191,255,.4); transition: width .55s ease; }
//         .ap-sweep.on { width:100%; }
//       `}</style>
//     </section>
//   );
// }
import { useEffect, useRef, useState } from "react";

/* ── Shield Icon ── */
const ShieldIcon = ({ on }) => (
  <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
    <defs>
      <linearGradient id="ab2-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F4C542" /><stop offset="100%" stopColor="#D4AF37" />
      </linearGradient>
    </defs>
    <path d="M16 3 L27 7 V16 C27 22 22 27 16 29 C10 27 5 22 5 16 V7 Z"
      stroke="url(#ab2-grad)" strokeWidth="1.4"
      strokeDasharray="80" strokeDashoffset={on ? 0 : 80}
      style={{ transition: "stroke-dashoffset 1s ease .2s" }} />
    <path d="M11 16 L15 20 L22 12" stroke="#00BFFF" strokeWidth="1.6" strokeLinecap="round"
      strokeDasharray="20" strokeDashoffset={on ? 0 : 20}
      style={{ transition: "stroke-dashoffset .6s ease 1s" }} />
  </svg>
);

/* ── Mini Sparkline ── */
const Sparkline = ({ up, color }) => {
  const pts = up
    ? "0,10 4,8 8,9 12,5 16,6 20,3 24,4 28,1"
    : "0,3 4,5 8,4 12,7 16,6 20,9 24,8 28,10";
  return (
    <svg width="32" height="12" viewBox="0 0 28 12">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/* ── Strategy Performance Line Chart ── */
const PerformanceChart = ({ visible }) => {
  const stratPts = "0,104 46,80 91,68 137,74 183,48 229,60 274,28 320,16";
  const indexPts = "0,104 46,94 91,83 137,86 183,73 229,79 274,64 320,58";
  const stratFill = `0,130 0,104 46,80 91,68 137,74 183,48 229,60 274,28 320,16 320,130`;
  const yLabels = [180, 160, 140, 120, 100, 80];
  const xLabels = ["2010","2012","2014","2016","2018","2020","2022","2024"];
  const [drawn, setDrawn] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setDrawn(true), 400); }, [visible]);

  return (
    <div className="ab2-chart-inner">
      {/* Tab bar */}
      <div className="ab2-chart-tabs">
        {["10","5D","1M","3M","1Y","All"].map((t,i) => (
          <button key={t} className={`ab2-tab ${i===1?"ab2-tab-active":""}`}>{t}</button>
        ))}
        <div className="ab2-tab-legend">
          <span className="ab2-leg-dot" style={{background:"#D4AF37"}} /> Strategy Chart
          <span className="ab2-leg-dot" style={{background:"rgba(0,191,255,0.6)",marginLeft:8}} /> Index
        </div>
      </div>

      {/* Chart area */}
      <div style={{ display:"flex", gap:0 }}>
        {/* Y labels */}
        <div className="ab2-chart-ylabels">
          {yLabels.map(l => <span key={l}>{l}%</span>)}
        </div>
        {/* SVG chart */}
        <div style={{ flex:1, position:"relative" }}>
          <svg viewBox="0 0 320 130" width="100%" height="130" preserveAspectRatio="none"
            style={{ display:"block" }}>
            <defs>
              <linearGradient id="ab2-strat-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(212,175,55,0.28)" />
                <stop offset="100%" stopColor="rgba(212,175,55,0)" />
              </linearGradient>
              <linearGradient id="ab2-idx-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(0,191,255,0.12)" />
                <stop offset="100%" stopColor="rgba(0,191,255,0)" />
              </linearGradient>
              <clipPath id="ab2-clip-strat">
                <rect x="0" y="0" width={drawn ? 320 : 0} height="130"
                  style={{ transition: "width 2s ease 0.2s" }} />
              </clipPath>
              <clipPath id="ab2-clip-idx">
                <rect x="0" y="0" width={drawn ? 320 : 0} height="130"
                  style={{ transition: "width 1.8s ease 0.4s" }} />
              </clipPath>
            </defs>

            {/* Grid lines */}
            {[0,26,52,78,104,130].map((y,i) => (
              <line key={i} x1="0" y1={y} x2="320" y2={y}
                stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" />
            ))}
            {[0,46,91,137,183,229,274,320].map((x,i) => (
              <line key={i} x1={x} y1="0" x2={x} y2="130"
                stroke="rgba(255,255,255,0.04)" strokeWidth="0.7" />
            ))}

            {/* Index fill + line */}
            <polygon points={`0,130 ${indexPts} 320,130`}
              fill="url(#ab2-idx-fill)" clipPath="url(#ab2-clip-idx)" />
            <polyline points={indexPts} fill="none"
              stroke="rgba(0,191,255,0.55)" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round"
              clipPath="url(#ab2-clip-idx)" />

            {/* Strategy fill + line */}
            <polygon points={stratFill}
              fill="url(#ab2-strat-fill)" clipPath="url(#ab2-clip-strat)" />
            <polyline points={stratPts} fill="none"
              stroke="#D4AF37" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round"
              clipPath="url(#ab2-clip-strat)" />

            {/* End dot */}
            {drawn && (
              <circle cx="320" cy="16" r="3" fill="#F4C542">
                <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
              </circle>
            )}
          </svg>

          {/* X labels */}
          <div className="ab2-chart-xlabels">
            {xLabels.map(l => <span key={l}>{l}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Sectoral Bar Chart ── */
const SectoralChart = ({ visible }) => {
  const bars = [
    { year:"2011", a:22, b:14, c:8 },
    { year:"2022", a:38, b:24, c:14 },
    { year:"2023", a:47, b:30, c:18 },
    { year:"2024", a:52, b:34, c:20 },
    { year:"2025", a:44, b:28, c:16 },
    { year:"2026", a:40, b:25, c:13 },
  ];
  const maxH = 52;
  const chartH = 70;

  return (
    <svg viewBox={`0 0 ${bars.length * 52} ${chartH + 18}`} width="100%" height={chartH+18}
      style={{ display:"block" }}>
      {/* Y grid */}
      {[0, 0.25, 0.5, 0.75, 1].map((f,i) => (
        <line key={i} x1="0" y1={f * chartH} x2={bars.length * 52} y2={f * chartH}
          stroke="rgba(255,255,255,0.05)" strokeWidth="0.6" />
      ))}
      {bars.map((b, gi) => {
        const bx = gi * 52 + 4;
        const scale = visible ? 1 : 0;
        const aH = (b.a / maxH) * chartH;
        const bH = (b.b / maxH) * chartH;
        const cH = (b.c / maxH) * chartH;
        return (
          <g key={b.year}>
            {/* bar a - gold */}
            <rect x={bx} y={chartH - aH * scale} width="11" height={aH * scale} rx="1"
              fill="#D4AF37" opacity="0.85"
              style={{ transition: `height 1s ease ${0.5 + gi*0.08}s, y 1s ease ${0.5 + gi*0.08}s` }} />
            {/* bar b - teal */}
            <rect x={bx+13} y={chartH - bH * scale} width="11" height={bH * scale} rx="1"
              fill="rgba(0,191,255,0.55)"
              style={{ transition: `height 1s ease ${0.6 + gi*0.08}s, y 1s ease ${0.6 + gi*0.08}s` }} />
            {/* bar c - dim gold */}
            <rect x={bx+26} y={chartH - cH * scale} width="11" height={cH * scale} rx="1"
              fill="rgba(212,175,55,0.35)"
              style={{ transition: `height 1s ease ${0.7 + gi*0.08}s, y 1s ease ${0.7 + gi*0.08}s` }} />
            {/* year label */}
            <text x={bx+14} y={chartH+14} fontSize="7.5" fill="rgba(180,200,220,0.5)"
              textAnchor="middle" fontFamily="monospace">{b.year}</text>
          </g>
        );
      })}
    </svg>
  );
};

/* ── Donut Chart ── */
const DonutChart = ({ visible }) => {
  const segs = [
    { pct: 0.42, color: "#D4AF37" },
    { pct: 0.28, color: "rgba(0,191,255,0.75)" },
    { pct: 0.18, color: "rgba(212,175,55,0.45)" },
    { pct: 0.12, color: "rgba(0,120,180,0.5)" },
  ];
  const R = 30, cx = 38, cy = 38, stroke = 12;
  const circ = 2 * Math.PI * R;
  let offset = 0;

  return (
    <svg viewBox="0 0 76 76" width="76" height="76">
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth={stroke} />
      {segs.map((s, i) => {
        const dash = s.pct * circ;
        const gap = circ - dash;
        const el = (
          <circle key={i} cx={cx} cy={cy} r={R} fill="none"
            stroke={s.color} strokeWidth={stroke}
            strokeDasharray={`${visible ? dash : 0} ${gap}`}
            strokeDashoffset={-offset * circ}
            style={{ transition: `stroke-dasharray 1s ease ${0.5 + i*0.2}s` }}
            transform={`rotate(-90 ${cx} ${cy})`} />
        );
        offset += s.pct;
        return el;
      })}
      <text x={cx} y={cy-4} textAnchor="middle" fontSize="9" fill="#D4AF37" fontFamily="Cinzel,serif">42%</text>
      <text x={cx} y={cy+8} textAnchor="middle" fontSize="6.5" fill="rgba(180,200,220,0.6)" fontFamily="monospace">Exposure</text>
    </svg>
  );
};

/* ── Signal Icon SVGs ── */
const SignalIcons = [
  ({ size=18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#D4AF37" strokeWidth="1.2" />
      <path d="M8 14 C8 14 10 16 12 14 C14 12 16 14 16 14" stroke="#F4C542" strokeWidth="1.4" strokeLinecap="round"/>
      <circle cx="9" cy="10" r="1.2" fill="#F4C542" />
      <circle cx="15" cy="10" r="1.2" fill="#F4C542" />
    </svg>
  ),
  ({ size=18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M4 14 C4 11 7 8 12 8 C17 8 20 11 20 14 C20 17 17 20 12 20 C7 20 4 17 4 14Z" stroke="#00BFFF" strokeWidth="1.2"/>
      <path d="M7 12 C7 12 9 10 12 10 C15 10 17 12 17 12" stroke="#00BFFF" strokeWidth="1.1" strokeLinecap="round"/>
      <circle cx="12" cy="14" r="2" fill="rgba(0,191,255,0.5)" stroke="#00BFFF" strokeWidth="0.8"/>
      <line x1="9" y1="6" x2="7" y2="4" stroke="#00BFFF" strokeWidth="1" strokeLinecap="round"/>
      <line x1="15" y1="6" x2="17" y2="4" stroke="#00BFFF" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  ),
  ({ size=18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <polyline points="3,18 7,12 11,14 15,8 20,5" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="3" y1="20" x2="21" y2="20" stroke="rgba(212,175,55,0.4)" strokeWidth="0.8"/>
      <circle cx="20" cy="5" r="2" fill="#F4C542"/>
    </svg>
  ),
  ({ size=18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="#D4AF37" strokeWidth="1.2"/>
      <line x1="7" y1="9" x2="17" y2="9" stroke="rgba(212,175,55,0.6)" strokeWidth="0.9" strokeLinecap="round"/>
      <line x1="7" y1="12" x2="14" y2="12" stroke="rgba(212,175,55,0.4)" strokeWidth="0.9" strokeLinecap="round"/>
      <line x1="7" y1="15" x2="11" y2="15" stroke="rgba(212,175,55,0.3)" strokeWidth="0.9" strokeLinecap="round"/>
    </svg>
  ),
  ({ size=18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M4 14 C4 11 7 8 12 8 C17 8 20 11 20 14 C20 17 17 20 12 20 C7 20 4 17 4 14Z" stroke="rgba(0,191,255,0.7)" strokeWidth="1.2"/>
      <circle cx="12" cy="14" r="2.5" stroke="#00BFFF" strokeWidth="1"/>
      <line x1="12" y1="4" x2="12" y2="7" stroke="#00BFFF" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  ),
  ({ size=18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <polyline points="3,18 7,12 11,14 15,8 20,5" stroke="rgba(0,191,255,0.8)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="3" y1="20" x2="21" y2="20" stroke="rgba(0,191,255,0.3)" strokeWidth="0.8"/>
      <circle cx="20" cy="5" r="2" fill="#00BFFF"/>
    </svg>
  ),
];

const signalLabels = [
  "Sentiment Analysis","Whale Activity","Rick Velesity",
  "Consultation Analysis","Whale Activity","Rick Velesity",
];

/* ── Main Component ── */
export default function AboutPreview() {
  const rootRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!rootRef.current) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.08 }
    );
    obs.observe(rootRef.current);
    return () => obs.disconnect();
  }, []);

  const feeds = [
    { name:"Risk Volatility",  date:"Mar 17:30, 2556", price:"11.94", vol:"-239.50%", up:false },
    { name:"Whale Activity",   date:"May 17, 2023",    price:"15.95", vol:"-819.50%", up:false },
    { name:"Sortincon",        date:"Nov 125, 2023",   price:"16.09", vol:"+15.99%",  up:true  },
    { name:"Woock Cheage",     date:"May 9-27, 2006",  price:"13.60", vol:"-203.36%", up:false },
    { name:"Woolls Colection", date:"Mar 1:15, 2029",  price:"23.50", vol:"-179.59%", up:false },
  ];

  return (
    <section ref={rootRef} className={`ab2-section ${visible ? "is-on" : ""}`}>
      <div aria-hidden className="ab2-orb ab2-orb-1" />
      <div aria-hidden className="ab2-orb ab2-orb-2" />
      <div aria-hidden className="ab2-grid" />

      <div className="ab2-inner">
        <div className="ab2-layout">

          {/* ── LEFT TEXT ── */}
          <div className="ab2-left">
            <h2 className="ab2-h2"
              style={{ animation: visible ? "ab2FadeUp .9s .1s ease both" : "none", opacity: visible ? undefined : 0 }}>
              A New Approach to{" "}
              <br /><em className="ab2-h2-gold">Private Portfolio</em>
              <br />Intelligence
            </h2>

            <p className="ab2-intro"
              style={{ animation: visible ? "ab2FadeUp .8s .25s ease both" : "none", opacity: visible ? undefined : 0 }}>
              Explore our specialized intelligence solutions and sector analyses.
              We provide depth across multiple asset classes with real-time on-chain
              and off-chain data feeds.
            </p>

            <p className="ab2-body"
              style={{ animation: visible ? "ab2FadeUp .8s .38s ease both" : "none", opacity: visible ? undefined : 0 }}>
              Modern financial markets demand{" "}
              <em className="ab2-em">speed</em>,{" "}
              <em className="ab2-em">discipline</em>, and{" "}
              <em className="ab2-em">analytical depth</em>.
            </p>

            <p className="ab2-body"
              style={{ animation: visible ? "ab2FadeUp .8s .5s ease both" : "none", opacity: visible ? undefined : 0 }}>
              MetaSynexa Capital was created to build a more structured and
              intelligence-driven model for capital participation by combining
              professional market expertise with advanced AI-supported market intelligence.
            </p>

            <p className="ab2-body ab2-body-dim"
              style={{ animation: visible ? "ab2FadeUp .8s .62s ease both" : "none", opacity: visible ? undefined : 0 }}>
              Unlike traditional models, our framework focuses on{" "}
              <span className="ab2-strong">disciplined market participation</span>,{" "}
              <span className="ab2-strong">strategic capital deployment</span>, and{" "}
              <span className="ab2-strong">risk-governed portfolio operations</span>.
            </p>
          </div>

          {/* ── RIGHT DASHBOARD ── */}
          <div className="ab2-right"
            style={{ animation: visible ? "ab2FadeUp 1s .35s ease both" : "none", opacity: visible ? undefined : 0 }}>

            {/* Philosophy card — top */}
            <div className="ab2-philo-card">
              <span aria-hidden className="ab2-philo-hairline" />
              <span aria-hidden className="ab2-philo-quote">&ldquo;</span>

              <div className="ab2-philo-head">
                <div className="ab2-philo-icon">
                  <span aria-hidden className="ab2-philo-ring" />
                  <div className="ab2-philo-disc"><ShieldIcon on={visible} /></div>
                </div>
                <span className="ab2-philo-label">OUR PHILOSOPHY</span>
              </div>

              <p className="ab2-philo-sub">Our philosophy remains simple</p>
              <h3 className="ab2-philo-l1"><em className="ab2-em-strong">Protect capital</em> first.</h3>
              <h3 className="ab2-philo-l2">Pursue <em className="ab2-em-grad">opportunity</em> second.</h3>

              <div className="ab2-foot-rule" />
              <p className="ab2-foot-attrib">— MetaSynexa Capital</p>

              <span className="ab2-philo-corner tl" /><span className="ab2-philo-corner tr" />
              <span className="ab2-philo-corner bl" /><span className="ab2-philo-corner br" />
            </div>

            {/* Row 2: Performance chart + Feeds */}
            <div className="ab2-row2">
              {/* Chart panel */}
              <div className="ab2-panel ab2-chart-panel">
                <div className="ab2-panel-title">Simulated Strategy Performance vs. Index</div>
                <PerformanceChart visible={visible} />
              </div>

              {/* Feeds panel */}
              <div className="ab2-panel ab2-feeds-panel">
                <div className="ab2-feeds-header">
                  <span>Feeds</span>
                  <span>NewPrice</span>
                  <span>Volume</span>
                </div>
                <div className="ab2-feeds-rows">
                  {feeds.map((f, i) => (
                    <div key={i} className="ab2-feed-row"
                      style={{ opacity: visible ? 1 : 0, transition: `opacity 0.5s ease ${0.8 + i*0.1}s` }}>
                      <div className="ab2-feed-left">
                        <span className="ab2-feed-name">{f.name}</span>
                        <span className="ab2-feed-date">{f.date}</span>
                      </div>
                      <Sparkline up={f.up} color={f.up ? "#D4AF37" : "rgba(255,80,80,0.8)"} />
                      <div className="ab2-feed-right">
                        <span className="ab2-feed-price">{f.price}</span>
                        <span className={`ab2-feed-vol ${f.up ? "up" : "down"}`}>{f.vol}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 3: Sectoral + Signals */}
            <div className="ab2-row3">
              {/* Sectoral panel */}
              <div className="ab2-panel ab2-sect-panel">
                <div className="ab2-panel-title">Sectoral Exposure Analysis</div>
                <div className="ab2-sect-legend">
                  <span><span className="ab2-leg-sq" style={{background:"#D4AF37"}} />Sectoral Exposure</span>
                  <span><span className="ab2-leg-sq" style={{background:"rgba(0,191,255,0.7)"}} />Sector</span>
                  <span><span className="ab2-leg-sq" style={{background:"rgba(212,175,55,0.4)"}} />Sheral</span>
                  <span style={{marginLeft:8}}><span className="ab2-leg-sq" style={{background:"rgba(0,191,255,0.4)"}} />Ohaeltas</span>
                </div>
                <div className="ab2-sect-charts">
                  <div style={{ flex:1, minWidth:0 }}>
                    <SectoralChart visible={visible} />
                  </div>
                  <DonutChart visible={visible} />
                </div>
              </div>

              {/* Key Intelligence Signals */}
              <div className="ab2-panel ab2-signals-panel">
                <div className="ab2-panel-title">Key Intelligence Signals</div>
                <div className="ab2-signals-grid">
                  {signalLabels.map((label, i) => {
                    const Icon = SignalIcons[i];
                    return (
                      <div key={i} className="ab2-signal-card"
                        style={{ opacity: visible ? 1 : 0, transition: `opacity 0.4s ease ${1 + i*0.1}s` }}>
                        <span className="ab2-signal-plus">+</span>
                        <div className="ab2-signal-icon"><Icon /></div>
                        <span className="ab2-signal-label">{label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&display=swap');
        @property --ab2-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

        @keyframes ab2FadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes ab2Spin   { to{--ab2-a:360deg} }
        @keyframes ab2Pulse  { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.45;transform:scale(.85)} }
        @keyframes ab2GridPan{ 0%{background-position:0 0,0 0} 100%{background-position:80px 80px,80px 80px} }
        @keyframes ab2FloatQ { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }

        .ab2-section {
          position:relative; width:100%; overflow:hidden;
          padding: clamp(2rem,4vw,3.5rem) clamp(1.25rem,4vw,3.5rem);
          background: linear-gradient(160deg,#020B1E 0%,#061325 45%,#020B1E 100%);
          font-family:'Outfit',sans-serif;
        }

        .ab2-orb { position:absolute; border-radius:50%; pointer-events:none; z-index:0; filter:blur(10px); }
        .ab2-orb-1 { top:10%; right:-8%; width:560px; height:560px;
          background:radial-gradient(circle,rgba(212,175,55,.12) 0%,transparent 70%); }
        .ab2-orb-2 { bottom:-8%; left:-8%; width:480px; height:480px;
          background:radial-gradient(circle,rgba(212,175,55,.08) 0%,transparent 68%); }
        .ab2-grid {
          position:absolute; inset:0; pointer-events:none; z-index:0;
          background-image:
            linear-gradient(rgba(212,175,55,.035) 1px,transparent 1px),
            linear-gradient(90deg,rgba(0,191,255,.025) 1px,transparent 1px);
          background-size:80px 80px;
          mask-image:radial-gradient(ellipse at center,black 35%,transparent 88%);
          -webkit-mask-image:radial-gradient(ellipse at center,black 35%,transparent 88%);
          animation:ab2GridPan 28s linear infinite;
        }

        .ab2-inner { position:relative; z-index:2; max-width:1400px; margin:0 auto; }

        .ab2-layout {
          display:grid; gap:3rem; align-items:start;
          grid-template-columns:1fr;
        }
        @media(min-width:1024px){ .ab2-layout { grid-template-columns:1fr 1.1fr; gap:4rem; } }

        /* ── LEFT ── */
        .ab2-h2 {
          font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(2.2rem,4.5vw,3.8rem); color:#eee8d8;
          line-height:1.08; letter-spacing:-.01em; margin-bottom:1.75rem;
        }
        .ab2-h2-gold { font-style:italic; color:#c9a84c; display:block; }
        .ab2-intro {
          font-family:'Cormorant Garamond',serif; font-size:clamp(1.3rem,1.4vw,1.12rem);
          line-height:1.75; color:rgba(220,235,250,.75); margin-bottom:1.25rem;
        }
        .ab2-body {
          font-family:'Cormorant Garamond',serif; font-size:clamp(1.3rem,1.4vw,1.12rem);
          line-height:1.8; color:rgba(220,235,250,.58); margin-bottom:1rem;
        }
        .ab2-body-dim { color:rgba(220,235,250,.46); }
        .ab2-em { color:#c9a84c; font-style:italic; }
        .ab2-strong { color:rgba(212,175,55,.82); }

        /* ── RIGHT DASHBOARD ── */
        .ab2-right { display:flex; flex-direction:column; gap:10px; }

        /* Philosophy card */
        .ab2-philo-card {
          position:relative; padding:1.25rem 1.5rem; border-radius:8px; overflow:hidden;
          background:linear-gradient(160deg,rgba(6,19,37,.72),rgba(2,11,30,.85));
          border:1px solid rgba(212,175,55,.28);
          backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px);
          box-shadow:0 16px 40px rgba(2,11,30,.55),inset 0 1px 0 rgba(255,255,255,.03);
        }
        .ab2-philo-hairline { position:absolute; top:0; left:20px; right:20px; height:1px;
          background:linear-gradient(90deg,transparent,rgba(212,175,55,.7),rgba(0,191,255,.5),transparent); }
        .ab2-philo-quote {
          position:absolute; top:2px; right:14px;
          font-family:'Playfair Display',serif; font-size:5rem; line-height:1;
          color:rgba(212,175,55,.1); pointer-events:none;
          animation:ab2FloatQ 5s ease-in-out infinite;
        }
        .ab2-philo-head { display:flex; align-items:center; gap:10px; margin-bottom:.75rem; }
        .ab2-philo-icon { position:relative; width:34px; height:34px; flex-shrink:0; }
        .ab2-philo-ring {
          position:absolute; inset:-2px; border-radius:50%;
          background:conic-gradient(from var(--ab2-a), transparent 0deg, rgba(212,175,55,.85) 60deg,
            rgba(244,197,66,.95) 90deg, rgba(0,191,255,.6) 150deg, transparent 220deg);
          animation:ab2Spin 5s linear infinite;
          mask:radial-gradient(circle,transparent 58%,black 60%);
          -webkit-mask:radial-gradient(circle,transparent 58%,black 60%);
        }
        .ab2-philo-disc {
          position:relative; width:34px; height:34px; border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          background:linear-gradient(160deg,rgba(6,19,37,.9),rgba(2,11,30,.96));
          border:1px solid rgba(212,175,55,.4);
        }
        .ab2-philo-label { font-family:'Cinzel',serif; font-size:.6rem; font-weight:600;
          letter-spacing:.28em; color:rgba(201,168,76,.88); text-transform:uppercase; }
        .ab2-philo-sub { font-family:'Cormorant Garamond',serif; font-size:.9rem; font-style:italic;
          color:rgba(240,234,216,.5); margin-bottom:.6rem; }
        .ab2-philo-l1 { font-family:'Playfair Display',serif; font-size:clamp(1.1rem,1.8vw,1.4rem);
          font-weight:700; color:#f0ead8; margin-bottom:.3rem; line-height:1.2; }
        .ab2-philo-l2 { font-family:'Playfair Display',serif; font-size:clamp(1.1rem,1.8vw,1.4rem);
          font-weight:400; color:rgba(240,234,216,.75); margin-bottom:.9rem; line-height:1.2; }
        .ab2-em-strong { font-style:italic; color:#c9a84c; }
        .ab2-em-grad {
          font-style:italic;
          background:linear-gradient(135deg,#D4AF37,#F4C542,#D4AF37);
          -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent;
        }
        .ab2-foot-rule { height:1px; margin-bottom:.6rem;
          background:linear-gradient(90deg,transparent,rgba(212,175,55,.4),rgba(0,191,255,.3),transparent); }
        .ab2-foot-attrib { font-family:'Cinzel',serif; font-size:.58rem; letter-spacing:.3em;
          text-transform:uppercase; color:rgba(201,168,76,.65); }
        .ab2-philo-corner { position:absolute; width:12px; height:12px; border-style:solid; border-width:0;
          border-color:rgba(212,175,55,.5); }
        .ab2-philo-corner.tl { top:8px; left:8px; border-top-width:1px; border-left-width:1px; }
        .ab2-philo-corner.tr { top:8px; right:8px; border-top-width:1px; border-right-width:1px; }
        .ab2-philo-corner.bl { bottom:8px; left:8px; border-bottom-width:1px; border-left-width:1px; }
        .ab2-philo-corner.br { bottom:8px; right:8px; border-bottom-width:1px; border-right-width:1px; }

        /* Shared panel */
        .ab2-panel {
          background:linear-gradient(160deg,rgba(4,18,40,.72),rgba(2,8,20,.82));
          border:1px solid rgba(0,191,255,.14);
          border-radius:8px; padding:.9rem 1rem; overflow:hidden;
          box-shadow:0 12px 32px rgba(2,8,20,.5);
        }
        .ab2-panel-title {
          font-family:'Cinzel',serif; font-size:.62rem; font-weight:600;
          letter-spacing:.2em; color:rgba(220,240,255,.65); text-transform:uppercase;
          margin-bottom:.7rem;
        }

        /* Row 2 */
        .ab2-row2 { display:grid; grid-template-columns:1.4fr 1fr; gap:10px; }

        /* Chart internals */
        .ab2-chart-inner { font-size:0; }
        .ab2-chart-tabs { display:flex; align-items:center; gap:6px; margin-bottom:.5rem; flex-wrap:wrap; }
        .ab2-tab {
          background:transparent; border:1px solid rgba(255,255,255,.08); border-radius:3px;
          color:rgba(180,200,220,.55); font-size:.6rem; padding:2px 6px; cursor:pointer;
          font-family:'Cinzel',serif; letter-spacing:.1em;
          transition:all .2s ease;
        }
        .ab2-tab-active { background:rgba(212,175,55,.2); border-color:rgba(212,175,55,.4); color:#D4AF37; }
        .ab2-tab-legend { display:flex; align-items:center; gap:4px; font-size:.58rem;
          color:rgba(180,200,220,.5); font-family:monospace; margin-left:auto; white-space:nowrap; }
        .ab2-leg-dot { display:inline-block; width:6px; height:6px; border-radius:50%; }

        .ab2-chart-ylabels { display:flex; flex-direction:column; justify-content:space-between;
          height:130px; padding-right:4px; }
        .ab2-chart-ylabels span { font-size:.58rem; color:rgba(180,200,220,.4); font-family:monospace; line-height:1; }
        .ab2-chart-xlabels { display:flex; justify-content:space-between;
          padding-top:3px; }
        .ab2-chart-xlabels span { font-size:.58rem; color:rgba(180,200,220,.4); font-family:monospace; }

        /* Feeds */
        .ab2-feeds-header { display:grid; grid-template-columns:1fr auto auto;
          gap:6px; font-size:.58rem; color:rgba(180,200,220,.45);
          font-family:monospace; margin-bottom:.5rem; padding-bottom:.4rem;
          border-bottom:1px solid rgba(255,255,255,.05); }
        .ab2-feeds-rows { display:flex; flex-direction:column; gap:6px; }
        .ab2-feed-row { display:flex; align-items:center; gap:6px; padding:4px 0;
          border-bottom:1px solid rgba(255,255,255,.03); }
        .ab2-feed-left { flex:1; min-width:0; }
        .ab2-feed-name { display:block; font-size:.62rem; color:rgba(220,235,255,.7);
          font-family:'Cinzel',serif; letter-spacing:.05em; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .ab2-feed-date { display:block; font-size:.52rem; color:rgba(180,200,220,.35); font-family:monospace; }
        .ab2-feed-right { text-align:right; flex-shrink:0; }
        .ab2-feed-price { display:block; font-size:.65rem; color:#c9a84c; font-family:monospace; font-weight:600; }
        .ab2-feed-vol { display:block; font-size:.52rem; font-family:monospace; }
        .ab2-feed-vol.up { color:rgba(80,220,120,.8); }
        .ab2-feed-vol.down { color:rgba(255,80,80,.75); }

        /* Row 3 */
        .ab2-row3 { display:grid; grid-template-columns:1.1fr 1fr; gap:10px; }

        /* Sectoral */
        .ab2-sect-legend { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:.6rem; }
        .ab2-sect-legend span { display:flex; align-items:center; gap:3px; font-size:.55rem;
          color:rgba(180,200,220,.5); font-family:monospace; }
        .ab2-leg-sq { display:inline-block; width:7px; height:7px; border-radius:1px; }
        .ab2-sect-charts { display:flex; align-items:center; gap:8px; }

        /* Signals */
        .ab2-signals-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }
        .ab2-signal-card {
          position:relative; padding:8px 6px 7px;
          background:rgba(3,12,30,.6); border:1px solid rgba(212,175,55,.12);
          border-radius:6px; display:flex; flex-direction:column; align-items:center; gap:4px;
          transition:border-color .3s ease, box-shadow .3s ease;
          cursor:default;
        }
        .ab2-signal-card:hover {
          border-color:rgba(212,175,55,.35);
          box-shadow:0 0 14px rgba(212,175,55,.12);
        }
        .ab2-signal-plus {
          position:absolute; top:4px; right:6px;
          font-size:.65rem; color:rgba(212,175,55,.45); line-height:1;
        }
        .ab2-signal-icon { display:flex; align-items:center; justify-content:center; }
        .ab2-signal-label {
          font-family:'Cinzel',serif; font-size:.48rem; letter-spacing:.08em;
          color:rgba(200,220,240,.5); text-align:center; text-transform:uppercase; line-height:1.3;
        }
      `}</style>
    </section>
  );
}