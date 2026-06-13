// import { useEffect, useRef, useState } from "react";

// /* ── Animated SVG icons (stroke draw on mount) ── */
// const IconLocation = ({ on }) => (
//   <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
//     <defs>
//       <linearGradient id="tp-grad-1" x1="0" y1="0" x2="1" y2="1">
//         <stop offset="0%" stopColor="#F4C542" />
//         <stop offset="100%" stopColor="#D4AF37" />
//       </linearGradient>
//     </defs>
//     {/* globe latitudes */}
//     <circle cx="32" cy="32" r="20" stroke="url(#tp-grad-1)" strokeWidth="1.4"
//       strokeDasharray="130" strokeDashoffset={on ? 0 : 130}
//       style={{ transition: "stroke-dashoffset 1.1s ease .2s" }} />
//     <ellipse cx="32" cy="32" rx="20" ry="8" stroke="rgba(0,191,255,0.6)" strokeWidth="1.1"
//       strokeDasharray="100" strokeDashoffset={on ? 0 : 100}
//       style={{ transition: "stroke-dashoffset 1s ease .5s" }} />
//     <line x1="12" y1="32" x2="52" y2="32" stroke="rgba(212,175,55,0.4)" strokeWidth="1"
//       strokeDasharray="40" strokeDashoffset={on ? 0 : 40}
//       style={{ transition: "stroke-dashoffset .7s ease .8s" }} />
//     {/* India pin */}
//     <circle cx="38" cy="30" r="2.5" fill="#F4C542" opacity={on ? 1 : 0}
//       style={{ transition: "opacity .5s ease 1.05s", filter: "drop-shadow(0 0 4px #F4C542)" }}>
//       <animate attributeName="opacity" values="1;.4;1" dur="2s" repeatCount="indefinite" />
//     </circle>
//     {/* Dubai pin */}
//     <circle cx="28" cy="28" r="2.5" fill="#00BFFF" opacity={on ? 1 : 0}
//       style={{ transition: "opacity .5s ease 1.25s", filter: "drop-shadow(0 0 4px #00BFFF)" }}>
//       <animate attributeName="opacity" values="1;.4;1" dur="2s" begin=".5s" repeatCount="indefinite" />
//     </circle>
//   </svg>
// );

// const IconAI = ({ on }) => (
//   <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
//     <defs>
//       <linearGradient id="tp-grad-2" x1="0" y1="0" x2="1" y2="1">
//         <stop offset="0%" stopColor="#F4C542" />
//         <stop offset="100%" stopColor="#D4AF37" />
//       </linearGradient>
//     </defs>
//     {/* outer hex */}
//     {/* <path d="M32 6 L52 18 L52 42 L32 54 L12 42 L12 18 Z" stroke="url(#tp-grad-2)" strokeWidth="1.4"
//       strokeDasharray="160" strokeDashoffset={on ? 0 : 160}
//       style={{ transition: "stroke-dashoffset 1.2s ease .2s" }} /> */}
//     {/* circuit lines */}
//     <line x1="32" y1="14" x2="32" y2="24" stroke="rgba(0,191,255,0.7)" strokeWidth="1.2"
//       strokeDasharray="10" strokeDashoffset={on ? 0 : 10}
//       style={{ transition: "stroke-dashoffset .5s ease 1s" }} />
//     <line x1="20" y1="32" x2="26" y2="32" stroke="rgba(0,191,255,0.7)" strokeWidth="1.2"
//       strokeDasharray="6" strokeDashoffset={on ? 0 : 6}
//       style={{ transition: "stroke-dashoffset .4s ease 1.1s" }} />
//     {/* <line x1="44" y1="32" x2="38" y2="32" stroke="rgba(0,191,255,0.7)" strokeWidth="1.2"
//       strokeDasharray="6" strokeDashoffset={on ? 0 : 6}
//       style={{ transition: "stroke-dashoffset .4s ease 1.2s" }} /> */}
//     {/* center core */}
//     <circle cx="32" cy="32" r="7" stroke="url(#tp-grad-2)" strokeWidth="1.4" fill="rgba(212,175,55,0.1)"
//       strokeDasharray="44" strokeDashoffset={on ? 0 : 44}
//       style={{ transition: "stroke-dashoffset .7s ease 1.3s" }} />
//     <circle cx="32" cy="32" r="2" fill="#F4C542" opacity={on ? 1 : 0}
//       style={{ transition: "opacity .4s ease 1.6s" }}>
//       <animate attributeName="r" values="2;3;2" dur="1.8s" repeatCount="indefinite" />
//     </circle>
//   </svg>
// );

// const IconMembers = ({ on }) => (
//   <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
//     <defs>
//       <linearGradient id="tp-grad-3" x1="0" y1="0" x2="1" y2="1">
//         <stop offset="0%" stopColor="#F4C542" />
//         <stop offset="100%" stopColor="#D4AF37" />
//       </linearGradient>
//     </defs>
//     {/* shield */}
//     {/* <path d="M32 6 L52 14 V32 C52 44 42 52 32 56 C22 52 12 44 12 32 V14 Z" stroke="url(#tp-grad-3)" strokeWidth="1.4"
//       strokeDasharray="140" strokeDashoffset={on ? 0 : 140}
//       style={{ transition: "stroke-dashoffset 1.2s ease .2s" }} /> */}
//     {/* inner star */}
//     <path d="M32 20 L35 28 L43 28 L37 33 L39 41 L32 36 L25 41 L27 33 L21 28 L29 28 Z"
//       fill="rgba(244,197,66,0.15)" stroke="url(#tp-grad-3)" strokeWidth="1.2"
//       strokeDasharray="90" strokeDashoffset={on ? 0 : 90}
//       style={{ transition: "stroke-dashoffset 1s ease 1s" }} />
//     {/* sparkle */}
//     <circle cx="32" cy="32" r="2" fill="#00BFFF" opacity={on ? 1 : 0}
//       style={{ transition: "opacity .5s ease 1.5s", filter: "drop-shadow(0 0 4px #00BFFF)" }}>
//       <animate attributeName="opacity" values="1;.3;1" dur="2s" repeatCount="indefinite" />
//     </circle>
//   </svg>
// );

// /* ── Card with 3D tilt + spotlight ── */
// function InfoCard({ idx, label, value, value2, icon: IconComp, visible, delay }) {
//   const ref = useRef(null);
//   const [hover, setHover] = useState(false);

//   const onMove = (e) => {
//     const el = ref.current;
//     if (!el) return;
//     const r = el.getBoundingClientRect();
//     const x = (e.clientX - r.left) / r.width;
//     const y = (e.clientY - r.top) / r.height;
//     const rx = (0.5 - y) * 7;
//     const ry = (x - 0.5) * 9;
//     el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
//     el.style.setProperty("--tpmx", `${x * 100}%`);
//     el.style.setProperty("--tpmy", `${y * 100}%`);
//   };
//   const onLeave = () => {
//     const el = ref.current;
//     if (el) el.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
//     setHover(false);
//   };

//   return (
//     <div
//       ref={ref}
//       className="tp-card"
//       onMouseEnter={() => setHover(true)}
//       onMouseMove={onMove}
//       onMouseLeave={onLeave}
//       style={{
//         animation: visible ? `tpFadeUp .9s ${delay}s ease both` : "none",
//         opacity: visible ? undefined : 0,
//       }}
//     >
//       <span aria-hidden className="tp-spot" />
//       <span aria-hidden className="tp-corner tl" />
//       <span aria-hidden className="tp-corner tr" />
//       <span aria-hidden className="tp-corner bl" />
//       <span aria-hidden className="tp-corner br" />

//       <span aria-hidden className="tp-num">{String(idx).padStart(2, "0")}</span>

//       <div className="tp-icon-wrap">
//         <span aria-hidden className="tp-ring" />
//         <span aria-hidden className="tp-ring-pulse" />
//         <div className="tp-icon-disc">
//           <IconComp on={visible} />
//         </div>
//       </div>

//       <span className="tp-label">{label}</span>
//       <div className="tp-value">{value}</div>
//       <div className="tp-value2">{value2}</div>

//       <span aria-hidden className={`tp-sweep ${hover ? "on" : ""}`} />
//     </div>
//   );
// }

// export default function TrustPositioning() {
//   const rootRef = useRef(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     if (!rootRef.current) return;
//     const obs = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setVisible(true);
//           obs.disconnect();
//         }
//       },
//       { threshold: 0.12 }
//     );
//     obs.observe(rootRef.current);
//     return () => obs.disconnect();
//   }, []);

//   const cards = [
//     { label: "Operational Presence", value: "India", value2: "Dubai", icon: IconLocation },
//     { label: "Digital Intelligence Layer", value: "AI Research &", value2: "Market Analytics Infrastructure", icon: IconAI },
//     { label: "Framework Capacity", value: "Limited to 500", value2: "Selected Capital Members", icon: IconMembers },
//   ];

//   return (
//     <section ref={rootRef} className={`tp-section ${visible ? "is-on" : ""}`}>
//       <div aria-hidden className="tp-orb tp-orb-1" />
//       <div aria-hidden className="tp-orb tp-orb-2" />
//       <div aria-hidden className="tp-grid" />

  

//       {/* Vault dial seals — institutional / governance accents */}
//       <svg aria-hidden className="tp-seal tp-seal-tr" viewBox="0 0 120 120" fill="none">
//         <circle cx="60" cy="60" r="56" stroke="rgba(212,175,55,0.32)" strokeWidth="0.8" strokeDasharray="2 5" />
//         <circle cx="60" cy="60" r="44" stroke="rgba(0,191,255,0.22)" strokeWidth="0.8" />
//         <circle cx="60" cy="60" r="30" stroke="rgba(212,175,55,0.28)" strokeWidth="0.8" strokeDasharray="1 3" />
//         <circle cx="60" cy="60" r="18" stroke="rgba(244,197,66,0.4)" strokeWidth="0.7" />
//         {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
//           <line key={a} x1="60" y1="6" x2="60" y2={a % 90 === 0 ? "16" : "12"}
//             stroke="rgba(244,197,66,0.45)" strokeWidth={a % 90 === 0 ? "1.2" : "0.7"}
//             transform={`rotate(${a} 60 60)`} />
//         ))}
//         <circle cx="60" cy="60" r="3" fill="rgba(244,197,66,0.7)" />
//       </svg>

//       <svg aria-hidden className="tp-seal tp-seal-bl" viewBox="0 0 120 120" fill="none">
//         <circle cx="60" cy="60" r="56" stroke="rgba(0,191,255,0.28)" strokeWidth="0.8" strokeDasharray="3 4" />
//         <circle cx="60" cy="60" r="42" stroke="rgba(212,175,55,0.24)" strokeWidth="0.8" />
//         <circle cx="60" cy="60" r="26" stroke="rgba(0,191,255,0.2)" strokeWidth="0.8" strokeDasharray="1 2" />
//         {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
//           <line key={a} x1="60" y1="8" x2="60" y2="18"
//             stroke="rgba(0,191,255,0.5)" strokeWidth="1"
//             transform={`rotate(${a} 60 60)`} />
//         ))}
//         <circle cx="60" cy="60" r="2.5" fill="rgba(0,191,255,0.65)" />
//       </svg>

//       <div className="tp-inner">
//         {/* Eyebrow */}
//         <div className="tp-eyebrow"
//           style={{ animation: visible ? "tpFadeUp .8s ease both" : "none", opacity: visible ? 1 : 0 }}>
//           <span className="tp-eb-line" />
//           <span className="tp-eb-text">TRUST POSITIONING</span>
//           <span className="tp-eb-dot" />
//           <span className="tp-eb-line tp-eb-line-r" />
//         </div>

//         {/* Heading */}
//         <h2 className="tp-h2"
//           style={{ animation: visible ? "tpFadeUp .9s .15s ease both" : "none", opacity: visible ? undefined : 0 }}>
//           Built on <em>Strategy.</em> Driven by <em>Intelligence.</em>
//           <br />Governed by <em className="tp-h2-grad">Discipline.</em>
//         </h2>

//         {/* Rule */}
//         <div className="tp-rule" style={{ width: visible ? 140 : 0 }} />

//         {/* Body */}
//         <p className="tp-body tp-body-1"
//           style={{ animation: visible ? "tpFadeUp .8s .35s ease both" : "none", opacity: visible ? undefined : 0 }}>
//           MetaSynexa Capital has been designed as a private financial ecosystem where
//           strategic execution, capital discipline, and intelligent market analysis work
//           together to create a structured capital participation framework.
//         </p>
//         <p className="tp-body tp-body-2"
//           style={{ animation: visible ? "tpFadeUp .8s .5s ease both" : "none", opacity: visible ? undefined : 0 }}>
//           Our operational infrastructure combines physical trading expertise with advanced
//           digital intelligence systems to support market efficiency, disciplined portfolio
//           execution, and controlled growth participation.
//         </p>

//         {/* Rail */}
//         <div className="tp-rail-wrap">
//           <span aria-hidden className="tp-rail" style={{ width: visible ? "78%" : 0 }} />
//           {[0, 1, 2].map((i) => (
//             <span key={i} aria-hidden className="tp-rail-node"
//               style={{ left: `${15 + i * 35}%`, opacity: visible ? 1 : 0, transitionDelay: `${0.6 + i * 0.15}s` }} />
//           ))}
//         </div>

//         {/* Cards */}
//         <div className="tp-cards">
//           {cards.map((c, i) => (
//             <InfoCard key={c.label} idx={i + 1} {...c} visible={visible} delay={0.55 + i * 0.16} />
//           ))}
//         </div>
//       </div>

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&display=swap');
//         @property --tp-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

//         @keyframes tpFadeUp { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
//         @keyframes tpPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.45;transform:scale(.85)} }
//         @keyframes tpSpin { to { --tp-a: 360deg; } }
//         @keyframes tpRing { 0%,100%{transform:scale(1);opacity:.55} 50%{transform:scale(1.12);opacity:.2} }
//         @keyframes tpGridPan { 0%{background-position:0 0,0 0} 100%{background-position:80px 80px,80px 80px} }
//         @keyframes tpSonar { 0% { transform: translate(-50%, -50%) scale(.3); opacity: .85; } 100% { transform: translate(-50%, -50%) scale(9); opacity: 0; } }
//         @keyframes tpSealRot { to { transform: rotate(360deg); } }
//         @keyframes tpShieldFloat { 0%,100% { transform: translate(-50%, -50%) translateY(0); } 50% { transform: translate(-50%, -50%) translateY(-8px); } }
//         @keyframes tpShieldGlow { 0%,100% { filter: drop-shadow(0 0 24px rgba(244,197,66,.08)); } 50% { filter: drop-shadow(0 0 36px rgba(0,191,255,.12)); } }

//         .tp-section {
//           position: relative; width: 100%;
//           padding: clamp(5rem,10vw,8rem) clamp(1.25rem,5vw,4rem);
//           background: linear-gradient(180deg,#061325 0%,#020B1E 50%,#000814 100%);
//           overflow: hidden;
//           font-family: 'Outfit', sans-serif;
//         }
//         .tp-orb { position:absolute; border-radius:50%; pointer-events:none; z-index:0; filter:blur(8px); }
//         .tp-orb-1 { top:-12%; left:-8%; width:520px; height:520px; background:radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 72%); }
//         .tp-orb-2 { bottom:-15%; right:-10%; width:560px; height:560px; background:radial-gradient(circle, rgba(0,191,255,0.14) 0%, transparent 70%); }
//         .tp-grid {
//           position:absolute; inset:0; pointer-events:none; z-index:0;
//           background-image:
//             linear-gradient(rgba(212,175,55,0.035) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(0,191,255,0.025) 1px, transparent 1px);
//           background-size: 80px 80px;
//           mask-image: radial-gradient(ellipse at center, black 35%, transparent 88%);
//           -webkit-mask-image: radial-gradient(ellipse at center, black 35%, transparent 88%);
//           animation: tpGridPan 26s linear infinite;
//         }

//         /* HERALDIC SHIELD WATERMARK — centered behind heading */
//         .tp-shield {
//           position: absolute;
//           top: 42%; left: 50%;
//           width: clamp(380px, 52vw, 640px);
//           height: auto;
//           z-index: 1; pointer-events: none;
//           opacity: 0;
//           transform: translate(-50%, -50%);
//           transition: opacity 1.4s ease .5s;
//           animation: tpShieldFloat 9s ease-in-out infinite, tpShieldGlow 6s ease-in-out infinite;
//         }
//         .tp-section.is-on .tp-shield { opacity: .55; }
//         @media (max-width: 720px) {
//           .tp-shield { width: 300px; top: 38%; }
//           .tp-section.is-on .tp-shield { opacity: .35; }
//         }

//         /* SONAR / GUARDIAN RINGS — protective field */
//         .tp-sonar {
//           position: absolute; left: 50%; top: 22%;
//           width: 50px; height: 50px;
//           z-index: 1; pointer-events: none;
//           transform: translateX(-50%);
//         }
//         .tp-sonar span {
//           position: absolute; left: 50%; top: 50%;
//           width: 60px; height: 60px;
//           border-radius: 50%;
//           border: 1px solid rgba(244,197,66,.4);
//           opacity: 0;
//           animation: tpSonar 6s cubic-bezier(.4,0,.2,1) infinite;
//           transform: translate(-50%, -50%) scale(.3);
//         }
//         .tp-sonar span:nth-child(2) { animation-delay: 2s; border-color: rgba(0,191,255,.38); }
//         .tp-sonar span:nth-child(3) { animation-delay: 4s; border-color: rgba(168,85,247,.32); }
//         @media (max-width: 720px) { .tp-sonar { display: none; } }

//         /* VAULT DIAL SEALS — institutional trust marks */
//         .tp-seal {
//           position: absolute;
//           width: 130px; height: 130px;
//           z-index: 1; pointer-events: none;
//           opacity: 0;
//           transition: opacity 1.2s ease .8s;
//           animation: tpSealRot 60s linear infinite;
//         }
//         .tp-section.is-on .tp-seal { opacity: .55; }
//         .tp-seal-tr { top: 6%; right: 4%; }
//         .tp-seal-bl {
//           bottom: 6%; left: 4%;
//           width: 110px; height: 110px;
//           animation-direction: reverse;
//           animation-duration: 75s;
//         }
//         @media (max-width: 900px) { .tp-seal { display: none; } }

//         .tp-inner { position:relative; z-index:3; max-width:1200px; margin:0 auto; }

//         .tp-eyebrow { display:flex; align-items:center; justify-content:center; gap:12px; margin-bottom:1.75rem; }
//         .tp-eb-line { display:block; width:48px; height:1px; background:linear-gradient(90deg,transparent,#b8962c); }
//         .tp-eb-line-r { background:linear-gradient(90deg,#b8962c,transparent); }
//         .tp-eb-text { font-family:'Cinzel',serif; font-size:.7rem; font-weight:600; letter-spacing:.34em; color:#c9a84c; }
//         .tp-eb-dot { width:6px; height:6px; border-radius:50%; background:#F4C542;
//           box-shadow:0 0 10px rgba(244,197,66,.7),0 0 20px rgba(0,191,255,.25); animation: tpPulse 2.4s ease-in-out infinite; }

//         .tp-h2 {
//           text-align:center; font-family:'Playfair Display',Georgia,serif;
//           font-size:clamp(2rem,4.5vw,3.6rem); color:#f0ead8; line-height:1.12;
//           letter-spacing:-.005em; margin-bottom:2.5rem;
//         }
//         .tp-h2 em { font-style:italic; color:#c9a84c; }
//         .tp-h2 .tp-h2-grad {
//           background:linear-gradient(135deg,#D4AF37 0%,#F4C542 50%,#D4AF37 100%);
//           -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:transparent;
//         }
//         .tp-rule { height:1px; margin:0 auto 2.5rem;
//           background:linear-gradient(90deg,transparent,rgba(212,175,55,.7),rgba(0,191,255,.5),transparent);
//           transition: width 1s ease .35s; }

//         .tp-body {
//           font-family:'Cormorant Garamond',Georgia,serif; text-align:center;
//           font-size:clamp(1.02rem,1.55vw,1.18rem); line-height:1.8; font-weight:300;
//           max-width:780px; margin:0 auto 1.25rem;
//         }
//         .tp-body-1 { color:rgba(240,234,216,.62); }
//         .tp-body-2 { color:rgba(240,234,216,.5); margin-bottom:4rem; }

//         /* rail */
//         .tp-rail-wrap { position:relative; height:0; }
//         .tp-rail { position:absolute; top:80px; left:11%; height:1px;
//           background:linear-gradient(90deg, rgba(212,175,55,0) 0%, rgba(212,175,55,.5) 20%,
//             rgba(0,191,255,.5) 50%, rgba(212,175,55,.5) 80%, rgba(212,175,55,0) 100%);
//           transition: width 1.4s ease .35s; box-shadow:0 0 8px rgba(0,191,255,.18); }
//         .tp-rail-node { position:absolute; top:76px; width:9px; height:9px; border-radius:50%;
//           background:#F4C542; box-shadow:0 0 10px rgba(244,197,66,.7),0 0 20px rgba(212,175,55,.4);
//           transition: opacity .6s ease; }
//         @media (max-width: 900px) { .tp-rail-wrap { display:none; } }

//         .tp-cards { display:grid; gap:1.75rem; grid-template-columns:1fr; }
//         @media (min-width: 900px) { .tp-cards { grid-template-columns:repeat(3,1fr); } }

//         .tp-card {
//           position:relative; padding:2.25rem 1.75rem 1.75rem; border-radius:12px;
//           background:linear-gradient(160deg, rgba(6,19,37,.6) 0%, rgba(2,11,30,.78) 100%);
//           border:1px solid rgba(212,175,55,.24);
//           backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px);
//           box-shadow:0 18px 48px rgba(2,11,30,.55), inset 0 1px 0 rgba(240,234,216,.04);
//           transform:perspective(900px) rotateX(0) rotateY(0);
//           transition: transform .25s ease, border-color .35s ease, box-shadow .35s ease;
//           will-change: transform; overflow: hidden;
//         }
//         .tp-card:hover {
//           border-color:rgba(0,191,255,.55);
//           box-shadow:0 28px 70px rgba(2,11,30,.7), 0 0 32px rgba(0,191,255,.22),
//             0 0 22px rgba(212,175,55,.18), inset 0 1px 0 rgba(240,234,216,.05);
//         }
//         .tp-spot {
//           position:absolute; inset:0; pointer-events:none; opacity:0;
//           background:radial-gradient(360px circle at var(--tpmx,50%) var(--tpmy,50%), rgba(244,197,66,.1), transparent 60%);
//           transition: opacity .35s ease;
//         }
//         .tp-card:hover .tp-spot { opacity:1; }

//         .tp-corner {
//           position:absolute; width:18px; height:18px; border-style:solid; border-width:0;
//           border-color:rgba(212,175,55,.55); transition: border-color .35s ease;
//         }
//         .tp-corner.tl { top:12px; left:12px; border-top-width:1px; border-left-width:1px; }
//         .tp-corner.tr { top:12px; right:12px; border-top-width:1px; border-right-width:1px; }
//         .tp-corner.bl { bottom:12px; left:12px; border-bottom-width:1px; border-left-width:1px; }
//         .tp-corner.br { bottom:12px; right:12px; border-bottom-width:1px; border-right-width:1px; }
//         .tp-card:hover .tp-corner { border-color:rgba(0,191,255,.7); }

//         .tp-num {
//           position:absolute; top:14px; right:22px;
//           font-family:'Playfair Display',serif; font-style:italic; font-size:4.4rem; line-height:1;
//           color:transparent; -webkit-text-stroke:1px rgba(212,175,55,.22);
//           letter-spacing:-.02em; user-select:none; pointer-events:none;
//           transition: -webkit-text-stroke-color .4s ease;
//         }
//         .tp-card:hover .tp-num { -webkit-text-stroke-color:rgba(244,197,66,.5); }

//         .tp-icon-wrap { position:relative; width:70px; height:70px; margin-bottom:1.5rem; }
//         .tp-ring {
//           position:absolute; inset:-3px; border-radius:50%;
//           background:conic-gradient(from var(--tp-a),
//             transparent 0deg, rgba(212,175,55,.85) 60deg, rgba(244,197,66,.95) 90deg,
//             rgba(0,191,255,.6) 150deg, transparent 220deg);
//           animation: tpSpin 4s linear infinite;
//           mask: radial-gradient(circle, transparent 60%, black 62%);
//           -webkit-mask: radial-gradient(circle, transparent 60%, black 62%);
//         }
//         .tp-ring-pulse {
//           position:absolute; inset:0; border-radius:50%;
//           border:1px solid rgba(0,191,255,.35);
//           animation: tpRing 2.6s ease-in-out infinite;
//         }
//         .tp-icon-disc {
//           position:relative; width:70px; height:70px; border-radius:50%;
//           display:flex; align-items:center; justify-content:center;
//           background:
//             radial-gradient(circle at 35% 30%, rgba(244,197,66,.18), transparent 60%),
//             linear-gradient(160deg, rgba(6,19,37,.9), rgba(2,11,30,.95));
//           border:1px solid rgba(212,175,55,.45);
//           box-shadow: inset 0 0 18px rgba(212,175,55,.12), 0 0 20px rgba(0,191,255,.15);
//         }

//         .tp-label {
//           display:block; font-family:'Cinzel',serif; font-size:.7rem; font-weight:600;
//           letter-spacing:.24em; color:rgba(201,168,76,.85); text-transform:uppercase;
//           margin-bottom:1rem;
//         }
//         .tp-value {
//           font-family:'Playfair Display',Georgia,serif; font-size:clamp(1.35rem,2.1vw,1.6rem);
//           font-weight:600; color:#f0ead8; line-height:1.25; margin-bottom:.25rem;
//         }
//         .tp-value2 {
//           font-family:'Cormorant Garamond',Georgia,serif; font-size:1.05rem; font-style:italic;
//           color:rgba(240,234,216,.7);
//         }

//         .tp-sweep {
//           position:absolute; left:0; bottom:0; height:2px; width:0;
//           background:linear-gradient(90deg, rgba(212,175,55,.9), rgba(244,197,66,.95), rgba(0,191,255,.7));
//           box-shadow:0 0 14px rgba(0,191,255,.4);
//           transition: width .55s ease;
//         }
//         .tp-sweep.on { width:100%; }
//       `}</style>
//     </section>
//   );
// }
import { useEffect, useRef, useState } from "react";

/* ── Particle Network Canvas Background ── */
function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, particles, animId;
    const PARTICLE_COUNT = 72;
    const MAX_DIST = 160;

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };

    const mkParticle = () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 2.2 + 0.8,
      pulse: Math.random() * Math.PI * 2,
      bright: Math.random() > 0.85,
    });

    const init = () => {
      resize();
      particles = Array.from({ length: PARTICLE_COUNT }, mkParticle);
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const t = Date.now() * 0.001;

      // connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < MAX_DIST) {
            const op = (1 - d / MAX_DIST) * 0.25;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0,200,220,${op})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // nodes
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        p.pulse += 0.03;
        const pulse = Math.sin(p.pulse) * 0.4 + 0.6;

        if (p.bright) {
          // glowing node
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
          grad.addColorStop(0, `rgba(0,220,255,${0.9 * pulse})`);
          grad.addColorStop(1, "transparent");
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(120,240,255,${pulse})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0,180,210,${0.45 * pulse})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    init();
    draw();
    window.addEventListener("resize", () => { init(); });
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", init); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        pointerEvents: "none", zIndex: 0,
      }}
    />
  );
}

/* ── Blockchain Architecture Diagram (right side) ── */
function BlockchainDiagram({ visible }) {
  const nodes = [
    { x: 60, y: 15, w: 90, label: "Blockchain" },
    { x: 175, y: 15, w: 90, label: "Blockchain" },
    { x: 60, y: 75, w: 90, label: "Data Oracle" },
    { x: 175, y: 75, w: 90, label: "Liquidity Pool" },
    { x: 60, y: 135, w: 90, label: "Data Structure" },
    { x: 175, y: 135, w: 90, label: "Liquidity Pool" },
    { x: 60, y: 195, w: 90, label: "Liquidity Pool" },
    { x: 175, y: 195, w: 90, label: "Liquidity Pool" },
    { x: 60, y: 255, w: 90, label: "Data Structure" },
    { x: 175, y: 255, w: 90, label: "" },
  ];
  const smallBox = { x: 20, y: 195, w: 28, h: 18 };

  return (
    <div style={{
      position: "absolute", right: "2%", top: "6%",
      width: "280px", opacity: visible ? 0.55 : 0,
      transition: "opacity 1.4s ease 0.8s",
      pointerEvents: "none",
      zIndex: 2,
    }}>
      <svg viewBox="0 0 290 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Central big square */}
        <rect x="20" y="80" width="52" height="52" rx="2"
          stroke="rgba(0,191,255,0.4)" strokeWidth="0.8"
          fill="rgba(0,30,60,0.4)" />
        <rect x="25" y="100" width="18" height="10" rx="1"
          fill="rgba(0,191,255,0.15)" stroke="rgba(0,191,255,0.4)" strokeWidth="0.5" />
        <rect x="25" y="113" width="14" height="8" rx="1"
          fill="rgba(0,191,255,0.1)" stroke="rgba(0,191,255,0.3)" strokeWidth="0.4" />
        {/* Connector lines */}
        {[75, 135, 195, 255].map((y, i) => (
          <line key={i} x1="72" y1={y} x2="60" y2={y}
            stroke="rgba(0,191,255,0.3)" strokeWidth="0.6"
            strokeDasharray={visible ? "none" : "4 4"} />
        ))}
        {/* Rows of node boxes */}
        {nodes.map((n, i) => (
          <g key={i} style={{ opacity: visible ? 1 : 0, transition: `opacity 0.5s ease ${0.9 + i * 0.07}s` }}>
            <rect x={n.x} y={n.y} width={n.w} height={22} rx="1.5"
              fill="rgba(2,20,45,0.7)" stroke="rgba(0,191,255,0.28)" strokeWidth="0.7" />
            <text x={n.x + 8} y={n.y + 15} fontSize="8"
              fill="rgba(180,220,255,0.7)" fontFamily="monospace">{n.label}</text>
          </g>
        ))}
        {/* Small accent box */}
        <rect x="20" y="195" width="28" height="18" rx="1"
          fill="rgba(0,100,200,0.2)" stroke="rgba(0,191,255,0.35)" strokeWidth="0.6"
          style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease 1.3s" }} />
        {/* Vertical connector */}
        <line x1="34" y1="15" x2="34" y2="270"
          stroke="rgba(0,191,255,0.18)" strokeWidth="0.7"
          strokeDasharray="3 4" />
        <line x1="148" y1="15" x2="148" y2="270"
          stroke="rgba(0,191,255,0.12)" strokeWidth="0.7"
          strokeDasharray="3 4" />
      </svg>
    </div>
  );
}

/* ── Animated SVG Icons ── */
const IconContract = ({ on }) => (
  <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
    <defs>
      <linearGradient id="sy-g1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F4C542" />
        <stop offset="100%" stopColor="#D4AF37" />
      </linearGradient>
    </defs>
    {/* circuit nodes */}
    <circle cx="20" cy="20" r="4" stroke="url(#sy-g1)" strokeWidth="1.2"
      strokeDasharray="25" strokeDashoffset={on ? 0 : 25}
      style={{ transition: "stroke-dashoffset 0.8s ease 0.2s" }} />
    <circle cx="44" cy="20" r="4" stroke="rgba(0,191,255,0.8)" strokeWidth="1.2"
      strokeDasharray="25" strokeDashoffset={on ? 0 : 25}
      style={{ transition: "stroke-dashoffset 0.8s ease 0.4s" }} />
    <circle cx="32" cy="44" r="4" stroke="url(#sy-g1)" strokeWidth="1.2"
      strokeDasharray="25" strokeDashoffset={on ? 0 : 25}
      style={{ transition: "stroke-dashoffset 0.8s ease 0.6s" }} />
    {/* connections */}
    <line x1="24" y1="20" x2="40" y2="20" stroke="rgba(212,175,55,0.5)" strokeWidth="1"
      strokeDasharray="16" strokeDashoffset={on ? 0 : 16}
      style={{ transition: "stroke-dashoffset 0.6s ease 0.8s" }} />
    <line x1="22" y1="23" x2="30" y2="41" stroke="rgba(0,191,255,0.45)" strokeWidth="1"
      strokeDasharray="20" strokeDashoffset={on ? 0 : 20}
      style={{ transition: "stroke-dashoffset 0.6s ease 0.9s" }} />
    <line x1="42" y1="23" x2="34" y2="41" stroke="rgba(212,175,55,0.45)" strokeWidth="1"
      strokeDasharray="20" strokeDashoffset={on ? 0 : 20}
      style={{ transition: "stroke-dashoffset 0.6s ease 1s" }} />
    {/* lock body */}
    <rect x="28" y="30" width="8" height="7" rx="1" stroke="url(#sy-g1)" strokeWidth="1.1"
      fill="rgba(212,175,55,0.12)"
      strokeDasharray="30" strokeDashoffset={on ? 0 : 30}
      style={{ transition: "stroke-dashoffset 0.7s ease 1.1s" }} />
    <path d="M30 30 V27 A2 2 0 0 1 34 27 V30" stroke="url(#sy-g1)" strokeWidth="1.1"
      strokeDasharray="14" strokeDashoffset={on ? 0 : 14}
      style={{ transition: "stroke-dashoffset 0.5s ease 1.2s" }} />
    <circle cx="32" cy="33" r="1" fill="#F4C542" opacity={on ? 1 : 0}
      style={{ transition: "opacity 0.4s ease 1.4s" }} />
  </svg>
);

const IconOracle = ({ on }) => (
  <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
    <defs>
      <linearGradient id="sy-g2" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F4C542" />
        <stop offset="100%" stopColor="#D4AF37" />
      </linearGradient>
    </defs>
    {/* outer ring */}
    <circle cx="32" cy="32" r="20" stroke="url(#sy-g2)" strokeWidth="1.2"
      strokeDasharray="126" strokeDashoffset={on ? 0 : 126}
      style={{ transition: "stroke-dashoffset 1.2s ease 0.2s" }} />
    {/* neural nodes */}
    {[[32,16],[18,28],[46,28],[24,42],[40,42]].map(([cx,cy],i) => (
      <circle key={i} cx={cx} cy={cy} r="2.5" fill={i===0?"#F4C542":"rgba(0,191,255,0.9)"}
        opacity={on ? 1 : 0}
        style={{ transition: `opacity 0.4s ease ${0.7 + i*0.12}s`,
          filter: `drop-shadow(0 0 4px ${i===0?"#F4C542":"#00BFFF"})` }}>
        <animate attributeName="opacity" values="1;0.4;1" dur="2s" begin={`${i*0.3}s`} repeatCount="indefinite" />
      </circle>
    ))}
    {/* connections */}
    {[[32,18,20,28],[32,18,44,28],[20,28,26,40],[44,28,38,40],[20,28,44,28]].map(([x1,y1,x2,y2],i) => (
      <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
        stroke="rgba(212,175,55,0.4)" strokeWidth="0.9"
        strokeDasharray="30" strokeDashoffset={on ? 0 : 30}
        style={{ transition: `stroke-dashoffset 0.5s ease ${1+i*0.1}s` }} />
    ))}
    {/* center pulse */}
    <circle cx="32" cy="32" r="3" fill="rgba(244,197,66,0.2)" stroke="url(#sy-g2)" strokeWidth="0.8"
      opacity={on ? 1 : 0} style={{ transition: "opacity 0.4s ease 1.5s" }}>
      <animate attributeName="r" values="3;4.5;3" dur="2s" repeatCount="indefinite" />
    </circle>
  </svg>
);

const IconYield = ({ on }) => (
  <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
    <defs>
      <linearGradient id="sy-g3" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#F4C542" />
      </linearGradient>
    </defs>
    {/* grid lines */}
    {[0,1,2,3].map(i => (
      <line key={i} x1="14" y1={18+i*10} x2="50" y2={18+i*10}
        stroke="rgba(212,175,55,0.2)" strokeWidth="0.7"
        strokeDasharray="36" strokeDashoffset={on ? 0 : 36}
        style={{ transition: `stroke-dashoffset 0.5s ease ${0.3+i*0.1}s` }} />
    ))}
    {/* bars */}
    {[{x:16,h:20,d:0.6},{x:24,h:28,d:0.7},{x:32,h:16,d:0.8},{x:40,h:32,d:0.9}].map((b,i) => (
      <rect key={i} x={b.x} y={48-b.h} width="6" height={b.h} rx="1"
        fill="url(#sy-g3)" opacity={on ? 0.85 : 0}
        style={{ transition: `opacity 0.4s ease ${b.d}s`, filter: "drop-shadow(0 0 4px rgba(212,175,55,0.5))" }} />
    ))}
    {/* trend line */}
    <polyline points="16,44 24,36 32,40 40,28 50,20"
      stroke="rgba(0,191,255,0.85)" strokeWidth="1.2" fill="none"
      strokeLinecap="round" strokeLinejoin="round"
      strokeDasharray="60" strokeDashoffset={on ? 0 : 60}
      style={{ transition: "stroke-dashoffset 1s ease 1s" }} />
    {/* top arrow */}
    <circle cx="50" cy="20" r="2.5" fill="#00BFFF" opacity={on ? 1 : 0}
      style={{ transition: "opacity 0.4s ease 1.6s", filter: "drop-shadow(0 0 5px #00BFFF)" }}>
      <animate attributeName="opacity" values="1;0.3;1" dur="1.8s" repeatCount="indefinite" />
    </circle>
    {/* axis */}
    <line x1="14" y1="48" x2="52" y2="48" stroke="rgba(212,175,55,0.5)" strokeWidth="1"
      strokeDasharray="38" strokeDashoffset={on ? 0 : 38}
      style={{ transition: "stroke-dashoffset 0.7s ease 0.2s" }} />
    <line x1="14" y1="14" x2="14" y2="48" stroke="rgba(212,175,55,0.5)" strokeWidth="1"
      strokeDasharray="34" strokeDashoffset={on ? 0 : 34}
      style={{ transition: "stroke-dashoffset 0.7s ease 0.2s" }} />
  </svg>
);

/* ── 3D Tilt Card ── */
function InfoCard({ idx, label, value, value2, icon: IconComp, visible, delay }) {
  const ref = useRef(null);
  const [hover, setHover] = useState(false);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg) translateY(-6px)`;
    el.style.setProperty("--sy-mx", `${x * 100}%`);
    el.style.setProperty("--sy-my", `${y * 100}%`);
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
    setHover(false);
  };

  return (
    <div
      ref={ref}
      className="sy-card"
      onMouseEnter={() => setHover(true)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        animation: visible ? `syFadeUp .9s ${delay}s ease both` : "none",
        opacity: visible ? undefined : 0,
      }}
    >
      <span aria-hidden className="sy-spot" />
      <span aria-hidden className="sy-corner tl" />
      <span aria-hidden className="sy-corner tr" />
      <span aria-hidden className="sy-corner bl" />
      <span aria-hidden className="sy-corner br" />
      <span aria-hidden className="sy-num">{String(idx).padStart(2, "0")}</span>

      <div className="sy-icon-wrap">
        <span aria-hidden className="sy-ring" />
        <span aria-hidden className="sy-ring-pulse" />
        <div className="sy-icon-disc"><IconComp on={visible} /></div>
      </div>

      <span className="sy-label">{label}</span>
      <div className="sy-value">{value}</div>
      {value2 && <div className="sy-value2">{value2}</div>}

      <span aria-hidden className={`sy-sweep ${hover ? "on" : ""}`} />
    </div>
  );
}

/* ── Main Section ── */
export default function SecureYieldSection() {
  const rootRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!rootRef.current) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(rootRef.current);
    return () => obs.disconnect();
  }, []);

  const cards = [
    { label: "Smart Contract Operational Presence", value: "Protocol-Level", value2: "Contract Infrastructure", icon: IconContract },
    { label: "Oracle & Digital Intelligence Layer", value: "AI Research &", value2: "On-Chain Analytics Engine", icon: IconOracle },
    { label: "Yield Framework Capacity", value: "Limited to 500", value2: "Selected Capital Members", icon: IconYield },
  ];

  return (
    <section ref={rootRef} className={`sy-section ${visible ? "is-on" : ""}`}>
      {/* Particle Network */}
      <ParticleCanvas />

      {/* Decorative orbs */}
      <div aria-hidden className="sy-orb sy-orb-1" />
      <div aria-hidden className="sy-orb sy-orb-2" />
      <div aria-hidden className="sy-orb sy-orb-3" />

      {/* Animated grid */}
      <div aria-hidden className="sy-grid" />

      {/* Vault seals */}
      <svg aria-hidden className="sy-seal sy-seal-tr" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="56" stroke="rgba(0,191,255,0.22)" strokeWidth="0.8" strokeDasharray="2 5" />
        <circle cx="60" cy="60" r="44" stroke="rgba(212,175,55,0.18)" strokeWidth="0.8" />
        <circle cx="60" cy="60" r="30" stroke="rgba(0,191,255,0.2)" strokeWidth="0.8" strokeDasharray="1 3" />
        <circle cx="60" cy="60" r="18" stroke="rgba(244,197,66,0.35)" strokeWidth="0.7" />
        {[0,30,60,90,120,150,180,210,240,270,300,330].map(a => (
          <line key={a} x1="60" y1="6" x2="60" y2={a%90===0?"16":"12"}
            stroke="rgba(0,191,255,0.4)" strokeWidth={a%90===0?"1.2":"0.7"}
            transform={`rotate(${a} 60 60)`} />
        ))}
        <circle cx="60" cy="60" r="3" fill="rgba(0,191,255,0.65)" />
      </svg>

      <svg aria-hidden className="sy-seal sy-seal-bl" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="56" stroke="rgba(212,175,55,0.25)" strokeWidth="0.8" strokeDasharray="3 4" />
        <circle cx="60" cy="60" r="42" stroke="rgba(0,191,255,0.2)" strokeWidth="0.8" />
        <circle cx="60" cy="60" r="26" stroke="rgba(212,175,55,0.18)" strokeWidth="0.8" strokeDasharray="1 2" />
        {[0,45,90,135,180,225,270,315].map(a => (
          <line key={a} x1="60" y1="8" x2="60" y2="18"
            stroke="rgba(244,197,66,0.45)" strokeWidth="1"
            transform={`rotate(${a} 60 60)`} />
        ))}
        <circle cx="60" cy="60" r="2.5" fill="rgba(212,175,55,0.65)" />
      </svg>

      {/* Blockchain diagram — right side */}
      <BlockchainDiagram visible={visible} />

      {/* Main content */}
      <div className="sy-inner">
        {/* Eyebrow */}
        <div className="sy-eyebrow"
          style={{ animation: visible ? "syFadeUp .8s ease both" : "none", opacity: visible ? 1 : 0 }}>
          <span className="sy-eb-line" />
          <span className="sy-eb-text">SECURE YIELD &amp; CAPITAL ARCHITECTURE</span>
          <span className="sy-eb-dot" />
          <span className="sy-eb-line sy-eb-line-r" />
        </div>

        {/* Heading */}
        <h2 className="sy-h2"
          style={{ animation: visible ? "syFadeUp .9s .15s ease both" : "none", opacity: visible ? undefined : 0 }}>
          Built on <em>Decentralized Strategy.</em> Driven by <em>On-Chain</em>
          <br /><em>Intelligence.</em> Governed by <em className="sy-h2-grad">Algorithmic Discipline.</em>
        </h2>

        {/* Rule */}
        <div className="sy-rule" style={{ width: visible ? 160 : 0 }} />

        {/* Body */}
        <p className="sy-body sy-body-1"
          style={{ animation: visible ? "syFadeUp .8s .35s ease both" : "none", opacity: visible ? undefined : 0 }}>
          Aethelred Capital presents a non-custodial financial engine for institutional strategic yield.
          By leveraging permissionless protocols and advanced DAO-governed market analysis, we architect
          risk-managed capital participation.
        </p>
        <p className="sy-body sy-body-2"
          style={{ animation: visible ? "syFadeUp .8s .5s ease both" : "none", opacity: visible ? undefined : 0 }}>
          Our core smart contracts and operational infrastructure combine deep-liquidity protocol interfaces
          with verifiable on-chain data systems to support protocol-level yield optimization, automated
          rebalancing, and transparent growth.
        </p>

        {/* Cards */}
        <div className="sy-cards">
          {cards.map((c, i) => (
            <InfoCard key={c.label} idx={i + 1} {...c} visible={visible} delay={0.55 + i * 0.16} />
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&display=swap');
        @property --sy-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

        @keyframes syFadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes syPulse  { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.45;transform:scale(.85)} }
        @keyframes sySpin   { to{--sy-a:360deg} }
        @keyframes syRing   { 0%,100%{transform:scale(1);opacity:.55} 50%{transform:scale(1.12);opacity:.2} }
        @keyframes syGrid   { 0%{background-position:0 0,0 0} 100%{background-position:80px 80px,80px 80px} }
        @keyframes sySeal   { to{transform:rotate(360deg)} }

        .sy-section {
          position: relative; width: 100%;
          padding: clamp(2.5rem,5vw,4rem) clamp(1.25rem,5vw,4rem);
          background: linear-gradient(180deg, #020B1E 0%, #061325 40%, #020B1E 70%, #020B1E 100%);
          overflow: hidden;
          font-family: 'Outfit', sans-serif;
        }

        /* teal-tinted orbs matching image */
        .sy-orb { position:absolute; border-radius:50%; pointer-events:none; z-index:0; filter:blur(10px); }
        .sy-orb-1 { top:-10%; left:-6%; width:500px; height:500px;
          background:radial-gradient(circle, rgba(212,175,55,0.13) 0%, transparent 72%); }
        .sy-orb-2 { bottom:-18%; right:-8%; width:580px; height:580px;
          background:radial-gradient(circle, rgba(0,191,255,0.14) 0%, transparent 70%); }
        .sy-orb-3 { top:30%; left:30%; width:350px; height:350px;
          background:radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 65%); }

        .sy-grid {
          position:absolute; inset:0; pointer-events:none; z-index:0;
          background-image:
            linear-gradient(rgba(212,175,55,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,191,255,0.025) 1px, transparent 1px);
          background-size:80px 80px;
          mask-image:radial-gradient(ellipse at center, black 35%, transparent 88%);
          -webkit-mask-image:radial-gradient(ellipse at center, black 35%, transparent 88%);
          animation: syGrid 28s linear infinite;
        }

        /* Vault seals */
        .sy-seal {
          position:absolute; width:130px; height:130px;
          z-index:1; pointer-events:none; opacity:0;
          transition:opacity 1.2s ease .8s;
          animation:sySeal 65s linear infinite;
        }
        .sy-section.is-on .sy-seal { opacity:.45; }
        .sy-seal-tr { top:6%; right:22%; }
        .sy-seal-bl { bottom:6%; left:4%; width:110px; height:110px;
          animation-direction:reverse; animation-duration:80s; }
        @media(max-width:900px){ .sy-seal{display:none} }

        .sy-inner { position:relative; z-index:3; max-width:1100px; margin:0 auto; }

        /* Eyebrow */
        .sy-eyebrow { display:flex; align-items:center; justify-content:center; gap:12px; margin-bottom:1.75rem; }
        .sy-eb-line { display:block; width:52px; height:1px; background:linear-gradient(90deg,transparent,rgba(0,191,255,0.7)); }
        .sy-eb-line-r { background:linear-gradient(90deg,rgba(0,191,255,0.7),transparent); }
        .sy-eb-text { font-family:'Cinzel',serif; font-size:.68rem; font-weight:600; letter-spacing:.3em; color:rgba(200,230,255,0.75); }
        .sy-eb-dot { width:5px; height:5px; border-radius:50%; background:#00BFFF;
          box-shadow:0 0 10px rgba(0,191,255,.8),0 0 20px rgba(0,191,255,.3); animation:syPulse 2.4s ease-in-out infinite; }

        /* Heading */
        .sy-h2 {
          text-align:center; font-family:'Playfair Display',Georgia,serif;
          font-size:clamp(1.9rem,4.2vw,3.5rem); color:#eee8d8; line-height:1.13;
          letter-spacing:-.005em; margin-bottom:2.5rem;
        }
        .sy-h2 em { font-style:italic; color:#c9a84c; }
        .sy-h2 .sy-h2-grad {
          background:linear-gradient(135deg,#D4AF37 0%,#F4C542 50%,#D4AF37 100%);
          -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent;
        }

        /* Rule */
        .sy-rule { height:1px; margin:0 auto 2.5rem;
          background:linear-gradient(90deg,transparent,rgba(0,191,255,.55),rgba(212,175,55,.4),transparent);
          transition:width 1s ease .35s; }

        /* Body */
        .sy-body {
          font-family:'Cormorant Garamond',Georgia,serif; text-align:center;
          font-size:clamp(1.3rem,1.5vw,1.16rem); line-height:1.85; font-weight:500;
          max-width:740px; margin:0 auto 1.25rem;
        }
        .sy-body-1 { color:rgba(220,235,250,.6); }
        .sy-body-2 { color:rgba(220,235,250,.48); margin-bottom:4rem; }

        /* Cards grid */
        .sy-cards { display:grid; gap:1.75rem; grid-template-columns:1fr; }
        @media(min-width:900px){ .sy-cards{ grid-template-columns:repeat(3,1fr); } }

        /* Card */
        .sy-card {
          position:relative; padding:2.25rem 1.75rem 1.75rem; border-radius:10px;
          background:linear-gradient(160deg, rgba(4,20,45,0.72) 0%, rgba(2,8,22,0.82) 100%);
          border:1px solid rgba(0,191,255,0.2);
          backdrop-filter:blur(18px); -webkit-backdrop-filter:blur(18px);
          box-shadow:0 18px 48px rgba(2,8,22,.6), inset 0 1px 0 rgba(255,255,255,.03);
          transform:perspective(900px) rotateX(0) rotateY(0);
          transition:transform .25s ease, border-color .35s ease, box-shadow .35s ease;
          will-change:transform; overflow:hidden;
        }
        .sy-card:hover {
          border-color:rgba(212,175,55,.5);
          box-shadow:0 28px 70px rgba(2,8,22,.75), 0 0 30px rgba(212,175,55,.2),
            0 0 22px rgba(0,191,255,.18), inset 0 1px 0 rgba(255,255,255,.04);
        }

        .sy-spot {
          position:absolute; inset:0; pointer-events:none; opacity:0;
          background:radial-gradient(360px circle at var(--sy-mx,50%) var(--sy-my,50%), rgba(0,191,255,.08), transparent 60%);
          transition:opacity .35s ease;
        }
        .sy-card:hover .sy-spot { opacity:1; }

        .sy-corner {
          position:absolute; width:16px; height:16px; border-style:solid; border-width:0;
          border-color:rgba(0,191,255,.45); transition:border-color .35s ease;
        }
        .sy-corner.tl { top:12px; left:12px; border-top-width:1px; border-left-width:1px; }
        .sy-corner.tr { top:12px; right:12px; border-top-width:1px; border-right-width:1px; }
        .sy-corner.bl { bottom:12px; left:12px; border-bottom-width:1px; border-left-width:1px; }
        .sy-corner.br { bottom:12px; right:12px; border-bottom-width:1px; border-right-width:1px; }
        .sy-card:hover .sy-corner { border-color:rgba(212,175,55,.65); }

        .sy-num {
          position:absolute; top:14px; right:22px;
          font-family:'Playfair Display',serif; font-style:italic; font-size:4.4rem; line-height:1;
          color:transparent; -webkit-text-stroke:1px rgba(0,191,255,.18);
          letter-spacing:-.02em; user-select:none; pointer-events:none;
          transition:-webkit-text-stroke-color .4s ease;
        }
        .sy-card:hover .sy-num { -webkit-text-stroke-color:rgba(212,175,55,.45); }

        /* Icon */
        .sy-icon-wrap { position:relative; width:70px; height:70px; margin-bottom:1.5rem; }
        .sy-ring {
          position:absolute; inset:-3px; border-radius:50%;
          background:conic-gradient(from var(--sy-a),
            transparent 0deg, rgba(0,191,255,.8) 60deg, rgba(0,220,255,.9) 90deg,
            rgba(212,175,55,.55) 150deg, transparent 220deg);
          animation:sySpin 4s linear infinite;
          mask:radial-gradient(circle, transparent 60%, black 62%);
          -webkit-mask:radial-gradient(circle, transparent 60%, black 62%);
        }
        .sy-ring-pulse {
          position:absolute; inset:0; border-radius:50%;
          border:1px solid rgba(212,175,55,.3);
          animation:syRing 2.8s ease-in-out infinite;
        }
        .sy-icon-disc {
          position:relative; width:70px; height:70px; border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          background:
            radial-gradient(circle at 35% 30%, rgba(0,191,255,.15), transparent 60%),
            linear-gradient(160deg, rgba(4,20,50,.9), rgba(2,8,22,.96));
          border:1px solid rgba(0,191,255,.35);
          box-shadow:inset 0 0 18px rgba(0,191,255,.1), 0 0 20px rgba(212,175,55,.12);
        }

        .sy-label {
          display:block; font-family:'Cinzel',serif; font-size:.65rem; font-weight:600;
          letter-spacing:.2em; color:rgba(0,200,240,.75); text-transform:uppercase;
          margin-bottom:1rem; line-height:1.5;
        }
        .sy-value {
          font-family:'Playfair Display',Georgia,serif; font-size:clamp(1.25rem,2vw,1.55rem);
          font-weight:600; color:#f0ead8; line-height:1.25; margin-bottom:.25rem;
        }
        .sy-value2 {
          font-family:'Cormorant Garamond',Georgia,serif; font-size:1rem; font-style:italic;
          color:rgba(220,235,255,.65);
        }

        .sy-sweep {
          position:absolute; left:0; bottom:0; height:2px; width:0;
          background:linear-gradient(90deg, rgba(0,191,255,.9), rgba(212,175,55,.85), rgba(0,191,255,.7));
          box-shadow:0 0 14px rgba(0,191,255,.4);
          transition:width .55s ease;
        }
        .sy-sweep.on { width:100%; }
      `}</style>
    </section>
  );
}