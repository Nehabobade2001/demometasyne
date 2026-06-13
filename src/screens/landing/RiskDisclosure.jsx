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

function DisclosureHero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="rd-hero">
      <div aria-hidden className="rd-hero-grid" />
      <div aria-hidden className="rd-hero-vignette" />
      <div aria-hidden className="rd-hero-orb rd-hero-orb-l" />
      <div aria-hidden className="rd-hero-orb rd-hero-orb-r" />

      <svg aria-hidden className="rd-hero-mark" viewBox="0 0 620 420" fill="none">
        <defs>
          <linearGradient id="rd-alert-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4C542" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#00BFFF" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <path d="M310 72 L510 340 H110 L310 72 Z" stroke="url(#rd-alert-grad)" strokeWidth="1.6" fill="rgba(6,19,37,.18)" />
        <path d="M310 155 V244" stroke="rgba(244,197,66,.5)" strokeWidth="8" strokeLinecap="round" />
        <circle cx="310" cy="286" r="10" fill="#00BFFF" opacity="0.68" />
        <path d="M182 304 C236 262, 384 262, 438 304" stroke="rgba(212,175,55,.18)" strokeWidth="1.2" />
        <path d="M208 332 C252 304, 368 304, 412 332" stroke="rgba(0,191,255,.14)" strokeWidth="1.2" />
      </svg>

      <div className="rd-hero-inner">
        <div className="rd-hero-eb" style={{ animation: mounted ? "rdFadeUp .8s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span className="rd-hero-eb-bk">[</span>
          <span className="rd-hero-eb-tx">RISK DISCLOSURE · METASYNEXA CAPITAL</span>
          <span className="rd-hero-eb-bk">]</span>
        </div>

        <h1 className="rd-hero-h1" style={{ animation: mounted ? "rdFadeUp 1s .15s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          Important Risk
          <br />
          <span className="rd-hero-grad">Disclosure Notice.</span>
        </h1>

        <p className="rd-hero-sub" style={{ animation: mounted ? "rdFadeUp 1s .34s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          MetaSynexa Capital operates as a private portfolio participation framework designed for
          structured market participation through strategic portfolio systems, hybrid intelligence
          models, and disciplined operational governance.
        </p>

        <p className="rd-hero-note" style={{ animation: mounted ? "rdFadeUp 1s .5s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          Participation in financial markets involves inherent risks, including the potential loss
          of capital, market volatility, liquidity changes, and unforeseen economic conditions.
          All participants are strongly encouraged to understand the operational structure and
          associated market risks before participation.
        </p>

        <div className="rd-hero-actions" style={{ animation: mounted ? "rdFadeUp 1s .66s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <a href="#risk-sections" className="rd-btn-primary">Review Disclosures</a>
          <Link to="/contact" className="rd-btn-ghost">Connect with Our Team</Link>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@400;500;600&display=swap');

        @keyframes rdFadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes rdGridShift { 0% { background-position: 0 0, 0 0; } 100% { background-position: 60px 60px, 60px 60px; } }
        @keyframes rdFloat { 0%,100% { transform: translate(-50%, -50%) translateY(0); } 50% { transform: translate(-50%, -50%) translateY(-8px); } }

        .rd-hero { position: relative; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 8rem 0 5rem; background: linear-gradient(160deg, #020B1E 0%, #07172C 45%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .rd-hero-grid { position: absolute; inset: 0; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 28%, transparent 80%);
          -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 28%, transparent 80%);
          animation: rdGridShift 34s linear infinite;
        }
        .rd-hero-vignette { position: absolute; inset: 0; background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(2,11,30,.02) 0%, rgba(2,11,30,.36) 58%, rgba(2,11,30,.84) 100%); }
        .rd-hero-orb { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(72px); }
        .rd-hero-orb-l { top: 16%; left: -8%; width: 440px; height: 440px; background: radial-gradient(circle, rgba(212,175,55,.16), transparent 70%); }
        .rd-hero-orb-r { bottom: 12%; right: -8%; width: 490px; height: 490px; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }
        .rd-hero-mark { position: absolute; top: 54%; left: 50%; width: min(72vw, 780px); transform: translate(-50%, -50%); opacity: .5; pointer-events: none; animation: rdFloat 10s ease-in-out infinite; filter: drop-shadow(0 0 30px rgba(244,197,66,.07)); }

        .rd-hero-inner { position: relative; z-index: 2; max-width: 1100px; padding: 0 clamp(1.25rem, 5vw, 4rem); text-align: center; }
        .rd-hero-eb { display: inline-flex; align-items: center; gap: 14px; padding: 8px 18px; margin-bottom: 2rem; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; background: linear-gradient(135deg, rgba(6,19,37,.7), rgba(2,11,30,.78)); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
        .rd-hero-eb-bk { font-family: 'DM Mono', monospace; color:#FFFFF #F4C542; font-size: .85rem; }
        .rd-hero-eb-tx { font-family: 'Cinzel', serif; font-size: .65rem; font-weight: 600; letter-spacing: .31em; color:#FFFFF #C0C0C0; }
        .rd-hero-h1 { font-family: 'Playfair Display', serif; font-weight: 600; font-size: clamp(2.35rem, 5.7vw, 4.7rem); line-height: 1.08; color:#FFFFF #F0EAD8; margin: 0 0 1.5rem; }
        .rd-hero-grad { background: linear-gradient(135deg, #B8860B 0%, #D4AF37 35%, #F4C542 64%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .rd-hero-sub, .rd-hero-note { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(1.08rem, 1.7vw, 1.28rem); line-height: 1.84; color:#FFFFF rgba(240,234,216,.68); max-width: 930px; margin: 0 auto; }
        .rd-hero-note { max-width: 860px; margin-top: 1rem; color:#FFFFF rgba(240,234,216,.58); }
        .rd-hero-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 2.4rem; }
        .rd-btn-primary, .rd-btn-ghost { display: inline-flex; align-items: center; justify-content: center; min-height: 54px; padding: 0 28px; border-radius: 6px; font-family: 'Cinzel', serif; font-size: .72rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; text-decoration: none; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease, color .25s ease; }
        .rd-btn-primary { border: none; background: linear-gradient(135deg, #B8860B 0%, #D4AF37 55%, #F4C542 100%); color:#FFFFF #020B1E; box-shadow: 0 10px 28px rgba(212,175,55,.26); }
        .rd-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 14px 34px rgba(244,197,66,.38), 0 0 20px rgba(0,191,255,.15); }
        .rd-btn-ghost { border: 1px solid rgba(212,175,55,.35); background: rgba(2,11,30,.22); color:#FFFFF #F0EAD8; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
        .rd-btn-ghost:hover { transform: translateY(-2px); border-color:#FFFFF rgba(0,191,255,.58); box-shadow: 0 10px 24px rgba(0,191,255,.16); color:#FFFFF #00BFFF; }

        @media (max-width: 720px) {
          .rd-hero { min-height: auto; padding-top: 7rem; }
          .rd-hero-mark { width: 132vw; opacity: .42; }
          .rd-hero-eb-tx { letter-spacing: .22em; }
        }
      `}</style>
    </section>
  );
}

function MarketRiskOverview() {
  const [ref, on] = useReveal();
  const factors = [
    "Economic conditions",
    "Market volatility",
    "Global events",
    "Regulatory changes",
    "Liquidity fluctuations",
    "Market sentiment",
  ];

  return (
    <section ref={ref} id="risk-sections" className="rd-overview">
      <div className="rd-overview-inner">
        <div className="rd-head" style={{ animation: on ? "rdFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="rd-head-eb">NATURE OF MARKET PARTICIPATION</span>
          <h2 className="rd-head-h2">Financial Markets Are Dynamic and <span className="rd-head-grad">Unpredictable.</span></h2>
          <p className="rd-head-sub">
            MetaSynexa Capital participates in global financial market environments, including
            currency markets, digital asset markets, and other market-based financial opportunities.
            These factors can materially impact operational performance and participation outcomes.
          </p>
        </div>

        <div className="rd-factor-grid">
          {factors.map((item, i) => (
            <article
              key={item}
              className="rd-factor-card"
              style={{ animation: on ? `rdFadeUp .85s ${0.12 + i * 0.08}s ease both` : "none", opacity: on ? undefined : 0 }}
            >
              <span className="rd-factor-num">{String(i + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .rd-overview { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #020B1E 0%, #061325 100%); font-family: 'Outfit', sans-serif; }
        .rd-overview-inner { max-width: 1180px; margin: 0 auto; }
        .rd-head { text-align: center; max-width: 860px; margin: 0 auto 3rem; }
        .rd-head-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color:#FFFFF #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.28); border-radius: 999px; margin-bottom: 1.25rem; }
        .rd-head-h2 { font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4vw, 3rem); color:#FFFFF #F0EAD8; line-height: 1.16; margin: 0 0 1rem; }
        .rd-head-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .rd-head-sub { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.8; color:#FFFFF rgba(240,234,216,.62); font-weight: 300; margin: 0; }
        .rd-factor-grid { display: grid; gap: 1.2rem; grid-template-columns: 1fr; }
        @media (min-width: 760px) { .rd-factor-grid { grid-template-columns: 1fr 1fr; } }
        @media (min-width: 1080px) { .rd-factor-grid { grid-template-columns: repeat(3, 1fr); } }
        .rd-factor-card { position: relative; padding: 1.5rem; border-radius: 16px; background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.94)); border: 1px solid rgba(212,175,55,.18); box-shadow: 0 20px 56px rgba(2,11,30,.48); overflow: hidden; }
        .rd-factor-card::before { content: ""; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(244,197,66,.06), transparent 40%, rgba(0,191,255,.06)); pointer-events: none; }
        .rd-factor-num { position: relative; display: inline-block; font-family: 'Playfair Display', serif; font-size: 2.1rem; color:#FFFFF transparent; -webkit-text-stroke: 1px rgba(212,175,55,.34); margin-bottom: .6rem; }
        .rd-factor-card p { position: relative; font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.75; color:#FFFFF rgba(240,234,216,.66); font-weight: 300; margin: 0; }
      `}</style>
    </section>
  );
}

function RiskCategories() {
  const [ref, on] = useReveal();
  const items = [
    {
      title: "No Guaranteed Returns",
      lead: "Performance Is Market-Linked",
      body: "MetaSynexa Capital does not guarantee fixed returns, assured profits, or guaranteed financial outcomes. All performance structures, target performance ranges, and operational projections remain market-linked and dependent on actual market conditions, operational execution, and internal strategic performance. Past operational performance should not be interpreted as a guarantee of future results.",
    },
    {
      title: "Capital Risk Notice",
      lead: "Capital Participation Involves Risk",
      body: "Participation in the MetaSynexa Capital framework involves the possibility of partial or full capital loss depending on market conditions, strategic outcomes, and financial market behavior. Participants should only allocate capital they fully understand and are prepared to expose to market risk.",
    },
    {
      title: "Technology Risk",
      lead: "AI-Supported Systems Have Limitations",
      body: "MetaSynexa Capital uses artificial intelligence as a market intelligence support system. While AI-supported analytical systems strengthen market analysis capabilities, they are not error-free and cannot predict financial markets with certainty. Final operational decisions remain subject to human strategic oversight.",
    },
    {
      title: "Operational Risk",
      lead: "Internal Systems Cannot Remove External Market Risk",
      body: "Structured operational systems, internal governance frameworks, and disciplined risk management protocols reduce exposure, but no internal system can completely eliminate market risk, execution risk, timing risk, liquidity risk, or strategic risk.",
    },
  ];

  return (
    <section ref={ref} className="rd-cats">
      <div aria-hidden className="rd-cats-orb rd-cats-orb-l" />
      <div aria-hidden className="rd-cats-orb rd-cats-orb-r" />

      <div className="rd-cats-inner">
        <div className="rd-cat-grid">
          {items.map((item, i) => (
            <article
              key={item.title}
              className="rd-cat-card"
              style={{ animation: on ? `rdFadeUp .88s ${0.12 + i * 0.08}s ease both` : "none", opacity: on ? undefined : 0 }}
            >
              <span className="rd-cat-tag">{item.title}</span>
              <h3>{item.lead}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .rd-cats { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #061325 0%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .rd-cats-orb { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
        .rd-cats-orb-l { top: -10%; left: -10%; width: 520px; height: 520px; background: radial-gradient(circle, rgba(212,175,55,.14), transparent 70%); }
        .rd-cats-orb-r { bottom: -14%; right: -10%; width: 560px; height: 560px; background: radial-gradient(circle, rgba(0,191,255,.13), transparent 70%); }
        .rd-cats-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; }
        .rd-cat-grid { display: grid; gap: 1.2rem; grid-template-columns: 1fr; }
        @media (min-width: 760px) { .rd-cat-grid { grid-template-columns: 1fr 1fr; } }
        .rd-cat-card { position: relative; padding: 1.65rem; border-radius: 16px; background: linear-gradient(160deg, rgba(6,19,37,.8), rgba(2,11,30,.94)); border: 1px solid rgba(212,175,55,.18); box-shadow: 0 22px 56px rgba(2,11,30,.48); }
        .rd-cat-tag { display: inline-block; font-family: 'DM Mono', monospace; font-size: .57rem; letter-spacing: .22em; color:#FFFFF #C9A84C; padding: 4px 10px; border-radius: 999px; border: 1px solid rgba(244,197,66,.26); background: rgba(244,197,66,.06); margin-bottom: .85rem; }
        .rd-cat-card h3 { font-family: 'Playfair Display', serif; font-size: 1.38rem; color:#FFFFF #F0EAD8; margin: 0 0 .7rem; }
        .rd-cat-card p { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; line-height: 1.75; color:#FFFFF rgba(240,234,216,.64); font-weight: 300; margin: 0; }
      `}</style>
    </section>
  );
}

function ResponsibilityAndRegulatory() {
  const [ref, on] = useReveal();
  const responsibility = [
    "Participation framework structure",
    "Operational process",
    "Market-linked performance principles",
    "Risk governance systems",
    "Internal participation terms",
  ];
  const regulatory = [
    "Public investment solicitation",
    "Financial advisory services",
    "Guaranteed income offering",
    "Fixed-return financial product",
    "Public securities offering",
  ];

  return (
    <section ref={ref} className="rd-rr">
      <div aria-hidden className="rd-rr-grid" />

      <div className="rd-rr-inner">
        <article className="rd-rr-card" style={{ animation: on ? "rdFadeUp .85s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="rd-head-eb">PARTICIPANT RESPONSIBILITY</span>
          <h2 className="rd-head-h2">Informed Participation Is <span className="rd-head-grad">Essential.</span></h2>
          <p className="rd-head-sub">
            All Capital Members are responsible for understanding the structure and the market-linked
            risk principles before participation. Participation should be based on informed
            decision-making.
          </p>
          <div className="rd-list">
            {responsibility.map((item) => (
              <span key={item}><i /> {item}</span>
            ))}
          </div>
        </article>

        <article className="rd-rr-card" style={{ animation: on ? "rdFadeUp .9s .15s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="rd-head-eb">REGULATORY POSITIONING NOTICE</span>
          <h2 className="rd-head-h2">Private Framework <span className="rd-head-grad">Disclosure.</span></h2>
          <p className="rd-head-sub">
            MetaSynexa Capital operates as a private portfolio participation framework and structured
            corporate growth ecosystem. Nothing on this platform should be interpreted as the following:
          </p>
          <div className="rd-list">
            {regulatory.map((item) => (
              <span key={item}><i /> {item}</span>
            ))}
          </div>
          <p className="rd-rr-note">Participation remains private and internally structured.</p>
        </article>
      </div>

      <style>{`
        .rd-rr { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #020B1E 0%, #07172C 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .rd-rr-grid { position: absolute; inset: 0; pointer-events: none; opacity: .28;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse at center, black 34%, transparent 88%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 34%, transparent 88%);
        }
        .rd-rr-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; display: grid; gap: 1.4rem; grid-template-columns: 1fr; }
        @media (min-width: 920px) { .rd-rr-inner { grid-template-columns: 1fr 1fr; } }
        .rd-rr-card { position: relative; padding: 1.65rem; border-radius: 18px; background: linear-gradient(160deg, rgba(6,19,37,.84), rgba(2,11,30,.96)); border: 1px solid rgba(212,175,55,.2); box-shadow: 0 28px 68px rgba(2,11,30,.56); }
        .rd-list { display: grid; gap: .8rem; margin-top: 1.35rem; }
        .rd-list span { display: inline-flex; align-items: center; gap: 9px; font-family: 'Cinzel', serif; font-size: .7rem; font-weight: 600; letter-spacing: .15em; text-transform: uppercase; color:#FFFFF #C0C0C0; }
        .rd-list i { width: 7px; height: 7px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.6); flex-shrink: 0; }
        .rd-rr-note { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; line-height: 1.72; color: rgba(240,234,216,.62); font-weight: 300; margin-top: 1.2rem; }
      `}</style>
    </section>
  );
}

function ClosingBlocks() {
  const [ref, on] = useReveal();
  const acknowledgments = [
    "Financial market risks",
    "Performance variability",
    "Capital exposure risks",
    "Operational uncertainty",
    "Non-guaranteed outcomes",
  ];

  return (
    <section ref={ref} className="rd-close">
      <div aria-hidden className="rd-close-orb rd-close-orb-l" />
      <div aria-hidden className="rd-close-orb rd-close-orb-r" />

      <div className="rd-close-inner">
        <article className="rd-close-card" style={{ animation: on ? "rdFadeUp .85s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="rd-head-eb">FINAL ACKNOWLEDGMENT</span>
          <h2 className="rd-head-h2">Participation Requires <span className="rd-head-grad">Understanding.</span></h2>
          <div className="rd-list">
            {acknowledgments.map((item) => (
              <span key={item}><i /> {item}</span>
            ))}
          </div>
          <p className="rd-rr-note">Informed participation creates stronger financial decisions.</p>
        </article>

        <article className="rd-close-card" style={{ animation: on ? "rdFadeUp .9s .15s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="rd-head-eb">CLOSING STATEMENT</span>
          <h2 className="rd-head-h2">Transparency, disciplined governance, and responsible <span className="rd-head-grad">operational standards.</span></h2>
          <p className="rd-head-sub">
            MetaSynexa Capital is committed to maintaining transparency, disciplined governance,
            and responsible operational standards. Risk awareness remains an essential part of
            responsible financial participation.
          </p>
          <div className="rd-close-actions">
            <Link to="/risk-governance" className="rd-btn-primary">Review Governance</Link>
            <Link to="/contact" className="rd-btn-ghost">Contact Us</Link>
          </div>
        </article>
      </div>

      <style>{`
        .rd-close { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #07172C 0%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .rd-close-orb { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
        .rd-close-orb-l { top: -10%; left: -10%; width: 520px; height: 520px; background: radial-gradient(circle, rgba(212,175,55,.12), transparent 70%); }
        .rd-close-orb-r { bottom: -14%; right: -10%; width: 560px; height: 560px; background: radial-gradient(circle, rgba(0,191,255,.13), transparent 70%); }
        .rd-close-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; display: grid; gap: 1.4rem; grid-template-columns: 1fr; }
        @media (min-width: 920px) { .rd-close-inner { grid-template-columns: 1fr 1fr; } }
        .rd-close-card { position: relative; padding: 1.65rem; border-radius: 18px; background: linear-gradient(160deg, rgba(6,19,37,.84), rgba(2,11,30,.96)); border: 1px solid rgba(212,175,55,.2); box-shadow: 0 28px 68px rgba(2,11,30,.56); }
        .rd-close-actions { display: flex; gap: .9rem; flex-wrap: wrap; margin-top: 1.5rem; }
      `}</style>
    </section>
  );
}

export default function RiskDisclosure() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <MetaHeader />
      <main>
        <DisclosureHero />
        <MarketRiskOverview />
        <RiskCategories />
        <ResponsibilityAndRegulatory />
        <ClosingBlocks />
      </main>
      <Footer />
    </>
  );
}
