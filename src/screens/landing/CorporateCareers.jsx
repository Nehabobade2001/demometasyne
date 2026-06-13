import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import MetaHeader from "../../components/Screen/Landing/MetaHeader";
import Footer from "../../components/Screen/Landing/Footer";

function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, on];
}

function CareersHero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="cc-hero">
      <div aria-hidden className="cc-hero-grid" />
      <div aria-hidden className="cc-hero-vignette" />
      <div aria-hidden className="cc-hero-orb cc-hero-orb-l" />
      <div aria-hidden className="cc-hero-orb cc-hero-orb-r" />

      <svg aria-hidden className="cc-hero-mark" viewBox="0 0 620 420" fill="none">
        <defs>
          <linearGradient id="cc-path" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4C542" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#00BFFF" stopOpacity="0.42" />
          </linearGradient>
        </defs>
        <path d="M110 330 L190 278 L270 228 L350 180 L430 132 L510 88" stroke="url(#cc-path)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
        {[110, 190, 270, 350, 430, 510].map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy={[330, 278, 228, 180, 132, 88][i]} r="22" fill="rgba(2,11,30,.72)" stroke="rgba(212,175,55,.2)" />
            <circle cx={cx} cy={[330, 278, 228, 180, 132, 88][i]} r="9" fill={i % 2 === 0 ? "#F4C542" : "#00BFFF"} opacity="0.72" />
          </g>
        ))}
        <rect x="92" y="314" width="36" height="36" rx="8" fill="rgba(244,197,66,.08)" stroke="rgba(244,197,66,.16)" />
        <rect x="172" y="262" width="36" height="36" rx="8" fill="rgba(0,191,255,.08)" stroke="rgba(0,191,255,.16)" />
        <rect x="252" y="212" width="36" height="36" rx="8" fill="rgba(244,197,66,.08)" stroke="rgba(244,197,66,.16)" />
        <rect x="332" y="164" width="36" height="36" rx="8" fill="rgba(0,191,255,.08)" stroke="rgba(0,191,255,.16)" />
        <rect x="412" y="116" width="36" height="36" rx="8" fill="rgba(244,197,66,.08)" stroke="rgba(244,197,66,.16)" />
        <rect x="492" y="72" width="36" height="36" rx="8" fill="rgba(0,191,255,.08)" stroke="rgba(0,191,255,.16)" />
      </svg>

      <div className="cc-hero-inner">
        <div className="cc-hero-eb" style={{ animation: mounted ? "ccFadeUp .8s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span className="cc-hero-eb-bk">[</span>
          <span className="cc-hero-eb-tx">CORPORATE CAREERS · METASYNEXA CAPITAL</span>
          <span className="cc-hero-eb-bk">]</span>
        </div>

        <h1 className="cc-hero-h1" style={{ animation: mounted ? "ccFadeUp 1s .15s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          Build a Career in a
          <br />
          <span className="cc-hero-grad">Structured Financial Intelligence Ecosystem.</span>
        </h1>

        <p className="cc-hero-sub" style={{ animation: mounted ? "ccFadeUp 1s .35s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          MetaSynexa Capital offers structured corporate career opportunities for individuals who
          want to build professional growth pathways within a modern financial intelligence
          ecosystem. Career growth here is built through discipline, contribution, and leadership
          development.
        </p>

        <div className="cc-hero-actions" style={{ animation: mounted ? "ccFadeUp 1s .52s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <a href="#career-process" className="cc-btn-primary">Apply for Opportunities</a>
          <Link to="/contact" className="cc-btn-ghost">Connect with Our Team</Link>
        </div>

        <div className="cc-hero-meta" style={{ animation: mounted ? "ccFadeUp 1s .68s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span><i /> Leadership Development</span>
          <span><i /> Performance-Based Advancement</span>
          <span><i /> Long-Term Growth Pathways</span>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@400;500;600&display=swap');

        @keyframes ccFadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes ccGridShift { 0% { background-position: 0 0, 0 0; } 100% { background-position: 60px 60px, 60px 60px; } }
        @keyframes ccFloat { 0%,100% { transform: translate(-50%, -50%) translateY(0); } 50% { transform: translate(-50%, -50%) translateY(-10px); } }
        @keyframes ccPulse { 0%,100% { opacity: .5; transform: scale(1); } 50% { opacity: 1; transform: scale(.92); } }

        .cc-hero { position: relative; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 8rem 0 5rem; background: linear-gradient(160deg, #020B1E 0%, #07172C 45%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cc-hero-grid { position: absolute; inset: 0; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 28%, transparent 80%);
          -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 28%, transparent 80%);
          animation: ccGridShift 34s linear infinite;
        }
        .cc-hero-vignette { position: absolute; inset: 0; background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(2,11,30,.02) 0%, rgba(2,11,30,.36) 58%, rgba(2,11,30,.82) 100%); }
        .cc-hero-orb { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(72px); }
        .cc-hero-orb-l { top: 15%; left: -8%; width: 450px; height: 450px; background: radial-gradient(circle, rgba(212,175,55,.16), transparent 70%); }
        .cc-hero-orb-r { bottom: 12%; right: -8%; width: 500px; height: 500px; background: radial-gradient(circle, rgba(0,191,255,.15), transparent 70%); }
        .cc-hero-mark { position: absolute; top: 54%; left: 50%; width: min(78vw, 840px); transform: translate(-50%, -50%); opacity: .54; pointer-events: none; animation: ccFloat 10s ease-in-out infinite; filter: drop-shadow(0 0 34px rgba(244,197,66,.08)); }

        .cc-hero-inner { position: relative; z-index: 2; max-width: 1100px; padding: 0 clamp(1.25rem, 5vw, 4rem); text-align: center; }
        .cc-hero-eb { display: inline-flex; align-items: center; gap: 14px; padding: 8px 18px; margin-bottom: 2rem; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; background: linear-gradient(135deg, rgba(6,19,37,.7), rgba(2,11,30,.78)); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
        .cc-hero-eb-bk { font-family: 'DM Mono', monospace; color:#FFFFF #F4C542; font-size: .85rem; }
        .cc-hero-eb-tx { font-family: 'Cinzel', serif; font-size: .65rem; font-weight: 600; letter-spacing: .31em; color:#FFFFF #C0C0C0; }
        .cc-hero-h1 { font-family: 'Playfair Display', serif; font-weight: 600; font-size: clamp(2.35rem, 5.7vw, 4.7rem); line-height: 1.08; color:#FFFFF #F0EAD8; margin: 0 0 1.5rem; }
        .cc-hero-grad { background: linear-gradient(135deg, #B8860B 0%, #D4AF37 35%, #F4C542 64%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .cc-hero-sub { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(1.08rem, 1.7vw, 1.28rem); line-height: 1.84; color:#FFFFF rgba(240,234,216,.68); max-width: 920px; margin: 0 auto; }
        .cc-hero-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 2.4rem; }
        .cc-btn-primary, .cc-btn-ghost { display: inline-flex; align-items: center; justify-content: center; min-height: 54px; padding: 0 28px; border-radius: 6px; font-family: 'Cinzel', serif; font-size: .72rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; text-decoration: none; cursor: pointer; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease, color .25s ease; }
        .cc-btn-primary { border: none; background: linear-gradient(135deg, #B8860B 0%, #D4AF37 55%, #F4C542 100%); color:#FFFFF #020B1E; box-shadow: 0 10px 28px rgba(212,175,55,.26); }
        .cc-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 14px 34px rgba(244,197,66,.38), 0 0 20px rgba(0,191,255,.15); }
        .cc-btn-ghost { border: 1px solid rgba(212,175,55,.35); background: rgba(2,11,30,.22); color:#FFFFF #F0EAD8; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
        .cc-btn-ghost:hover { transform: translateY(-2px); border-color:#FFFFF rgba(0,191,255,.58); box-shadow: 0 10px 24px rgba(0,191,255,.16); color:#FFFFF #00BFFF; }
        .cc-hero-meta { display: inline-flex; gap: 1.25rem; flex-wrap: wrap; justify-content: center; margin-top: 2.3rem; }
        .cc-hero-meta span { display: inline-flex; align-items: center; gap: 8px; font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color:#FFFFF #C0C0C0; }
        .cc-hero-meta i { width: 6px; height: 6px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.6); animation: ccPulse 2.4s ease-in-out infinite; }
        .cc-hero-meta span:nth-child(2) i { background: #00BFFF; box-shadow: 0 0 10px rgba(0,191,255,.62); }

        @media (max-width: 720px) {
          .cc-hero { min-height: auto; padding-top: 7rem; }
          .cc-hero-mark { width: 132vw; opacity: .44; }
          .cc-hero-eb-tx { letter-spacing: .22em; }
        }
      `}</style>
    </section>
  );
}

function GrowthFramework() {
  const [ref, on] = useReveal();
  const points = [
    "Structured professional growth",
    "Leadership development",
    "Performance-based advancement",
    "Business development opportunities",
    "Corporate recognition systems",
    "Long-term growth pathways",
  ];

  return (
    <section ref={ref} className="cc-growth">
      <div className="cc-growth-inner">
        <div className="cc-head" style={{ animation: on ? "ccFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cc-head-eb">WHY BUILD YOUR CAREER WITH METASYNEXA CAPITAL</span>
          <h2 className="cc-head-h2">A Career Framework Designed for <span className="cc-head-grad">Growth.</span></h2>
          <p className="cc-head-sub">
            MetaSynexa Capital combines financial intelligence, corporate expansion, and leadership
            systems into one integrated professional ecosystem. We believe professional growth
            should be structured, measurable, and rewarding.
          </p>
        </div>

        <div className="cc-growth-grid">
          {points.map((point, i) => (
            <article
              key={point}
              className="cc-growth-card"
              style={{ animation: on ? `ccFadeUp .85s ${0.12 + i * 0.08}s ease both` : "none", opacity: on ? undefined : 0 }}
            >
              <span className="cc-growth-num">{String(i + 1).padStart(2, "0")}</span>
              <p>{point}</p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .cc-growth { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #020B1E 0%, #061325 100%); font-family: 'Outfit', sans-serif; }
        .cc-growth-inner { max-width: 1180px; margin: 0 auto; }
        .cc-head { text-align: center; max-width: 860px; margin: 0 auto 3rem; }
        .cc-head-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color:#FFFFF #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.28); border-radius: 999px; margin-bottom: 1.25rem; }
        .cc-head-h2 { font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4vw, 3rem); color:#FFFFF #F0EAD8; line-height: 1.16; margin: 0 0 1rem; }
        .cc-head-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .cc-head-sub { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.8; color:#FFFFF rgba(240,234,216,.62); font-weight: 300; margin: 0; }
        .cc-growth-grid { display: grid; gap: 1.2rem; grid-template-columns: 1fr; }
        @media (min-width: 760px) { .cc-growth-grid { grid-template-columns: 1fr 1fr; } }
        @media (min-width: 1080px) { .cc-growth-grid { grid-template-columns: repeat(3, 1fr); } }
        .cc-growth-card { position: relative; padding: 1.5rem; border-radius: 16px; background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.94)); border: 1px solid rgba(212,175,55,.18); box-shadow: 0 20px 56px rgba(2,11,30,.48); overflow: hidden; }
        .cc-growth-card::before { content: ""; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(244,197,66,.06), transparent 40%, rgba(0,191,255,.06)); pointer-events: none; }
        .cc-growth-num { position: relative; display: inline-block; font-family: 'Playfair Display', serif; font-size: 2.1rem; color:#FFFFF transparent; -webkit-text-stroke: 1px rgba(212,175,55,.34); margin-bottom: .6rem; }
        .cc-growth-card p { position: relative; font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.75; color:#FFFFF rgba(240,234,216,.66); font-weight: 300; margin: 0; }
      `}</style>
    </section>
  );
}

function PhilosophyAndOpportunities() {
  const [ref, on] = useReveal();
  const roles = [
    {
      title: "Business Development",
      body: "Supporting ecosystem growth through strategic relationship development and member onboarding.",
    },
    {
      title: "Corporate Growth Operations",
      body: "Supporting internal growth systems and operational expansion initiatives.",
    },
    {
      title: "Leadership Development Roles",
      body: "Structured pathways for individuals seeking higher corporate responsibility and leadership progression.",
    },
    {
      title: "Strategic Expansion Support",
      body: "Supporting business ecosystem expansion across operational regions.",
    },
  ];

  return (
    <section ref={ref} className="cc-ph">
      <div aria-hidden className="cc-ph-orb cc-ph-orb-l" />
      <div aria-hidden className="cc-ph-orb cc-ph-orb-r" />

      <div className="cc-ph-inner">
        <div className="cc-ph-copy" style={{ animation: on ? "ccFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cc-head-eb">CAREER PHILOSOPHY</span>
          <h2 className="cc-head-h2">Performance Creates <span className="cc-head-grad">Progress.</span></h2>
          <p className="cc-head-sub">
            At MetaSynexa Capital, career progression is built on contribution, performance, and
            leadership capability. We do not operate on random growth systems. We follow
            structured corporate progression models designed to recognize effort, reward
            performance, and build leadership capacity.
          </p>
          <p className="cc-ph-note">Growth is earned through contribution and discipline.</p>
        </div>

        <div className="cc-role-grid">
          {roles.map((role, i) => (
            <article
              key={role.title}
              className="cc-role-card"
              style={{ animation: on ? `ccFadeUp .85s ${0.14 + i * 0.08}s ease both` : "none", opacity: on ? undefined : 0 }}
            >
              <h3>{role.title}</h3>
              <p>{role.body}</p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .cc-ph { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #061325 0%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cc-ph-orb { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
        .cc-ph-orb-l { top: -10%; left: -10%; width: 520px; height: 520px; background: radial-gradient(circle, rgba(212,175,55,.14), transparent 70%); }
        .cc-ph-orb-r { bottom: -14%; right: -10%; width: 560px; height: 560px; background: radial-gradient(circle, rgba(0,191,255,.13), transparent 70%); }
        .cc-ph-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; display: grid; gap: 2rem; align-items: start; }
        @media (min-width: 980px) { .cc-ph-inner { grid-template-columns: .88fr 1.12fr; } }
        .cc-ph-copy { max-width: 520px; }
        .cc-ph-note { font-family: 'Cinzel', serif; font-size: .72rem; letter-spacing: .22em; text-transform: uppercase; color:#FFFFF#FFFFF #F4C542; margin-top: 1.4rem; }
        .cc-role-grid { display: grid; gap: 1.2rem; grid-template-columns: 1fr; }
        @media (min-width: 760px) { .cc-role-grid { grid-template-columns: 1fr 1fr; } }
        .cc-role-card { position: relative; padding: 1.55rem; border-radius: 16px; background: linear-gradient(160deg, rgba(6,19,37,.8), rgba(2,11,30,.94)); border: 1px solid rgba(212,175,55,.18); box-shadow: 0 22px 56px rgba(2,11,30,.48); }
        .cc-role-card h3 { font-family: 'Playfair Display', serif; font-size: 1.28rem; color:#FFFFF#FFFFF #F0EAD8; margin: 0 0 .6rem; }
        .cc-role-card p { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; line-height: 1.72; color:#FFFFF#FFFFF rgba(240,234,216,.64); font-weight: 300; margin: 0; }
      `}</style>
    </section>
  );
}

function LeadershipPath() {
  const [ref, on] = useReveal();
  const steps = [
    {
      title: "Financial Associate",
      body: "The foundation-level professional role focused on growth contribution and operational support.",
    },
    {
      title: "Financial Manager",
      body: "A leadership-focused role designed for team development and strategic business support.",
    },
    {
      title: "Senior Financial Manager",
      body: "An advanced corporate growth role focused on structured leadership contribution.",
    },
    {
      title: "Financial Director",
      body: "A strategic leadership role focused on broader ecosystem growth and operational responsibility.",
    },
    {
      title: "Senior Financial Director",
      body: "A senior-level leadership role designed for high-performing strategic contributors.",
    },
    {
      title: "Chief Financial Director",
      body: "The highest structured corporate leadership position within the MetaSynexa Capital ecosystem.",
    },
  ];

  return (
    <section ref={ref} className="cc-path">
      <div className="cc-path-inner">
        <div className="cc-head" style={{ animation: on ? "ccFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cc-head-eb">LEADERSHIP GROWTH PATH</span>
          <h2 className="cc-head-h2">A Structured Career Progression <span className="cc-head-grad">Framework.</span></h2>
          <p className="cc-head-sub">
            MetaSynexa Capital follows a structured leadership development model designed to
            create measurable corporate progression.
          </p>
        </div>

        <div className="cc-path-grid">
          {steps.map((step, i) => (
            <article
              key={step.title}
              className="cc-path-card"
              style={{ animation: on ? `ccFadeUp .9s ${0.1 + i * 0.08}s ease both` : "none", opacity: on ? undefined : 0 }}
            >
              <span className="cc-path-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .cc-path { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #020B1E 0%, #07172C 100%); font-family: 'Outfit', sans-serif; }
        .cc-path-inner { max-width: 1180px; margin: 0 auto; }
        .cc-path-grid { display: grid; gap: 1.25rem; grid-template-columns: 1fr; }
        @media (min-width: 760px) { .cc-path-grid { grid-template-columns: 1fr 1fr; } }
        @media (min-width: 1080px) { .cc-path-grid { grid-template-columns: repeat(3, 1fr); } }
        .cc-path-card { position: relative; padding: 1.65rem; border-radius: 16px; background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.94)); border: 1px solid rgba(212,175,55,.18); box-shadow: 0 22px 58px rgba(2,11,30,.5); overflow: hidden; }
        .cc-path-card::before { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(244,197,66,.05), transparent 45%, rgba(0,191,255,.05)); pointer-events: none; }
        .cc-path-num { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 50%; margin-bottom: .95rem; border: 1px solid rgba(212,175,55,.3); background: rgba(244,197,66,.06); color:#FFFFF#FFFFF #F4C542; font-family: 'DM Mono', monospace; font-size: .72rem; letter-spacing: .14em; }
        .cc-path-card h3 { position: relative; font-family: 'Playfair Display', serif; font-size: 1.32rem; color:#FFFFF#FFFFF #F0EAD8; margin: 0 0 .65rem; }
        .cc-path-card p { position: relative; font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; line-height: 1.72; color:#FFFFF#FFFFF rgba(240,234,216,.64); font-weight: 300; margin: 0; }
      `}</style>
    </section>
  );
}

function DevelopmentAndCulture() {
  const [ref, on] = useReveal();
  const development = [
    "Leadership recognition systems",
    "Performance-based advancement",
    "Strategic growth opportunities",
    "Corporate incentive structures",
    "Professional recognition frameworks",
    "Structured progression models",
  ];
  const culture = [
    { title: "Discipline", body: "Structured execution and professional accountability." },
    { title: "Integrity", body: "Transparent conduct and responsible contribution." },
    { title: "Leadership", body: "Building responsibility through performance." },
    { title: "Innovation", body: "Combining human capability with digital intelligence." },
    { title: "Growth", body: "Supporting professional and organizational advancement." },
  ];

  return (
    <section ref={ref} className="cc-dc">
      <div aria-hidden className="cc-dc-grid" />
      <div className="cc-dc-inner">
        <div className="cc-dc-block" style={{ animation: on ? "ccFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cc-head-eb">PROFESSIONAL DEVELOPMENT</span>
          <h2 className="cc-head-h2">More Than a Role. <span className="cc-head-grad">A Structured Growth Journey.</span></h2>
          <p className="cc-head-sub">Career growth should create long-term professional value.</p>
          <div className="cc-dev-list">
            {development.map((item) => (
              <span key={item}><i /> {item}</span>
            ))}
          </div>
        </div>

        <div className="cc-dc-block" style={{ animation: on ? "ccFadeUp .85s .15s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cc-head-eb">CORPORATE CULTURE</span>
          <h2 className="cc-head-h2">Built on Discipline, Integrity, and <span className="cc-head-grad">Growth.</span></h2>
          <div className="cc-culture-grid">
            {culture.map((item, i) => (
              <article
                key={item.title}
                className="cc-culture-card"
                style={{ animation: on ? `ccFadeUp .85s ${0.22 + i * 0.08}s ease both` : "none", opacity: on ? undefined : 0 }}
              >
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .cc-dc { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #07172C 0%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cc-dc-grid { position: absolute; inset: 0; pointer-events: none; opacity: .28;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse at center, black 34%, transparent 88%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 34%, transparent 88%);
        }
        .cc-dc-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; display: grid; gap: 2rem; align-items: start; }
        @media (min-width: 980px) { .cc-dc-inner { grid-template-columns: .88fr 1.12fr; } }
        .cc-dc-block { max-width: 540px; }
        .cc-dev-list { display: grid; gap: .78rem; margin-top: 1.4rem; }
        .cc-dev-list span { display: inline-flex; align-items: center; gap: 9px; font-family: 'Cinzel', serif; font-size: .72rem; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color:#FFFFF#FFFFF #C0C0C0; }
        .cc-dev-list i { width: 7px; height: 7px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.6); flex-shrink: 0; }
        .cc-culture-grid { display: grid; gap: 1rem; grid-template-columns: 1fr; margin-top: 1.25rem; }
        @media (min-width: 760px) { .cc-culture-grid { grid-template-columns: 1fr 1fr; } }
        .cc-culture-card { position: relative; padding: 1.4rem; border-radius: 15px; background: linear-gradient(160deg, rgba(6,19,37,.8), rgba(2,11,30,.94)); border: 1px solid rgba(212,175,55,.18); box-shadow: 0 20px 54px rgba(2,11,30,.48); }
        .cc-culture-card h3 { font-family: 'Playfair Display', serif; font-size: 1.22rem; color:#FFFFF#FFFFF #F0EAD8; margin: 0 0 .45rem; }
        .cc-culture-card p { font-family: 'Cormorant Garamond', serif; font-size: 1rem; line-height: 1.7; color:#FFFFF#FFFFF rgba(240,234,216,.64); font-weight: 300; margin: 0; }
      `}</style>
    </section>
  );
}

function ApplicationProcess() {
  const [ref, on] = useReveal();
  const qualities = [
    "Have strong professional ambition",
    "Value structured growth systems",
    "Want leadership development opportunities",
    "Believe in disciplined professional progress",
    "Seek long-term career advancement",
  ];
  const steps = [
    "Initial application",
    "Internal review",
    "Strategic discussion",
    "Role alignment",
    "Final onboarding",
  ];

  return (
    <section ref={ref} id="career-process" className="cc-process">
      <div aria-hidden className="cc-process-orb cc-process-orb-l" />
      <div aria-hidden className="cc-process-orb cc-process-orb-r" />

      <div className="cc-process-inner">
        <div className="cc-process-copy" style={{ animation: on ? "ccFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cc-head-eb">WHO CAN APPLY</span>
          <h2 className="cc-head-h2">Looking for Professionals with a <span className="cc-head-grad">Growth Mindset.</span></h2>
          <p className="cc-head-sub">
            Professional experience may be valuable, but commitment and discipline remain core
            qualities inside the MetaSynexa Capital ecosystem.
          </p>
          <div className="cc-dev-list">
            {qualities.map((item) => (
              <span key={item}><i /> {item}</span>
            ))}
          </div>
        </div>

        <div className="cc-process-card" style={{ animation: on ? "ccFadeUp .85s .15s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cc-head-eb">APPLICATION PROCESS</span>
          <h3 className="cc-process-h3">A Structured Recruitment Journey</h3>
          <div className="cc-step-list">
            {steps.map((step, i) => (
              <div key={step} className="cc-step-row">
                <span className="cc-step-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{step}</strong>
                  <p>Every role follows internal selection standards and structured review checkpoints.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .cc-process { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #020B1E 0%, #061325 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cc-process-orb { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
        .cc-process-orb-l { top: -10%; left: -10%; width: 520px; height: 520px; background: radial-gradient(circle, rgba(212,175,55,.12), transparent 70%); }
        .cc-process-orb-r { bottom: -14%; right: -10%; width: 560px; height: 560px; background: radial-gradient(circle, rgba(0,191,255,.13), transparent 70%); }
        .cc-process-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; display: grid; gap: 2rem; align-items: start; }
        @media (min-width: 980px) { .cc-process-inner { grid-template-columns: .88fr 1.12fr; } }
        .cc-process-copy { max-width: 540px; }
        .cc-process-card { position: relative; padding: 1.65rem; border-radius: 18px; background: linear-gradient(160deg, rgba(6,19,37,.84), rgba(2,11,30,.96)); border: 1px solid rgba(212,175,55,.2); box-shadow: 0 28px 68px rgba(2,11,30,.56); }
        .cc-process-h3 { font-family: 'Playfair Display', serif; font-size: 1.6rem; color:#FFFFF#FFFFF #F0EAD8; margin: .2rem 0 1.2rem; }
        .cc-step-list { display: grid; gap: 1rem; }
        .cc-step-row { display: grid; grid-template-columns: auto 1fr; gap: .95rem; align-items: start; padding: 1rem 0; border-top: 1px solid rgba(212,175,55,.12); }
        .cc-step-row:first-child { border-top: none; padding-top: 0; }
        .cc-step-num { display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 38px; border-radius: 50%; border: 1px solid rgba(212,175,55,.28); background: rgba(244,197,66,.06); color:#FFFFF#FFFFF #F4C542; font-family: 'DM Mono', monospace; font-size: .7rem; letter-spacing: .12em; }
        .cc-step-row strong { display: block; font-family: 'Cinzel', serif; font-size: .74rem; letter-spacing: .18em; text-transform: uppercase; color:#FFFFF#FFFFF #F0EAD8; margin-bottom: .38rem; }
        .cc-step-row p { font-family: 'Cormorant Garamond', serif; font-size: 1rem; line-height: 1.68; color:#FFFFF#FFFFF rgba(240,234,216,.62); font-weight: 300; margin: 0; }
      `}</style>
    </section>
  );
}

function ClosingCTA() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="cc-close">
      <div className="cc-close-inner">
        <span className="cc-head-eb" style={{ animation: on ? "ccFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          CLOSING STATEMENT
        </span>
        <h2 className="cc-close-h2" style={{ animation: on ? "ccFadeUp .9s .12s ease both" : "none", opacity: on ? undefined : 0 }}>
          Build More Than Income. Build a <span className="cc-head-grad">Professional Future.</span>
        </h2>
        <p className="cc-close-sub" style={{ animation: on ? "ccFadeUp .95s .22s ease both" : "none", opacity: on ? undefined : 0 }}>
          MetaSynexa Capital is designed for individuals who want to build structured careers,
          stronger leadership capabilities, and long-term professional growth within a modern
          financial intelligence ecosystem.
        </p>
        <div className="cc-close-actions" style={{ animation: on ? "ccFadeUp 1s .32s ease both" : "none", opacity: on ? undefined : 0 }}>
          <a href="#career-process" className="cc-btn-primary">Apply for Opportunities</a>
          <Link to="/contact" className="cc-btn-ghost">Connect with Our Team</Link>
        </div>
      </div>

      <style>{`
        .cc-close { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #061325 0%, #020B1E 100%); font-family: 'Outfit', sans-serif; }
        .cc-close-inner { max-width: 920px; margin: 0 auto; text-align: center; }
        .cc-close-h2 { font-family: 'Playfair Display', serif; font-size: clamp(2.1rem, 4.5vw, 3.55rem); color:#FFFFF#FFFFF #F0EAD8; line-height: 1.16; margin: 0 0 1.35rem; }
        .cc-close-sub { font-family: 'Cormorant Garamond', serif; font-size: 1.14rem; line-height: 1.8; color: rgba(240,234,216,.64); font-weight: 300; max-width: 760px; margin: 0 auto 2.3rem; }
        .cc-close-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
      `}</style>
    </section>
  );
}

export default function CorporateCareers() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <MetaHeader />
      <main>
        <CareersHero />
        <GrowthFramework />
        <PhilosophyAndOpportunities />
        <LeadershipPath />
        <DevelopmentAndCulture />
        <ApplicationProcess />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
