// import { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import MetaHeader from "../../components/Screen/Landing/MetaHeader";
// import Footer from "../../components/Screen/Landing/Footer";

// function useReveal(threshold = 0.12) {
//   const ref = useRef(null);
//   const [on, setOn] = useState(false);

//   useEffect(() => {
//     if (!ref.current) return;
//     const obs = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setOn(true);
//           obs.disconnect();
//         }
//       },
//       { threshold }
//     );
//     obs.observe(ref.current);
//     return () => obs.disconnect();
//   }, [threshold]);

//   return [ref, on];
// }

// function TermsHero() {
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     const t = setTimeout(() => setMounted(true), 60);
//     return () => clearTimeout(t);
//   }, []);

//   return (
//     <section className="tc-hero">
//       <div aria-hidden className="tc-hero-grid" />
//       <div aria-hidden className="tc-hero-vignette" />
//       <div aria-hidden className="tc-hero-orb tc-hero-orb-l" />
//       <div aria-hidden className="tc-hero-orb tc-hero-orb-r" />

//       <svg aria-hidden className="tc-hero-mark" viewBox="0 0 620 420" fill="none">
//         <defs>
//           <linearGradient id="tc-doc-grad" x1="0" y1="0" x2="1" y2="1">
//             <stop offset="0%" stopColor="#F4C542" stopOpacity="0.68" />
//             <stop offset="100%" stopColor="#00BFFF" stopOpacity="0.34" />
//           </linearGradient>
//         </defs>
//         <path d="M186 88 H394 L454 148 V332 H186 Z" stroke="url(#tc-doc-grad)" strokeWidth="1.5" fill="rgba(6,19,37,.18)" />
//         <path d="M394 88 V148 H454" stroke="rgba(244,197,66,.34)" strokeWidth="1.3" />
//         <path d="M224 174 H416" stroke="rgba(212,175,55,.22)" strokeWidth="1.4" />
//         <path d="M224 214 H416" stroke="rgba(212,175,55,.18)" strokeWidth="1.2" />
//         <path d="M224 254 H390" stroke="rgba(0,191,255,.18)" strokeWidth="1.2" />
//         <path d="M224 294 H360" stroke="rgba(212,175,55,.18)" strokeWidth="1.2" />
//         <circle cx="226" cy="174" r="4" fill="#F4C542" opacity="0.7" />
//         <circle cx="226" cy="214" r="4" fill="#00BFFF" opacity="0.62" />
//         <circle cx="226" cy="254" r="4" fill="#F4C542" opacity="0.64" />
//       </svg>

//       <div className="tc-hero-inner">
//         <div className="tc-hero-eb" style={{ animation: mounted ? "tcFadeUp .8s ease both" : "none", opacity: mounted ? undefined : 0 }}>
//           <span className="tc-hero-eb-bk">[</span>
//           <span className="tc-hero-eb-tx">TERMS & CONDITIONS · METASYNEXA CAPITAL</span>
//           <span className="tc-hero-eb-bk">]</span>
//         </div>

//         <h1 className="tc-hero-h1" style={{ animation: mounted ? "tcFadeUp 1s .15s ease both" : "none", opacity: mounted ? undefined : 0 }}>
//           Terms of Participation
//           <br />
//           <span className="tc-hero-grad">and Platform Use.</span>
//         </h1>

//         <p className="tc-hero-sub" style={{ animation: mounted ? "tcFadeUp 1s .34s ease both" : "none", opacity: mounted ? undefined : 0 }}>
//           These Terms &amp; Conditions govern the use of the MetaSynexa Capital framework,
//           corporate ecosystem, and all related services, communications, and participation
//           structures.
//         </p>

//         <p className="tc-hero-note" style={{ animation: mounted ? "tcFadeUp 1s .5s ease both" : "none", opacity: mounted ? undefined : 0 }}>
//           By accessing or participating in the MetaSynexa Capital framework, users acknowledge
//           that they have read, understood, and accepted these terms. If you do not agree with
//           these terms, you should not proceed with participation.
//         </p>

//         <div className="tc-hero-actions" style={{ animation: mounted ? "tcFadeUp 1s .66s ease both" : "none", opacity: mounted ? undefined : 0 }}>
//           <a href="#terms-sections" className="tc-btn-primary">Review Terms</a>
//           <Link to="/contact" className="tc-btn-ghost">Connect with Our Team</Link>
//         </div>
//       </div>

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@400;500;600&display=swap');

//         @keyframes tcFadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
//         @keyframes tcGridShift { 0% { background-position: 0 0, 0 0; } 100% { background-position: 60px 60px, 60px 60px; } }

//         .tc-hero { position: relative; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 8rem 0 5rem; background: linear-gradient(160deg, #020B1E 0%, #07172C 45%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
//         .tc-hero-grid { position: absolute; inset: 0; pointer-events: none;
//           background-image: linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.04) 1px, transparent 1px);
//           background-size: 60px 60px;
//           mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 28%, transparent 80%);
//           -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 28%, transparent 80%);
//           animation: tcGridShift 34s linear infinite;
//         }
//         .tc-hero-vignette { position: absolute; inset: 0; background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(2,11,30,.02) 0%, rgba(2,11,30,.36) 58%, rgba(2,11,30,.84) 100%); }
//         .tc-hero-orb { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(72px); }
//         .tc-hero-orb-l { top: 16%; left: -8%; width: 440px; height: 440px; background: radial-gradient(circle, rgba(212,175,55,.16), transparent 70%); }
//         .tc-hero-orb-r { bottom: 12%; right: -8%; width: 490px; height: 490px; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }
//         .tc-hero-mark { position: absolute; top: 54%; left: 50%; width: min(72vw, 780px); transform: translate(-50%, -50%); opacity: .5; pointer-events: none; filter: drop-shadow(0 0 30px rgba(244,197,66,.07)); }

//         .tc-hero-inner { position: relative; z-index: 2; max-width: 1100px; padding: 0 clamp(1.25rem, 5vw, 4rem); text-align: center; }
//         .tc-hero-eb { display: inline-flex; align-items: center; gap: 14px; padding: 8px 18px; margin-bottom: 2rem; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; background: linear-gradient(135deg, rgba(6,19,37,.7), rgba(2,11,30,.78)); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
//         .tc-hero-eb-bk { font-family: 'DM Mono', monospace; color:#FFFFF #F4C542; font-size: .85rem; }
//         .tc-hero-eb-tx { font-family: 'Cinzel', serif; font-size: .65rem; font-weight: 600; letter-spacing: .31em; color:#FFFFF #C0C0C0; }
//         .tc-hero-h1 { font-family: 'Playfair Display', serif; font-weight: 600; font-size: clamp(2.35rem, 5.7vw, 4.7rem); line-height: 1.08; color:#FFFFF #F0EAD8; margin: 0 0 1.5rem; }
//         .tc-hero-grad { background: linear-gradient(135deg, #B8860B 0%, #D4AF37 35%, #F4C542 64%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
//         .tc-hero-sub, .tc-hero-note { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(1.08rem, 1.7vw, 1.28rem); line-height: 1.84; color:#FFFFF rgba(240,234,216,.68); max-width: 930px; margin: 0 auto; }
//         .tc-hero-note { max-width: 860px; margin-top: 1rem; color:#FFFFF rgba(240,234,216,.58); }
//         .tc-hero-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 2.4rem; }
//         .tc-btn-primary, .tc-btn-ghost { display: inline-flex; align-items: center; justify-content: center; min-height: 54px; padding: 0 28px; border-radius: 6px; font-family: 'Cinzel', serif; font-size: .72rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; text-decoration: none; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease, color .25s ease; }
//         .tc-btn-primary { border: none; background: linear-gradient(135deg, #B8860B 0%, #D4AF37 55%, #F4C542 100%); color:#FFFFF #020B1E; box-shadow: 0 10px 28px rgba(212,175,55,.26); }
//         .tc-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 14px 34px rgba(244,197,66,.38), 0 0 20px rgba(0,191,255,.15); }
//         .tc-btn-ghost { border: 1px solid rgba(212,175,55,.35); background: rgba(2,11,30,.22); color:#FFFFF #F0EAD8; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
//         .tc-btn-ghost:hover { transform: translateY(-2px); border-color:#FFFFF rgba(0,191,255,.58); box-shadow: 0 10px 24px rgba(0,191,255,.16); color:#FFFFF #00BFFF; }

//         @media (max-width: 720px) {
//           .tc-hero { min-height: auto; padding-top: 7rem; }
//           .tc-hero-mark { width: 132vw; opacity: .42; }
//           .tc-hero-eb-tx { letter-spacing: .22em; }
//         }
//       `}</style>
//     </section>
//   );
// }

// function FrameworkAndEligibility() {
//   const [ref, on] = useReveal();
//   const eligibility = [
//     "Registration procedures",
//     "Identity verification",
//     "Internal review",
//     "Participation approval protocols",
//   ];
//   const frameworkTerms = [
//     "Portfolio activation",
//     "Defined participation cycles",
//     "Capital allocation structures",
//     "Performance-linked operational models",
//     "Internal completion and review frameworks",
//   ];

//   return (
//     <section ref={ref} id="terms-sections" className="tc-fe">
//       <div className="tc-fe-inner">
//         <article className="tc-fe-card" style={{ animation: on ? "tcFadeUp .85s ease both" : "none", opacity: on ? undefined : 0 }}>
//           <span className="tc-head-eb">1. NATURE OF THE FRAMEWORK</span>
//           <h2 className="tc-head-h2">Private, selective, and internally <span className="tc-head-grad">governed.</span></h2>
//           <p className="tc-head-sub">
//             MetaSynexa Capital operates as a private portfolio participation framework designed
//             for structured market participation and corporate growth ecosystem engagement.
//             Participation is private, selective, and governed by internal operational standards.
//             MetaSynexa Capital does not position itself as a public investment solicitation
//             platform or guaranteed return model.
//           </p>
//         </article>

//         <div className="tc-fe-grid">
//           <article className="tc-fe-card" style={{ animation: on ? "tcFadeUp .9s .12s ease both" : "none", opacity: on ? undefined : 0 }}>
//             <span className="tc-head-eb">2. ELIGIBILITY FOR PARTICIPATION</span>
//             <p className="tc-head-sub">
//               Participation within the MetaSynexa Capital ecosystem is subject to internal
//               eligibility standards. MetaSynexa Capital reserves the right to approve or decline
//               participation at its sole discretion.
//             </p>
//             <div className="tc-list">
//               {eligibility.map((item) => (
//                 <span key={item}><i /> {item}</span>
//               ))}
//             </div>
//           </article>

//           <article className="tc-fe-card" style={{ animation: on ? "tcFadeUp .95s .22s ease both" : "none", opacity: on ? undefined : 0 }}>
//             <span className="tc-head-eb">3. PARTICIPATION FRAMEWORK</span>
//             <p className="tc-head-sub">
//               Capital participation operates under structured internal frameworks defined by
//               selected participation models. Participation remains governed by the selected
//               framework terms.
//             </p>
//             <div className="tc-list">
//               {frameworkTerms.map((item) => (
//                 <span key={item}><i /> {item}</span>
//               ))}
//             </div>
//           </article>
//         </div>
//       </div>

//       <style>{`
//         .tc-fe { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #020B1E 0%, #061325 100%); font-family: 'Outfit', sans-serif; }
//         .tc-fe-inner { max-width: 1180px; margin: 0 auto; display: grid; gap: 1.3rem; }
//         .tc-fe-grid { display: grid; gap: 1.2rem; grid-template-columns: 1fr; }
//         @media (min-width: 920px) { .tc-fe-grid { grid-template-columns: 1fr 1fr; } }
//         .tc-fe-card { position: relative; padding: 1.65rem; border-radius: 18px; background: linear-gradient(160deg, rgba(6,19,37,.84), rgba(2,11,30,.96)); border: 1px solid rgba(212,175,55,.2); box-shadow: 0 28px 68px rgba(2,11,30,.56); }
//         .tc-head-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .62rem; letter-spacing: .28em; color:#FFFFF #C9A84C; padding: 6px 12px; border: 1px solid rgba(212,175,55,.26); border-radius: 999px; margin-bottom: 1rem; }
//         .tc-head-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.8vw, 2.8rem); color:#FFFFF #F0EAD8; line-height: 1.16; margin: 0 0 .9rem; }
//         .tc-head-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
//         .tc-head-sub { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.78; color:#FFFFF rgba(240,234,216,.64); font-weight: 300; margin: 0; }
//         .tc-list { display: grid; gap: .8rem; margin-top: 1.25rem; }
//         .tc-list span { display: inline-flex; align-items: center; gap: 9px; font-family: 'Cinzel', serif; font-size: .7rem; font-weight: 600; letter-spacing: .15em; text-transform: uppercase; color:#FFFFF #C0C0C0; }
//         .tc-list i { width: 7px; height: 7px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.6); flex-shrink: 0; }
//       `}</style>
//     </section>
//   );
// }

// function ParticipationRules() {
//   const [ref, on] = useReveal();
//   const cards = [
//     {
//       n: "4",
//       title: "Performance Disclaimer",
//       body: "All operational performance targets, projections, or participation structures remain market-linked and non-guaranteed. MetaSynexa Capital does not guarantee fixed profits, assured returns, guaranteed income, or predictable market outcomes. Performance depends on market conditions, operational execution, and financial market behavior.",
//     },
//     {
//       n: "5",
//       title: "Risk Acceptance",
//       body: "By participating in MetaSynexa Capital, participants acknowledge and accept that financial market participation involves risk, including the possibility of capital loss. Participants are responsible for understanding the risk disclosure framework before participation.",
//     },
//     {
//       n: "6",
//       title: "Payment and Activation Fees",
//       body: "Portfolio activation fees and participation-related charges are defined under the applicable participation framework. All fees are subject to internal operational policies and must be reviewed before participation confirmation.",
//     },
//     {
//       n: "7",
//       title: "Participation Cycle and Completion",
//       body: "Participation frameworks operate under defined cycle durations. Completion, review, extension, or renewal options remain subject to internal framework terms and operational policies. Cycle outcomes may vary based on operational and market conditions.",
//     },
//   ];

//   return (
//     <section ref={ref} className="tc-rules">
//       <div aria-hidden className="tc-rules-orb tc-rules-orb-l" />
//       <div aria-hidden className="tc-rules-orb tc-rules-orb-r" />

//       <div className="tc-rules-inner">
//         <div className="tc-rules-grid">
//           {cards.map((card, i) => (
//             <article
//               key={card.n}
//               className="tc-rule-card"
//               style={{ animation: on ? `tcFadeUp .88s ${0.12 + i * 0.08}s ease both` : "none", opacity: on ? undefined : 0 }}
//             >
//               <span className="tc-rule-num">{card.n}</span>
//               <h3>{card.title}</h3>
//               <p>{card.body}</p>
//             </article>
//           ))}
//         </div>
//       </div>

//       <style>{`
//         .tc-rules { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #061325 0%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
//         .tc-rules-orb { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
//         .tc-rules-orb-l { top: -10%; left: -10%; width: 520px; height: 520px; background: radial-gradient(circle, rgba(212,175,55,.14), transparent 70%); }
//         .tc-rules-orb-r { bottom: -14%; right: -10%; width: 560px; height: 560px; background: radial-gradient(circle, rgba(0,191,255,.13), transparent 70%); }
//         .tc-rules-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; }
//         .tc-rules-grid { display: grid; gap: 1.2rem; grid-template-columns: 1fr; }
//         @media (min-width: 760px) { .tc-rules-grid { grid-template-columns: 1fr 1fr; } }
//         .tc-rule-card { position: relative; padding: 1.65rem; border-radius: 16px; background: linear-gradient(160deg, rgba(6,19,37,.8), rgba(2,11,30,.94)); border: 1px solid rgba(212,175,55,.18); box-shadow: 0 22px 56px rgba(2,11,30,.48); }
//         .tc-rule-num { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 50%; margin-bottom: .9rem; border: 1px solid rgba(212,175,55,.28); background: rgba(244,197,66,.06); color:#FFFFF #F4C542; font-family: 'DM Mono', monospace; font-size: .7rem; letter-spacing: .12em; }
//         .tc-rule-card h3 { font-family: 'Playfair Display', serif; font-size: 1.34rem; color:#FFFFF #F0EAD8; margin: 0 0 .65rem; }
//         .tc-rule-card p { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; line-height: 1.75; color:#FFFFF rgba(240,234,216,.64); font-weight: 300; margin: 0; }
//       `}</style>
//     </section>
//   );
// }

// function EcosystemTerms() {
//   const [ref, on] = useReveal();
//   const governance = [
//     "Discipline",
//     "Governance",
//     "Accountability",
//     "Strategic execution",
//     "Professional conduct",
//   ];

//   return (
//     <section ref={ref} className="tc-eco">
//       <div aria-hidden className="tc-eco-grid" />

//       <div className="tc-eco-inner">
//         <article className="tc-eco-card" style={{ animation: on ? "tcFadeUp .85s ease both" : "none", opacity: on ? undefined : 0 }}>
//           <span className="tc-head-eb">8. CORPORATE GROWTH NETWORK TERMS</span>
//           <p className="tc-head-sub">
//             Participation in the Corporate Growth Network operates under separate internal
//             operational standards. Growth participation may include business development
//             contribution, structured onboarding participation, incentive eligibility standards,
//             and performance-based participation frameworks. Corporate growth outcomes remain
//             performance-dependent.
//           </p>
//         </article>

//         <article className="tc-eco-card" style={{ animation: on ? "tcFadeUp .9s .1s ease both" : "none", opacity: on ? undefined : 0 }}>
//           <span className="tc-head-eb">9. CAREER PARTICIPATION TERMS</span>
//           <p className="tc-head-sub">
//             Corporate career opportunities within MetaSynexa Capital remain subject to internal
//             recruitment standards, role availability, performance evaluation, and operational
//             requirements. Career progression is not automatic and remains performance-based.
//           </p>
//         </article>

//         <article className="tc-eco-card" style={{ animation: on ? "tcFadeUp .95s .2s ease both" : "none", opacity: on ? undefined : 0 }}>
//           <span className="tc-head-eb">10-13. INTERNAL POLICY AND IP</span>
//           <p className="tc-head-sub">
//             MetaSynexa Capital reserves the right to modify internal operational policies,
//             participation standards, and ecosystem rules as required for operational governance.
//             All official communication must occur through authorized channels. Participants may
//             be required to maintain confidentiality regarding internal frameworks, and all brand
//             assets, systems, and materials remain the intellectual property of MetaSynexa Capital.
//           </p>
//         </article>

//         <article className="tc-eco-card" style={{ animation: on ? "tcFadeUp 1s .3s ease both" : "none", opacity: on ? undefined : 0 }}>
//           <span className="tc-head-eb">14-16. LIABILITY AND GOVERNING PRINCIPLES</span>
//           <p className="tc-head-sub">
//             MetaSynexa Capital shall not be held responsible for financial losses, indirect
//             damages, or market-based outcomes arising from participation. Participation may be
//             suspended or terminated where internal policy violations or compliance concerns arise.
//           </p>
//           <div className="tc-list">
//             {governance.map((item) => (
//               <span key={item}><i /> {item}</span>
//             ))}
//           </div>
//         </article>
//       </div>

//       <style>{`
//         .tc-eco { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #020B1E 0%, #07172C 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
//         .tc-eco-grid { position: absolute; inset: 0; pointer-events: none; opacity: .28;
//           background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
//           background-size: 56px 56px;
//           mask-image: radial-gradient(ellipse at center, black 34%, transparent 88%);
//           -webkit-mask-image: radial-gradient(ellipse at center, black 34%, transparent 88%);
//         }
//         .tc-eco-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; display: grid; gap: 1.2rem; grid-template-columns: 1fr; }
//         @media (min-width: 920px) { .tc-eco-inner { grid-template-columns: 1fr 1fr; } }
//         .tc-eco-card { position: relative; padding: 1.65rem; border-radius: 18px; background: linear-gradient(160deg, rgba(6,19,37,.84), rgba(2,11,30,.96)); border: 1px solid rgba(212,175,55,.2); box-shadow: 0 28px 68px rgba(2,11,30,.56); }
//       `}</style>
//     </section>
//   );
// }

// function ClosingSection() {
//   const [ref, on] = useReveal();

//   return (
//     <section ref={ref} className="tc-close">
//       <div aria-hidden className="tc-close-orb tc-close-orb-l" />
//       <div aria-hidden className="tc-close-orb tc-close-orb-r" />

//       <div className="tc-close-inner">
//         <article className="tc-close-card" style={{ animation: on ? "tcFadeUp .85s ease both" : "none", opacity: on ? undefined : 0 }}>
//           <span className="tc-head-eb">FINAL ACKNOWLEDGMENT</span>
//           <h2 className="tc-head-h2">Acceptance through understanding and <span className="tc-head-grad">compliance.</span></h2>
//           <p className="tc-head-sub">
//             By accessing or participating in MetaSynexa Capital, users acknowledge acceptance of
//             these Terms &amp; Conditions and agree to comply with the operational framework and
//             internal ecosystem standards.
//           </p>
//         </article>

//         <article className="tc-close-card" style={{ animation: on ? "tcFadeUp .9s .15s ease both" : "none", opacity: on ? undefined : 0 }}>
//           <span className="tc-head-eb">CLOSING STATEMENT</span>
//           <h2 className="tc-head-h2">Structured governance, transparent standards, and responsible <span className="tc-head-grad">decision-making.</span></h2>
//           <p className="tc-head-sub">
//             MetaSynexa Capital is committed to operating through disciplined governance,
//             structured operational systems, and transparent ecosystem standards. Participation
//             requires understanding, discipline, and responsible decision-making.
//           </p>
//           <div className="tc-close-actions">
//             <Link to="/risk-disclosure" className="tc-btn-primary">View Risk Disclosure</Link>
//             <Link to="/contact" className="tc-btn-ghost">Contact Us</Link>
//           </div>
//         </article>
//       </div>

//       <style>{`
//         .tc-close { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #07172C 0%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
//         .tc-close-orb { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
//         .tc-close-orb-l { top: -10%; left: -10%; width: 520px; height: 520px; background: radial-gradient(circle, rgba(212,175,55,.12), transparent 70%); }
//         .tc-close-orb-r { bottom: -14%; right: -10%; width: 560px; height: 560px; background: radial-gradient(circle, rgba(0,191,255,.13), transparent 70%); }
//         .tc-close-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; display: grid; gap: 1.4rem; grid-template-columns: 1fr; }
//         @media (min-width: 920px) { .tc-close-inner { grid-template-columns: 1fr 1fr; } }
//         .tc-close-card { position: relative; padding: 1.65rem; border-radius: 18px; background: linear-gradient(160deg, rgba(6,19,37,.84), rgba(2,11,30,.96)); border: 1px solid rgba(212,175,55,.2); box-shadow: 0 28px 68px rgba(2,11,30,.56); }
//         .tc-close-actions { display: flex; gap: .9rem; flex-wrap: wrap; margin-top: 1.5rem; }
//       `}</style>
//     </section>
//   );
// }

// export default function TermsConditions() {
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <>
//       <MetaHeader />
//       <main>
//         <TermsHero />
//         <FrameworkAndEligibility />
//         <ParticipationRules />
//         <EcosystemTerms />
//         <ClosingSection />
//       </main>
//       <Footer />
//     </>
//   );
// }
import { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import MetaHeader from "../../components/Screen/Landing/MetaHeader";
import Footer from "../../components/Screen/Landing/Footer";

/* ─── SHARED FONTS (inject once) ─── */
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@300;400;500;600&display=swap');`;

/* ─── SECTION DATA ─── */
const SECTIONS = [
  { id: "s1",  num: "01", title: "Nature of the Framework" },
  { id: "s2",  num: "02", title: "Eligibility for Participation" },
  { id: "s3",  num: "03", title: "Participation Framework" },
  { id: "s4",  num: "04", title: "Performance Disclaimer" },
  { id: "s5",  num: "05", title: "Risk Acceptance" },
  { id: "s6",  num: "06", title: "Payment & Activation Fees" },
  { id: "s7",  num: "07", title: "Participation Cycle & Completion" },
  { id: "s8",  num: "08", title: "Corporate Growth Network" },
  { id: "s9",  num: "09", title: "Career Participation" },
  { id: "s10", num: "10", title: "Internal Policy & IP" },
  { id: "s11", num: "11", title: "Liability & Governing Principles" },
  { id: "s12", num: "12", title: "Final Acknowledgment" },
];

/* ─── HOOKS ─── */
function useMounted(delay = 60) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return mounted;
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observers = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-20% 0px -72% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);
  return active;
}

function useScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop || document.body.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setPct(total > 0 ? Math.min(100, (scrolled / total) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return pct;
}

/* ─── SHARED STYLES ─── */
const SHARED_CSS = `
  ${FONTS}
  @keyframes tcFadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes tcFadeIn  { from { opacity: 0; } to { opacity: 1; } }
  @keyframes tcGridDrift { 0% { background-position: 0 0; } 100% { background-position: 60px 60px; } }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .tc-body {
    font-family: 'Outfit', sans-serif;
    background: #020B1E;
    color:#FFFFF #F0EAD8;
    min-height: 100vh;
  }

  /* ── PROGRESS BAR ── */
  .tc-progress {
    position: fixed; top: 0; left: 0; z-index: 9999;
    height: 2px;
    background: linear-gradient(90deg, #B8860B, #D4AF37, #F4C542, #00BFFF);
    transition: width .15s ease;
    pointer-events: none;
  }

  /* ── HERO ── */
  .tc-hero {
    position: relative;
    padding: clamp(7rem, 12vw, 9rem) clamp(1.5rem, 6vw, 5rem) clamp(4rem, 7vw, 6rem);
    background: linear-gradient(160deg, #020B1E 0%, #07172C 55%, #020B1E 100%);
    overflow: hidden;
    border-bottom: 1px solid rgba(212,175,55,.14);
  }
  .tc-hero-grid {
    position: absolute; inset: 0; pointer-events: none;
    background-image:
      linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,191,255,.04) 1px, transparent 1px);
    background-size: 60px 60px;
    mask-image: radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 80%);
    -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 80%);
    animation: tcGridDrift 34s linear infinite;
  }
  .tc-hero-orb-l {
    position: absolute; top: 10%; left: -6%; width: 420px; height: 420px;
    border-radius: 50%; filter: blur(80px); pointer-events: none;
    background: radial-gradient(circle, rgba(212,175,55,.18), transparent 70%);
  }
  .tc-hero-orb-r {
    position: absolute; bottom: -8%; right: -6%; width: 480px; height: 480px;
    border-radius: 50%; filter: blur(80px); pointer-events: none;
    background: radial-gradient(circle, rgba(0,191,255,.16), transparent 70%);
  }
  .tc-hero-inner {
    position: relative; z-index: 2;
    max-width: 900px;
  }
  .tc-hero-badge {
    display: inline-flex; align-items: center; gap: 12px;
    padding: 7px 16px; margin-bottom: 2rem;
    border: 1px solid rgba(212,175,55,.3); border-radius: 999px;
    background: rgba(6,19,37,.6); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  }
  .tc-hero-badge-bracket { font-family: 'DM Mono', monospace; color:#FFFFF #F4C542; font-size: .82rem; }
  .tc-hero-badge-text { font-family: 'Cinzel', serif; font-size: .6rem; letter-spacing: .3em; color:#FFFFF #C0C0C0; }
  .tc-hero-h1 {
    font-family: 'Playfair Display', serif; font-weight: 600;
    font-size: clamp(2.4rem, 5.5vw, 4.4rem); line-height: 1.1;
    color:#FFFFF #F0EAD8; margin-bottom: 1.4rem;
  }
  .tc-hero-grad {
    background: linear-gradient(135deg, #B8860B 0%, #D4AF37 40%, #F4C542 68%, #00BFFF 100%);
    -webkit-background-clip: text; background-clip: text;
    -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic;
  }
  .tc-hero-sub {
    font-family: 'Cormorant Garamond', serif; font-weight: 300;
    font-size: clamp(1.05rem, 1.6vw, 1.22rem); line-height: 1.88;
    color:#FFFFF rgba(240,234,216,.65); max-width: 720px; margin-bottom: 1rem;
  }
  .tc-hero-meta {
    display: flex; align-items: center; flex-wrap: wrap; gap: 1.4rem;
    margin-top: 2rem; padding-top: 1.5rem;
    border-top: 1px solid rgba(212,175,55,.14);
  }
  .tc-hero-meta-item {
    display: flex; align-items: center; gap: 8px;
    font-family: 'DM Mono', monospace; font-size: .7rem; letter-spacing: .1em; color:#FFFFF rgba(192,192,192,.7);
  }
  .tc-hero-meta-dot { width: 6px; height: 6px; border-radius: 50%; background: #F4C542; opacity: .7; flex-shrink: 0; }
  .tc-hero-actions { display: flex; gap: .9rem; flex-wrap: wrap; margin-top: 2rem; }

  /* ── BUTTONS ── */
  .tc-btn-primary, .tc-btn-ghost {
    display: inline-flex; align-items: center; justify-content: center;
    min-height: 50px; padding: 0 26px;
    border-radius: 6px;
    font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase;
    text-decoration: none;
    transition: transform .22s ease, box-shadow .22s ease;
  }
  .tc-btn-primary {
    border: none;
    background: linear-gradient(135deg, #B8860B 0%, #D4AF37 55%, #F4C542 100%);
    color:#FFFFF #020B1E;
    box-shadow: 0 8px 26px rgba(212,175,55,.26);
  }
  .tc-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(244,197,66,.38); }
  .tc-btn-ghost {
    border: 1px solid rgba(212,175,55,.32);
    background: rgba(2,11,30,.18);
    color:#FFFFF #F0EAD8;
    backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  }
  .tc-btn-ghost:hover { transform: translateY(-2px); border-color:#FFFFF rgba(0,191,255,.5); color:#FFFFF #00BFFF; box-shadow: 0 8px 22px rgba(0,191,255,.14); }

  /* ── DOCUMENT LAYOUT ── */
  .tc-doc-wrap {
    max-width: 1280px; margin: 0 auto;
    padding: clamp(3rem, 6vw, 5rem) clamp(1.5rem, 5vw, 4rem);
    display: grid;
    grid-template-columns: 280px 1fr;
    gap: 4rem;
    align-items: start;
  }
  @media (max-width: 900px) {
    .tc-doc-wrap { grid-template-columns: 1fr; gap: 2rem; }
  }

  /* ── SIDEBAR ── */
  .tc-sidebar {
    position: sticky; top: 5rem;
    display: flex; flex-direction: column; gap: .25rem;
  }
  .tc-sidebar-title {
    font-family: 'Cinzel', serif; font-size: .58rem; font-weight: 600;
    letter-spacing: .3em; color:#FFFFF rgba(192,192,192,.5);
    text-transform: uppercase; padding: 0 12px; margin-bottom: .75rem;
  }
  .tc-toc-link {
    display: flex; align-items: center; gap: 10px;
    padding: 9px 12px;
    border-radius: 8px;
    text-decoration: none;
    transition: background .18s ease, border-color .18s ease;
    border: 1px solid transparent;
    cursor: pointer;
  }
  .tc-toc-link:hover { background: rgba(212,175,55,.06); border-color:#FFFFF rgba(212,175,55,.12); }
  .tc-toc-link.active {
    background: rgba(212,175,55,.08);
    border-color:#FFFFF rgba(212,175,55,.22);
  }
  .tc-toc-num {
    font-family: 'DM Mono', monospace; font-size: .6rem; letter-spacing: .08em;
    color:#FFFFF rgba(192,192,192,.4); flex-shrink: 0; width: 22px;
    transition: color .18s;
  }
  .tc-toc-link.active .tc-toc-num { color:#FFFFF #F4C542; }
  .tc-toc-label {
    font-family: 'Outfit', sans-serif; font-size: .78rem; font-weight: 400;
    color:#FFFFF rgba(240,234,216,.45); line-height: 1.4;
    transition: color .18s;
  }
  .tc-toc-link.active .tc-toc-label { color:#FFFFF #F0EAD8; font-weight: 500; }
  .tc-toc-pill {
    width: 3px; height: 3px; border-radius: 50%; background: #F4C542;
    margin-left: auto; opacity: 0; transition: opacity .18s;
  }
  .tc-toc-link.active .tc-toc-pill { opacity: 1; }

  /* sidebar divider */
  .tc-sidebar-divider {
    height: 1px; background: rgba(212,175,55,.1); margin: .75rem 12px;
  }
  .tc-sidebar-contact {
    margin-top: .5rem; padding: 14px 14px;
    border: 1px solid rgba(212,175,55,.16); border-radius: 12px;
    background: rgba(6,19,37,.5);
  }
  .tc-sidebar-contact p {
    font-family: 'Cormorant Garamond', serif; font-size: .92rem; font-weight: 300;
    color:#FFFFF rgba(240,234,216,.5); line-height: 1.6; margin-bottom: .6rem;
  }
  .tc-sidebar-contact a {
    font-family: 'Cinzel', serif; font-size: .58rem; letter-spacing: .18em;
    color:#FFFFF #D4AF37; text-decoration: none; text-transform: uppercase;
    border-bottom: 1px solid rgba(212,175,55,.3); padding-bottom: 1px;
    transition: color .18s;
  }
  .tc-sidebar-contact a:hover { color:#FFFFF #00BFFF; border-color:#FFFFF rgba(0,191,255,.4); }

  /* ── DOCUMENT CONTENT ── */
  .tc-doc-content {
    display: flex; flex-direction: column; gap: 0;
  }

  /* ── SECTION ── */
  .tc-section {
    padding: 2.8rem 0;
    border-bottom: 1px solid rgba(212,175,55,.1);
    scroll-margin-top: 5rem;
  }
  .tc-section:last-child { border-bottom: none; }

  .tc-sec-header {
    display: flex; align-items: flex-start; gap: 1.2rem;
    margin-bottom: 1.5rem;
  }
  .tc-sec-num {
    font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .14em;
    color:#FFFFF #C9A84C;
    padding: 6px 10px;
    border: 1px solid rgba(212,175,55,.22); border-radius: 6px;
    background: rgba(212,175,55,.04);
    flex-shrink: 0; margin-top: 5px;
  }
  .tc-sec-title {
    font-family: 'Playfair Display', serif; font-size: clamp(1.5rem, 2.8vw, 2rem);
    font-weight: 600; color:#FFFFF #F0EAD8; line-height: 1.2;
  }

  .tc-sec-body {
    font-family: 'Cormorant Garamond', serif; font-weight: 300;
    font-size: clamp(1.05rem, 1.5vw, 1.18rem); line-height: 1.88;
    color:#FFFFF rgba(240,234,216,.68);
  }
  .tc-sec-body p + p { margin-top: 1rem; }
  .tc-sec-body strong {
    font-family: 'Outfit', sans-serif; font-weight: 500;
    color:#FFFFF rgba(240,234,216,.82); font-size: .92em;
  }

  /* ── LIST ── */
  .tc-list {
    display: flex; flex-direction: column; gap: .75rem;
    margin-top: 1.25rem;
    padding: 1.25rem 1.4rem;
    border: 1px solid rgba(212,175,55,.14); border-radius: 12px;
    background: rgba(6,19,37,.4);
  }
  .tc-list-item {
    display: flex; align-items: flex-start; gap: 12px;
    font-family: 'Outfit', sans-serif; font-size: .86rem; font-weight: 400;
    color:#FFFFF rgba(240,234,216,.72); line-height: 1.6;
  }
  .tc-list-dot {
    width: 6px; height: 6px; border-radius: 50%; background: #F4C542;
    box-shadow: 0 0 8px rgba(244,197,66,.5); flex-shrink: 0; margin-top: 7px;
  }
  .tc-list-dot.blue { background: #00BFFF; box-shadow: 0 0 8px rgba(0,191,255,.5); }

  /* ── CALLOUT BOX ── */
  .tc-callout {
    margin-top: 1.25rem; padding: 1.2rem 1.4rem;
    border-left: 2px solid #F4C542;
    border-radius: 0 10px 10px 0;
    background: rgba(212,175,55,.05);
  }
  .tc-callout.blue { border-left-color:#FFFFF #00BFFF; background: rgba(0,191,255,.04); }
  .tc-callout p {
    font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; font-weight: 400;
    color:#FFFFF rgba(240,234,216,.72); line-height: 1.8; font-style: italic;
  }

  /* ── CLOSING CTA ── */
  .tc-closing {
    margin-top: 1rem; padding: 2.4rem;
    border: 1px solid rgba(212,175,55,.2); border-radius: 18px;
    background: linear-gradient(160deg, rgba(6,19,37,.84), rgba(2,11,30,.96));
    text-align: center;
  }
  .tc-closing h3 {
    font-family: 'Playfair Display', serif; font-size: clamp(1.4rem, 2.5vw, 1.9rem);
    color:#FFFFF #F0EAD8; margin-bottom: .75rem; line-height: 1.24;
  }
  .tc-closing p {
    font-family: 'Cormorant Garamond', serif; font-weight: 300;
    font-size: 1.08rem; line-height: 1.8; color:#FFFFF rgba(240,234,216,.6);
    max-width: 580px; margin: 0 auto 1.6rem;
  }
  .tc-closing-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }

  /* ── MOBILE SIDEBAR ── */
  .tc-mobile-toc {
    display: none;
    padding: 1.2rem; border: 1px solid rgba(212,175,55,.18); border-radius: 14px;
    background: rgba(6,19,37,.6); backdrop-filter: blur(12px);
    margin-bottom: 2rem;
  }
  .tc-mobile-toc-title {
    font-family: 'Cinzel', serif; font-size: .6rem; letter-spacing: .28em;
    color:#FFFFF rgba(192,192,192,.5); margin-bottom: .7rem; text-transform: uppercase;
  }
  .tc-mobile-toc select {
    width: 100%;
    background: rgba(2,11,30,.7); border: 1px solid rgba(212,175,55,.22);
    color:#FFFFF #F0EAD8; border-radius: 6px; padding: 10px 12px;
    font-family: 'Outfit', sans-serif; font-size: .85rem;
    outline: none; cursor: pointer;
    appearance: none; -webkit-appearance: none;
  }
  @media (max-width: 900px) {
    .tc-sidebar { display: none; }
    .tc-mobile-toc { display: block; }
  }
`;

/* ─── HERO ─── */
function TermsHero() {
  const mounted = useMounted();
  const anim = (delay = 0) => ({
    animation: mounted ? `tcFadeUp .9s ${delay}s ease both` : "none",
    opacity: mounted ? undefined : 0,
  });

  return (
    <section className="tc-hero">
      <style>{SHARED_CSS}</style>
      <div aria-hidden className="tc-hero-grid" />
      <div aria-hidden className="tc-hero-orb-l" />
      <div aria-hidden className="tc-hero-orb-r" />

      <div className="tc-hero-inner">
        <div className="tc-hero-badge" style={anim(0)}>
          <span className="tc-hero-badge-bracket">[</span>
          <span className="tc-hero-badge-text">TERMS & CONDITIONS · METASYNEXA CAPITAL</span>
          <span className="tc-hero-badge-bracket">]</span>
        </div>

        <h1 className="tc-hero-h1" style={anim(0.14)}>
          Terms of Participation<br />
          <span className="tc-hero-grad">and Platform Use.</span>
        </h1>

        <p className="tc-hero-sub" style={anim(0.28)}>
          These Terms &amp; Conditions govern the use of the MetaSynexa Capital framework,
          corporate ecosystem, and all related services, communications, and participation
          structures.
        </p>

        <div className="tc-hero-meta" style={anim(0.4)}>
          <span className="tc-hero-meta-item">
            <span className="tc-hero-meta-dot" />
            Last Updated: January 2025
          </span>
          <span className="tc-hero-meta-item">
            <span className="tc-hero-meta-dot" />
            12 Sections
          </span>
          <span className="tc-hero-meta-item">
            <span className="tc-hero-meta-dot" />
            Effective Immediately
          </span>
        </div>

        <div className="tc-hero-actions" style={anim(0.52)}>
          <a href="#s1" className="tc-btn-primary">Read Full Terms</a>
          <Link to="/contact" className="tc-btn-ghost">Contact Our Team</Link>
        </div>
      </div>
    </section>
  );
}

/* ─── SIDEBAR ─── */
function Sidebar({ activeId }) {
  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <aside className="tc-sidebar">
      <div className="tc-sidebar-title">Contents</div>
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          className={`tc-toc-link${activeId === s.id ? " active" : ""}`}
          onClick={() => scrollTo(s.id)}
          aria-current={activeId === s.id ? "true" : undefined}
        >
          <span className="tc-toc-num">{s.num}</span>
          <span className="tc-toc-label">{s.title}</span>
          <span className="tc-toc-pill" aria-hidden />
        </button>
      ))}

      <div className="tc-sidebar-divider" />

      <div className="tc-sidebar-contact">
        <p>Questions about these terms?</p>
        <Link to="/contact">Get in touch →</Link>
      </div>
    </aside>
  );
}

/* ─── MOBILE TOC SELECT ─── */
function MobileTOC({ activeId }) {
  const handleChange = (e) => {
    const el = document.getElementById(e.target.value);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <div className="tc-mobile-toc">
      <div className="tc-mobile-toc-title">Jump to Section</div>
      <select value={activeId} onChange={handleChange} aria-label="Navigate to section">
        {SECTIONS.map((s) => (
          <option key={s.id} value={s.id}>{s.num}. {s.title}</option>
        ))}
      </select>
    </div>
  );
}

/* ─── SECTION WRAPPER ─── */
function Section({ id, num, title, children }) {
  return (
    <section id={id} className="tc-section">
      <div className="tc-sec-header">
        <span className="tc-sec-num">{num}</span>
        <h2 className="tc-sec-title">{title}</h2>
      </div>
      {children}
    </section>
  );
}

/* ─── DOCUMENT CONTENT ─── */
function DocContent() {
  return (
    <div className="tc-doc-content">

      <Section id="s1" num="01" title="Nature of the Framework">
        <div className="tc-sec-body">
          <p>
            MetaSynexa Capital operates as a <strong>private portfolio participation
            framework</strong> designed for structured market participation and corporate growth
            ecosystem engagement. Participation is private, selective, and governed by internal
            operational standards.
          </p>
          <p>
            MetaSynexa Capital does not position itself as a public investment solicitation
            platform or guaranteed return model. All activities within the framework are
            conducted under defined internal governance protocols.
          </p>
        </div>
        <div className="tc-callout">
          <p>
            By accessing or participating in the MetaSynexa Capital framework, users acknowledge
            that they have read, understood, and accepted these terms in their entirety.
          </p>
        </div>
      </Section>

      <Section id="s2" num="02" title="Eligibility for Participation">
        <div className="tc-sec-body">
          <p>
            Participation within the MetaSynexa Capital ecosystem is subject to internal
            eligibility standards. MetaSynexa Capital reserves the right to approve or decline
            participation at its sole discretion, without obligation to provide reasons.
          </p>
          <p>Eligibility verification includes but is not limited to:</p>
        </div>
        <div className="tc-list">
          {["Registration procedures and documented intent","Identity verification through authorized channels","Internal review and eligibility assessment","Participation approval protocols"].map((item, i) => (
            <div key={i} className="tc-list-item">
              <span className="tc-list-dot" aria-hidden />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="s3" num="03" title="Participation Framework">
        <div className="tc-sec-body">
          <p>
            Capital participation operates under structured internal frameworks defined by
            selected participation models. Participants must adhere to the terms of their
            specific selected model throughout the participation cycle.
          </p>
          <p>Participation frameworks include:</p>
        </div>
        <div className="tc-list">
          {["Portfolio activation and onboarding","Defined participation cycles with fixed durations","Capital allocation structures per selected model","Performance-linked operational models","Internal completion and review frameworks"].map((item, i) => (
            <div key={i} className="tc-list-item">
              <span className="tc-list-dot blue" aria-hidden />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="s4" num="04" title="Performance Disclaimer">
        <div className="tc-sec-body">
          <p>
            All operational performance targets, projections, or participation structures remain
            <strong> market-linked and non-guaranteed</strong>. MetaSynexa Capital does not
            guarantee fixed profits, assured returns, guaranteed income, or predictable market
            outcomes.
          </p>
          <p>
            Performance depends on market conditions, operational execution, and financial
            market behavior at the time of participation. Historical performance, where
            referenced, does not imply or guarantee future results.
          </p>
        </div>
        <div className="tc-callout blue">
          <p>
            Past performance data is provided for informational purposes only and shall not be
            construed as a representation of future performance or returns.
          </p>
        </div>
      </Section>

      <Section id="s5" num="05" title="Risk Acceptance">
        <div className="tc-sec-body">
          <p>
            By participating in MetaSynexa Capital, participants explicitly acknowledge and
            accept that financial market participation involves inherent risk, including the
            possibility of partial or total capital loss.
          </p>
          <p>
            Participants are solely responsible for understanding the risk disclosure framework
            before participation confirmation. MetaSynexa Capital strongly recommends that all
            participants review the full Risk Disclosure document prior to any capital commitment.
          </p>
        </div>
      </Section>

      <Section id="s6" num="06" title="Payment & Activation Fees">
        <div className="tc-sec-body">
          <p>
            Portfolio activation fees and participation-related charges are defined under the
            applicable participation framework selected by the participant. All fees are subject
            to internal operational policies.
          </p>
          <p>
            All fees and charges <strong>must be reviewed and acknowledged</strong> before
            participation confirmation. MetaSynexa Capital shall not be liable for losses
            arising from participation where fee terms were not fully reviewed.
          </p>
        </div>
      </Section>

      <Section id="s7" num="07" title="Participation Cycle & Completion">
        <div className="tc-sec-body">
          <p>
            Participation frameworks operate under defined cycle durations established at
            the time of activation. Completion, review, extension, or renewal options remain
            subject to internal framework terms and operational policies.
          </p>
          <p>
            Cycle outcomes may vary based on operational and market conditions. Early
            withdrawal, cycle modification, or termination shall be governed by the applicable
            participation framework terms.
          </p>
        </div>
      </Section>

      <Section id="s8" num="08" title="Corporate Growth Network">
        <div className="tc-sec-body">
          <p>
            Participation in the Corporate Growth Network operates under separate internal
            operational standards distinct from portfolio participation. Corporate growth
            outcomes remain performance-dependent and are not guaranteed.
          </p>
          <p>Growth participation may include:</p>
        </div>
        <div className="tc-list">
          {["Business development contribution","Structured onboarding participation","Incentive eligibility standards","Performance-based participation frameworks"].map((item, i) => (
            <div key={i} className="tc-list-item">
              <span className="tc-list-dot" aria-hidden />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="s9" num="09" title="Career Participation">
        <div className="tc-sec-body">
          <p>
            Corporate career opportunities within MetaSynexa Capital remain subject to internal
            recruitment standards, role availability, performance evaluation, and operational
            requirements.
          </p>
          <p>
            Career progression is <strong>not automatic</strong> and remains entirely
            performance-based. Acceptance into career programs does not constitute an
            employment contract or guarantee of continued engagement.
          </p>
        </div>
      </Section>

      <Section id="s10" num="10" title="Internal Policy & Intellectual Property">
        <div className="tc-sec-body">
          <p>
            MetaSynexa Capital reserves the right to modify internal operational policies,
            participation standards, and ecosystem rules as required for operational governance,
            with or without prior notice to participants.
          </p>
          <p>
            All brand assets, proprietary systems, frameworks, methodologies, and materials
            remain the exclusive <strong>intellectual property of MetaSynexa Capital</strong>.
            Unauthorized reproduction, distribution, or use of any MetaSynexa Capital
            intellectual property is strictly prohibited.
          </p>
        </div>
        <div className="tc-callout">
          <p>
            Participants may be required to maintain confidentiality regarding internal
            frameworks and operational structures. All official communication must occur
            through authorized channels only.
          </p>
        </div>
      </Section>

      <Section id="s11" num="11" title="Liability & Governing Principles">
        <div className="tc-sec-body">
          <p>
            MetaSynexa Capital shall not be held responsible for financial losses, indirect
            damages, consequential losses, or market-based outcomes arising from participation.
            Participation is undertaken at the participant's own risk and discretion.
          </p>
          <p>
            Participation may be suspended or terminated where internal policy violations,
            compliance concerns, or conduct issues arise. The governing principles of all
            participation include:
          </p>
        </div>
        <div className="tc-list">
          {["Discipline in adherence to framework terms","Governance through internal operational standards","Accountability for individual participation decisions","Strategic execution within defined operational models","Professional conduct across all ecosystem interactions"].map((item, i) => (
            <div key={i} className="tc-list-item">
              <span className={`tc-list-dot${i % 2 === 0 ? "" : " blue"}`} aria-hidden />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="s12" num="12" title="Final Acknowledgment">
        <div className="tc-sec-body">
          <p>
            By accessing or participating in MetaSynexa Capital, users acknowledge acceptance
            of these Terms &amp; Conditions and agree to comply with the operational framework
            and internal ecosystem standards in full.
          </p>
          <p>
            MetaSynexa Capital is committed to operating through <strong>disciplined
            governance</strong>, structured operational systems, and transparent ecosystem
            standards. Participation requires understanding, discipline, and responsible
            decision-making at all levels.
          </p>
        </div>

        <div className="tc-closing">
          <h3>Structured governance. Transparent standards.<br /><span style={{ fontStyle: "italic", background: "linear-gradient(135deg,#D4AF37,#F4C542,#00BFFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Responsible decision-making.</span></h3>
          <p>
            If you have questions about these terms or require clarification on any
            participation structure, our team is available through official channels.
          </p>
          <div className="tc-closing-actions">
            <Link to="/risk-disclosure" className="tc-btn-primary">View Risk Disclosure</Link>
            <Link to="/contact" className="tc-btn-ghost">Contact Us</Link>
          </div>
        </div>
      </Section>
    </div>
  );
}

/* ─── ROOT ─── */
export default function TermsConditions() {
  const sectionIds = SECTIONS.map((s) => s.id);
  const activeId = useActiveSection(sectionIds);
  const progress = useScrollProgress();

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="tc-body">
      {/* Reading progress bar */}
      <div className="tc-progress" style={{ width: `${progress}%` }} aria-hidden />

      <MetaHeader />
      <main>
        <TermsHero />

        {/* Document body */}
        <div className="tc-doc-wrap">
          <Sidebar activeId={activeId} />
          <div>
            <MobileTOC activeId={activeId} />
            <DocContent />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}