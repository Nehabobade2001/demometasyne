import { useEffect, useRef, useState } from "react";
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

function ProfileHero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="cpf-hero">
      <div aria-hidden className="cpf-hero-grid" />
      <div aria-hidden className="cpf-hero-vignette" />
      <div aria-hidden className="cpf-hero-orb cpf-hero-orb-l" />
      <div aria-hidden className="cpf-hero-orb cpf-hero-orb-r" />

      <svg aria-hidden className="cpf-hero-mark" viewBox="0 0 620 420" fill="none">
        <defs>
          <linearGradient id="cpf-arch" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4C542" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#00BFFF" stopOpacity="0.34" />
          </linearGradient>
        </defs>
        <rect x="110" y="110" width="110" height="190" rx="18" stroke="url(#cpf-arch)" strokeWidth="1.4" fill="rgba(6,19,37,.18)" />
        <rect x="255" y="78" width="110" height="222" rx="18" stroke="url(#cpf-arch)" strokeWidth="1.4" fill="rgba(6,19,37,.18)" />
        <rect x="400" y="138" width="110" height="162" rx="18" stroke="url(#cpf-arch)" strokeWidth="1.4" fill="rgba(6,19,37,.18)" />
        <path d="M165 250 L310 188 L455 214" stroke="rgba(244,197,66,.42)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="165" cy="250" r="8" fill="#F4C542" opacity="0.68" />
        <circle cx="310" cy="188" r="8" fill="#00BFFF" opacity="0.68" />
        <circle cx="455" cy="214" r="8" fill="#F4C542" opacity="0.62" />
      </svg>

      <div className="cpf-hero-inner">
        <div className="cpf-hero-eb" style={{ animation: mounted ? "cpfFadeUp .8s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span className="cpf-hero-eb-bk">[</span>
          <span className="cpf-hero-eb-tx">CORPORATE PROFILE · METASYNEXA CAPITAL</span>
          <span className="cpf-hero-eb-bk">]</span>
        </div>

        <h1 className="cpf-hero-h1" style={{ animation: mounted ? "cpfFadeUp 1s .15s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          Corporate
          <br />
          <span className="cpf-hero-grad">Profile.</span>
        </h1>

        <p className="cpf-hero-sub" style={{ animation: mounted ? "cpfFadeUp 1s .34s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          MetaSynexa Capital is a private portfolio intelligence framework designed to create
          structured financial participation through disciplined market strategy, hybrid
          intelligence systems, and operational governance.
        </p>

        <div className="cpf-hero-actions" style={{ animation: mounted ? "cpfFadeUp 1s .52s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <a href="/corporate-profile.txt" download className="cpf-btn-primary">Download Corporate Profile</a>
        </div>

        <div className="cpf-hero-meta" style={{ animation: mounted ? "cpfFadeUp 1s .68s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span><i /> India | Dubai</span>
          <span><i /> AI Research & Intelligence Systems</span>
          <span><i /> Limited 500 Capital Members</span>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@400;500;600&display=swap');

        @keyframes cpfFadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes cpfGridShift { 0% { background-position: 0 0, 0 0; } 100% { background-position: 60px 60px, 60px 60px; } }

        .cpf-hero { position: relative; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 8rem 0 5rem; background: linear-gradient(160deg, #020B1E 0%, #07172C 45%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cpf-hero-grid { position: absolute; inset: 0; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 28%, transparent 80%);
          -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 28%, transparent 80%);
          animation: cpfGridShift 34s linear infinite;
        }
        .cpf-hero-vignette { position: absolute; inset: 0; background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(2,11,30,.02) 0%, rgba(2,11,30,.36) 58%, rgba(2,11,30,.84) 100%); }
        .cpf-hero-orb { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(72px); }
        .cpf-hero-orb-l { top: 16%; left: -8%; width: 440px; height: 440px; background: radial-gradient(circle, rgba(212,175,55,.16), transparent 70%); }
        .cpf-hero-orb-r { bottom: 12%; right: -8%; width: 490px; height: 490px; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }
        .cpf-hero-mark { position: absolute; top: 54%; left: 50%; width: min(72vw, 780px); transform: translate(-50%, -50%); opacity: .5; pointer-events: none; filter: drop-shadow(0 0 30px rgba(244,197,66,.07)); }

        .cpf-hero-inner { position: relative; z-index: 2; max-width: 1100px; padding: 0 clamp(1.25rem, 5vw, 4rem); text-align: center; }
        .cpf-hero-eb { display: inline-flex; align-items: center; gap: 14px; padding: 8px 18px; margin-bottom: 2rem; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; background: linear-gradient(135deg, rgba(6,19,37,.7), rgba(2,11,30,.78)); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
        .cpf-hero-eb-bk { font-family: 'DM Mono', monospace; color:#FFFFF #F4C542; font-size: .85rem; }
        .cpf-hero-eb-tx { font-family: 'Cinzel', serif; font-size: .65rem; font-weight: 600; letter-spacing: .31em; color:#FFFFF #C0C0C0; }
        .cpf-hero-h1 { font-family: 'Playfair Display', serif; font-weight: 600; font-size: clamp(2.35rem, 5.7vw, 4.7rem); line-height: 1.08; color:#FFFFF #F0EAD8; margin: 0 0 1.5rem; }
        .cpf-hero-grad { background: linear-gradient(135deg, #B8860B 0%, #D4AF37 35%, #F4C542 64%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .cpf-hero-sub { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(1.08rem, 1.7vw, 1.28rem); line-height: 1.84; color:#FFFFF rgba(240,234,216,.68); max-width: 930px; margin: 0 auto; }
        .cpf-hero-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 2.4rem; }
        .cpf-btn-primary { display: inline-flex; align-items: center; justify-content: center; min-height: 54px; padding: 0 28px; border-radius: 6px; font-family: 'Cinzel', serif; font-size: .72rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; text-decoration: none; border: none; background: linear-gradient(135deg, #B8860B 0%, #D4AF37 55%, #F4C542 100%); color:#FFFFF #020B1E; box-shadow: 0 10px 28px rgba(212,175,55,.26); transition: transform .25s ease, box-shadow .25s ease; }
        .cpf-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 14px 34px rgba(244,197,66,.38), 0 0 20px rgba(0,191,255,.15); }
        .cpf-hero-meta { display: inline-flex; gap: 1.25rem; flex-wrap: wrap; justify-content: center; margin-top: 2.3rem; }
        .cpf-hero-meta span { display: inline-flex; align-items: center; gap: 8px; font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color:#FFFFF #C0C0C0; }
        .cpf-hero-meta i { width: 6px; height: 6px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.6); }

        @media (max-width: 720px) {
          .cpf-hero { min-height: auto; padding-top: 7rem; }
          .cpf-hero-mark { width: 132vw; opacity: .42; }
          .cpf-hero-eb-tx { letter-spacing: .22em; }
        }
      `}</style>
    </section>
  );
}

function CompanySnapshot() {
  const [ref, on] = useReveal();
  const snapshot = [
    { title: "Business Model", body: "Private Capital Participation Framework" },
    { title: "Operational Structure", body: "Hybrid Physical + Digital Infrastructure" },
    { title: "Operational Presence", body: "India | Dubai" },
    { title: "Technology Layer", body: "AI Research & Intelligence Systems" },
    { title: "Framework Capacity", body: "Limited 500 Capital Members" },
  ];

  return (
    <section ref={ref} id="corporate-profile-summary" className="cpf-snap">
      <div className="cpf-snap-inner">
        <div className="cpf-head" style={{ animation: on ? "cpfFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cpf-head-eb">COMPANY SNAPSHOT</span>
          <h2 className="cpf-head-h2">Institutional structure with controlled <span className="cpf-head-grad">capacity.</span></h2>
        </div>

        <div className="cpf-snap-grid">
          {snapshot.map((item, i) => (
            <article
              key={item.title}
              className="cpf-snap-card"
              style={{ animation: on ? `cpfFadeUp .85s ${0.12 + i * 0.08}s ease both` : "none", opacity: on ? undefined : 0 }}
            >
              <span className="cpf-snap-tag">{item.title}</span>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .cpf-snap { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #020B1E 0%, #061325 100%); font-family: 'Outfit', sans-serif; }
        .cpf-snap-inner { max-width: 1180px; margin: 0 auto; }
        .cpf-head { text-align: center; max-width: 860px; margin: 0 auto 3rem; }
        .cpf-head-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color:#FFFFF #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.28); border-radius: 999px; margin-bottom: 1.25rem; }
        .cpf-head-h2 { font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4vw, 3rem); color:#FFFFF #F0EAD8; line-height: 1.16; margin: 0; }
        .cpf-head-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .cpf-snap-grid { display: grid; gap: 1.2rem; grid-template-columns: 1fr; }
        @media (min-width: 760px) { .cpf-snap-grid { grid-template-columns: 1fr 1fr; } }
        @media (min-width: 1080px) { .cpf-snap-grid { grid-template-columns: repeat(5, 1fr); } }
        .cpf-snap-card { position: relative; padding: 1.35rem; border-radius: 16px; background: linear-gradient(160deg, rgba(6,19,37,.8), rgba(2,11,30,.94)); border: 1px solid rgba(212,175,55,.18); box-shadow: 0 20px 56px rgba(2,11,30,.48); }
        .cpf-snap-tag { display: inline-block; font-family: 'DM Mono', monospace; font-size: .55rem; letter-spacing: .2em; color:#FFFFF #C9A84C; text-transform: uppercase; margin-bottom: .8rem; }
        .cpf-snap-card p { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.62; color:#FFFFF rgba(240,234,216,.66); font-weight: 300; margin: 0; }
      `}</style>
    </section>
  );
}

function BusinessStructure() {
  const [ref, on] = useReveal();
  const items = [
    { title: "Capital Framework", body: "Structured participation models." },
    { title: "Dual Intelligence Trading Architecture", body: "Human expertise + AI systems." },
    { title: "Risk Governance Framework", body: "Controlled operational systems." },
    { title: "Corporate Growth Network", body: "Business expansion ecosystem." },
    { title: "Corporate Careers", body: "Leadership development system." },
  ];

  return (
    <section ref={ref} className="cpf-struct">
      <div aria-hidden className="cpf-struct-orb cpf-struct-orb-l" />
      <div aria-hidden className="cpf-struct-orb cpf-struct-orb-r" />

      <div className="cpf-struct-inner">
        <div className="cpf-head" style={{ animation: on ? "cpfFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cpf-head-eb">CORE BUSINESS STRUCTURE</span>
          <h2 className="cpf-head-h2">Integrated operating blocks across the <span className="cpf-head-grad">ecosystem.</span></h2>
        </div>

        <div className="cpf-struct-grid">
          {items.map((item, i) => (
            <article
              key={item.title}
              className="cpf-struct-card"
              style={{ animation: on ? `cpfFadeUp .88s ${0.12 + i * 0.08}s ease both` : "none", opacity: on ? undefined : 0 }}
            >
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .cpf-struct { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #061325 0%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cpf-struct-orb { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
        .cpf-struct-orb-l { top: -10%; left: -10%; width: 520px; height: 520px; background: radial-gradient(circle, rgba(212,175,55,.14), transparent 70%); }
        .cpf-struct-orb-r { bottom: -14%; right: -10%; width: 560px; height: 560px; background: radial-gradient(circle, rgba(0,191,255,.13), transparent 70%); }
        .cpf-struct-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; }
        .cpf-struct-grid { display: grid; gap: 1.2rem; grid-template-columns: 1fr; }
        @media (min-width: 760px) { .cpf-struct-grid { grid-template-columns: 1fr 1fr; } }
        @media (min-width: 1080px) { .cpf-struct-grid { grid-template-columns: repeat(3, 1fr); } }
        .cpf-struct-card { position: relative; padding: 1.55rem; border-radius: 16px; background: linear-gradient(160deg, rgba(6,19,37,.8), rgba(2,11,30,.94)); border: 1px solid rgba(212,175,55,.18); box-shadow: 0 22px 56px rgba(2,11,30,.48); }
        .cpf-struct-card h3 { font-family: 'Playfair Display', serif; font-size: 1.3rem; color:#FFFFF #F0EAD8; margin: 0 0 .6rem; }
        .cpf-struct-card p { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; line-height: 1.72; color:#FFFFF rgba(240,234,216,.64); font-weight: 300; margin: 0; }
      `}</style>
    </section>
  );
}

function PositioningAndCommitment() {
  const [ref, on] = useReveal();
  const commitments = [
    "Financial discipline",
    "Operational transparency",
    "Responsible governance",
    "Strategic growth",
    "Professional development",
  ];

  return (
    <section ref={ref} className="cpf-pc">
      <div aria-hidden className="cpf-pc-grid" />

      <div className="cpf-pc-inner">
        <article className="cpf-pc-card" style={{ animation: on ? "cpfFadeUp .85s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cpf-head-eb">STRATEGIC POSITIONING</span>
          <h2 className="cpf-head-h2">A private institutional-style financial <span className="cpf-head-grad">ecosystem.</span></h2>
          <p className="cpf-copy">
            MetaSynexa Capital is designed as a private institutional-style financial ecosystem
            built on discipline, governance, and strategic execution. Our objective is to build
            sustainable financial systems through stronger operational intelligence and structured
            market participation.
          </p>
        </article>

        <article className="cpf-pc-card" style={{ animation: on ? "cpfFadeUp .9s .12s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cpf-head-eb">OPERATIONAL PHILOSOPHY</span>
          <h2 className="cpf-head-h2">Protect capital first. <span className="cpf-head-grad">Pursue opportunity second.</span></h2>
          <p className="cpf-copy">This philosophy defines every operational decision across the MetaSynexa ecosystem.</p>
        </article>

        <article className="cpf-pc-card" style={{ animation: on ? "cpfFadeUp .95s .24s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cpf-head-eb">CORPORATE COMMITMENT</span>
          <div className="cpf-list">
            {commitments.map((item) => (
              <span key={item}><i /> {item}</span>
            ))}
          </div>
          <div className="cpf-actions">
            <a href="/corporate-profile.txt" download className="cpf-btn-primary">Download Corporate Profile</a>
          </div>
        </article>
      </div>

      <style>{`
        .cpf-pc { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #020B1E 0%, #07172C 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cpf-pc-grid { position: absolute; inset: 0; pointer-events: none; opacity: .28;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse at center, black 34%, transparent 88%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 34%, transparent 88%);
        }
        .cpf-pc-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; display: grid; gap: 1.4rem; grid-template-columns: 1fr; }
        @media (min-width: 920px) { .cpf-pc-inner { grid-template-columns: 1fr 1fr 1fr; } }
        .cpf-pc-card { position: relative; padding: 1.65rem; border-radius: 18px; background: linear-gradient(160deg, rgba(6,19,37,.84), rgba(2,11,30,.96)); border: 1px solid rgba(212,175,55,.2); box-shadow: 0 28px 68px rgba(2,11,30,.56); }
        .cpf-copy { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.78; color:#FFFFF rgba(240,234,216,.64); font-weight: 300; margin: 0; }
        .cpf-list { display: grid; gap: .8rem; margin-top: .2rem; }
        .cpf-list span { display: inline-flex; align-items: center; gap: 9px; font-family: 'Cinzel', serif; font-size: .7rem; font-weight: 600; letter-spacing: .15em; text-transform: uppercase; color: #C0C0C0; }
        .cpf-list i { width: 7px; height: 7px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.6); flex-shrink: 0; }
        .cpf-actions { margin-top: 1.5rem; }
      `}</style>
    </section>
  );
}

export default function CorporateProfile() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <MetaHeader />
      <main>
        <ProfileHero />
        <CompanySnapshot />
        <BusinessStructure />
        <PositioningAndCommitment />
      </main>
      <Footer />
    </>
  );
}
