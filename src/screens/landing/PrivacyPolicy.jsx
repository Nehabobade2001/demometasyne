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

function PrivacyHero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="pp-hero">
      <div aria-hidden className="pp-hero-grid" />
      <div aria-hidden className="pp-hero-vignette" />
      <div aria-hidden className="pp-hero-orb pp-hero-orb-l" />
      <div aria-hidden className="pp-hero-orb pp-hero-orb-r" />

      <svg aria-hidden className="pp-hero-mark" viewBox="0 0 620 420" fill="none">
        <defs>
          <linearGradient id="pp-shield-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4C542" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#00BFFF" stopOpacity="0.34" />
          </linearGradient>
        </defs>
        <path d="M310 72 L448 126 V218 C448 290 396 342 310 370 C224 342 172 290 172 218 V126 Z" stroke="url(#pp-shield-grad)" strokeWidth="1.6" fill="rgba(6,19,37,.18)" />
        <path d="M255 214 L292 252 L366 178" stroke="rgba(244,197,66,.52)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="310" cy="218" r="112" stroke="rgba(0,191,255,.12)" strokeWidth="1.2" />
        <circle cx="310" cy="218" r="144" stroke="rgba(212,175,55,.08)" strokeWidth="1.2" />
      </svg>

      <div className="pp-hero-inner">
        <div className="pp-hero-eb" style={{ animation: mounted ? "ppFadeUp .8s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span className="pp-hero-eb-bk">[</span>
          <span className="pp-hero-eb-tx">PRIVACY POLICY · METASYNEXA CAPITAL</span>
          <span className="pp-hero-eb-bk">]</span>
        </div>

        <h1 className="pp-hero-h1" style={{ animation: mounted ? "ppFadeUp 1s .15s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          Privacy Policy
          <br />
          <span className="pp-hero-grad">Statement.</span>
        </h1>

        <p className="pp-hero-sub" style={{ animation: mounted ? "ppFadeUp 1s .34s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          MetaSynexa Capital is committed to protecting the privacy, confidentiality, and security
          of all individuals who interact with our platform, services, and operational ecosystem.
        </p>

        <p className="pp-hero-note" style={{ animation: mounted ? "ppFadeUp 1s .5s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          This Privacy Policy explains how we collect, use, manage, and protect personal
          information within our private portfolio participation framework and corporate
          ecosystem. By using MetaSynexa Capital services, you acknowledge and accept the
          practices outlined in this policy.
        </p>

        <div className="pp-hero-actions" style={{ animation: mounted ? "ppFadeUp 1s .66s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <a href="#privacy-sections" className="pp-btn-primary">Review Policy</a>
          <Link to="/contact" className="pp-btn-ghost">Contact Support</Link>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@400;500;600&display=swap');

        @keyframes ppFadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes ppGridShift { 0% { background-position: 0 0, 0 0; } 100% { background-position: 60px 60px, 60px 60px; } }

        .pp-hero { position: relative; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 8rem 0 5rem; background: linear-gradient(160deg, #020B1E 0%, #07172C 45%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .pp-hero-grid { position: absolute; inset: 0; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 28%, transparent 80%);
          -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 28%, transparent 80%);
          animation: ppGridShift 34s linear infinite;
        }
        .pp-hero-vignette { position: absolute; inset: 0; background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(2,11,30,.02) 0%, rgba(2,11,30,.36) 58%, rgba(2,11,30,.84) 100%); }
        .pp-hero-orb { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(72px); }
        .pp-hero-orb-l { top: 16%; left: -8%; width: 440px; height: 440px; background: radial-gradient(circle, rgba(212,175,55,.16), transparent 70%); }
        .pp-hero-orb-r { bottom: 12%; right: -8%; width: 490px; height: 490px; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }
        .pp-hero-mark { position: absolute; top: 54%; left: 50%; width: min(72vw, 780px); transform: translate(-50%, -50%); opacity: .5; pointer-events: none; filter: drop-shadow(0 0 30px rgba(244,197,66,.07)); }

        .pp-hero-inner { position: relative; z-index: 2; max-width: 1100px; padding: 0 clamp(1.25rem, 5vw, 4rem); text-align: center; }
        .pp-hero-eb { display: inline-flex; align-items: center; gap: 14px; padding: 8px 18px; margin-bottom: 2rem; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; background: linear-gradient(135deg, rgba(6,19,37,.7), rgba(2,11,30,.78)); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
        .pp-hero-eb-bk { font-family: 'DM Mono', monospace; color:#FFFFF #F4C542; font-size: .85rem; }
        .pp-hero-eb-tx { font-family: 'Cinzel', serif; font-size: .65rem; font-weight: 600; letter-spacing: .31em; color:#FFFFF #C0C0C0; }
        .pp-hero-h1 { font-family: 'Playfair Display', serif; font-weight: 600; font-size: clamp(2.35rem, 5.7vw, 4.7rem); line-height: 1.08; color:#FFFFF #F0EAD8; margin: 0 0 1.5rem; }
        .pp-hero-grad { background: linear-gradient(135deg, #B8860B 0%, #D4AF37 35%, #F4C542 64%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .pp-hero-sub, .pp-hero-note { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(1.08rem, 1.7vw, 1.28rem); line-height: 1.84; color:#FFFFF rgba(240,234,216,.68); max-width: 930px; margin: 0 auto; }
        .pp-hero-note { max-width: 860px; margin-top: 1rem; color:#FFFFF rgba(240,234,216,.58); }
        .pp-hero-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 2.4rem; }
        .pp-btn-primary, .pp-btn-ghost { display: inline-flex; align-items: center; justify-content: center; min-height: 54px; padding: 0 28px; border-radius: 6px; font-family: 'Cinzel', serif; font-size: .72rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; text-decoration: none; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease, color .25s ease; }
        .pp-btn-primary { border: none; background: linear-gradient(135deg, #B8860B 0%, #D4AF37 55%, #F4C542 100%); color:#FFFFF #020B1E; box-shadow: 0 10px 28px rgba(212,175,55,.26); }
        .pp-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 14px 34px rgba(244,197,66,.38), 0 0 20px rgba(0,191,255,.15); }
        .pp-btn-ghost { border: 1px solid rgba(212,175,55,.35); background: rgba(2,11,30,.22); color:#FFFFF #F0EAD8; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
        .pp-btn-ghost:hover { transform: translateY(-2px); border-color:#FFFFF rgba(0,191,255,.58); box-shadow: 0 10px 24px rgba(0,191,255,.16); color:#FFFFF #00BFFF; }

        @media (max-width: 720px) {
          .pp-hero { min-height: auto; padding-top: 7rem; }
          .pp-hero-mark { width: 132vw; opacity: .42; }
          .pp-hero-eb-tx { letter-spacing: .22em; }
        }
      `}</style>
    </section>
  );
}

function CollectionAndUsage() {
  const [ref, on] = useReveal();
  const collected = [
    "Full name",
    "Contact details",
    "Email address",
    "Identity verification documents",
    "Basic professional information",
    "Participation-related information",
  ];
  const usage = [
    "Registration and onboarding",
    "Identity verification",
    "Participation processing",
    "Operational communication",
    "Internal compliance review",
    "Career application processing",
    "Business development communication",
    "Service improvement and internal analysis",
  ];

  return (
    <section ref={ref} id="privacy-sections" className="pp-cu">
      <div className="pp-cu-inner">
        <article className="pp-cu-card" style={{ animation: on ? "ppFadeUp .85s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="pp-head-eb">1. INFORMATION WE COLLECT</span>
          <h2 className="pp-head-h2">Personal information limited to operational <span className="pp-head-grad">requirements.</span></h2>
          <p className="pp-head-sub">
            During registration, inquiry, participation, or career application processes, MetaSynexa
            Capital may collect information necessary to support operational workflows.
          </p>
          <div className="pp-list">
            {collected.map((item) => (
              <span key={item}><i /> {item}</span>
            ))}
          </div>
        </article>

        <article className="pp-cu-card" style={{ animation: on ? "ppFadeUp .9s .12s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="pp-head-eb">2. HOW WE USE INFORMATION</span>
          <h2 className="pp-head-h2">Used only for legitimate operational <span className="pp-head-grad">purposes.</span></h2>
          <p className="pp-head-sub">
            Information is managed for participation support, internal review, communication,
            business continuity, and service improvement functions inside the ecosystem.
          </p>
          <div className="pp-list">
            {usage.map((item) => (
              <span key={item}><i /> {item}</span>
            ))}
          </div>
        </article>
      </div>

      <style>{`
        .pp-cu { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #020B1E 0%, #061325 100%); font-family: 'Outfit', sans-serif; }
        .pp-cu-inner { max-width: 1180px; margin: 0 auto; display: grid; gap: 1.4rem; grid-template-columns: 1fr; }
        @media (min-width: 920px) { .pp-cu-inner { grid-template-columns: 1fr 1fr; } }
        .pp-cu-card { position: relative; padding: 1.65rem; border-radius: 18px; background: linear-gradient(160deg, rgba(6,19,37,.84), rgba(2,11,30,.96)); border: 1px solid rgba(212,175,55,.2); box-shadow: 0 28px 68px rgba(2,11,30,.56); }
        .pp-head-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .62rem; letter-spacing: .28em; color:#FFFFF #C9A84C; padding: 6px 12px; border: 1px solid rgba(212,175,55,.26); border-radius: 999px; margin-bottom: 1rem; }
        .pp-head-h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.9rem, 3.8vw, 2.8rem); color:#FFFFF #F0EAD8; line-height: 1.16; margin: 0 0 .9rem; }
        .pp-head-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .pp-head-sub { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.78; color:#FFFFF rgba(240,234,216,.64); font-weight: 300; margin: 0; }
        .pp-list { display: grid; gap: .8rem; margin-top: 1.25rem; }
        .pp-list span { display: inline-flex; align-items: center; gap: 9px; font-family: 'Cinzel', serif; font-size: .7rem; font-weight: 600; letter-spacing: .15em; text-transform: uppercase; color: #C0C0C0; }
        .pp-list i { width: 7px; height: 7px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.6); flex-shrink: 0; }
      `}</style>
    </section>
  );
}

function ProtectionAndSharing() {
  const [ref, on] = useReveal();
  const security = [
    "Internal access controls",
    "Secure storage systems",
    "Verification protocols",
    "Restricted operational access",
  ];
  const sharing = [
    "Operational processing",
    "Internal compliance procedures",
    "Legal obligations",
    "Authorized support services",
  ];

  return (
    <section ref={ref} className="pp-ps">
      <div aria-hidden className="pp-ps-orb pp-ps-orb-l" />
      <div aria-hidden className="pp-ps-orb pp-ps-orb-r" />

      <div className="pp-ps-inner">
        <article className="pp-ps-card" style={{ animation: on ? "ppFadeUp .85s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="pp-head-eb">3-5. COMMUNICATION AND PROTECTION</span>
          <h2 className="pp-head-h2">Security, confidentiality, and controlled <span className="pp-head-grad">access.</span></h2>
          <p className="pp-head-sub">
            MetaSynexa Capital may use communication details for participation updates,
            operational notifications, strategic consultation communication, business-related
            announcements, and career application updates through authorized channels.
          </p>
          <p className="pp-head-sub" style={{ marginTop: "1rem" }}>
            Personal information remains confidential and is handled under internal operational
            confidentiality standards. We do not publicly disclose personal participation data
            without authorization, except where operationally required or legally necessary.
          </p>
          <div className="pp-list">
            {security.map((item) => (
              <span key={item}><i /> {item}</span>
            ))}
          </div>
        </article>

        <article className="pp-ps-card" style={{ animation: on ? "ppFadeUp .9s .12s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="pp-head-eb">6-8. SHARING, VERIFICATION, AND CAREERS</span>
          <h2 className="pp-head-h2">Purpose-driven sharing with limited internal <span className="pp-head-grad">scope.</span></h2>
          <p className="pp-head-sub">
            MetaSynexa Capital does not sell, trade, or commercially distribute personal
            information to third parties. Where identity verification or career application review
            is required, submitted information is used strictly for internal verification,
            compliance review, talent evaluation, and operational eligibility assessment.
          </p>
          <div className="pp-list">
            {sharing.map((item) => (
              <span key={item}><i /> {item}</span>
            ))}
          </div>
        </article>
      </div>

      <style>{`
        .pp-ps { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #061325 0%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .pp-ps-orb { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
        .pp-ps-orb-l { top: -10%; left: -10%; width: 520px; height: 520px; background: radial-gradient(circle, rgba(212,175,55,.14), transparent 70%); }
        .pp-ps-orb-r { bottom: -14%; right: -10%; width: 560px; height: 560px; background: radial-gradient(circle, rgba(0,191,255,.13), transparent 70%); }
        .pp-ps-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; display: grid; gap: 1.4rem; grid-template-columns: 1fr; }
        @media (min-width: 920px) { .pp-ps-inner { grid-template-columns: 1fr 1fr; } }
        .pp-ps-card { position: relative; padding: 1.65rem; border-radius: 18px; background: linear-gradient(160deg, rgba(6,19,37,.84), rgba(2,11,30,.96)); border: 1px solid rgba(212,175,55,.2); box-shadow: 0 28px 68px rgba(2,11,30,.56); }
      `}</style>
    </section>
  );
}

function AnalyticsRetentionAndSafety() {
  const [ref, on] = useReveal();
  const analytics = [
    "Browser type",
    "Device information",
    "Site interaction data",
    "Usage behavior",
  ];
  const standards = [
    "Accurate information during registration and inquiry",
    "Reasonable retention based on operational necessity",
    "Policy updates through official channels",
    "Communication only through authorized sources",
  ];

  return (
    <section ref={ref} className="pp-ars">
      <div aria-hidden className="pp-ars-grid" />

      <div className="pp-ars-inner">
        <article className="pp-ars-card" style={{ animation: on ? "ppFadeUp .85s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="pp-head-eb">9. COOKIES AND PLATFORM ANALYTICS</span>
          <h2 className="pp-head-h2">Non-personal usage insights for internal <span className="pp-head-grad">improvement.</span></h2>
          <p className="pp-head-sub">
            MetaSynexa Capital may use cookies or internal analytics tools to improve platform
            performance, user experience, and operational efficiency. These tools support
            internal improvement only.
          </p>
          <div className="pp-list">
            {analytics.map((item) => (
              <span key={item}><i /> {item}</span>
            ))}
          </div>
        </article>

        <article className="pp-ars-card" style={{ animation: on ? "ppFadeUp .9s .12s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="pp-head-eb">10-13. USER RESPONSIBILITY AND POLICY CONTROL</span>
          <h2 className="pp-head-h2">Retention, updates, and communication <span className="pp-head-grad">safety.</span></h2>
          <p className="pp-head-sub">
            Users are responsible for providing accurate information during registration,
            inquiry, and participation processes. MetaSynexa Capital may retain collected
            information for operational, compliance, security, and business continuity purposes
            for reasonable internal periods.
          </p>
          <div className="pp-list">
            {standards.map((item) => (
              <span key={item}><i /> {item}</span>
            ))}
          </div>
        </article>
      </div>

      <style>{`
        .pp-ars { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #020B1E 0%, #07172C 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .pp-ars-grid { position: absolute; inset: 0; pointer-events: none; opacity: .28;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse at center, black 34%, transparent 88%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 34%, transparent 88%);
        }
        .pp-ars-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; display: grid; gap: 1.4rem; grid-template-columns: 1fr; }
        @media (min-width: 920px) { .pp-ars-inner { grid-template-columns: 1fr 1fr; } }
        .pp-ars-card { position: relative; padding: 1.65rem; border-radius: 18px; background: linear-gradient(160deg, rgba(6,19,37,.84), rgba(2,11,30,.96)); border: 1px solid rgba(212,175,55,.2); box-shadow: 0 28px 68px rgba(2,11,30,.56); }
      `}</style>
    </section>
  );
}

function ClosingBlocks() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="pp-close">
      <div aria-hidden className="pp-close-orb pp-close-orb-l" />
      <div aria-hidden className="pp-close-orb pp-close-orb-r" />

      <div className="pp-close-inner">
        <article className="pp-close-card" style={{ animation: on ? "ppFadeUp .85s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="pp-head-eb">FINAL PRIVACY COMMITMENT</span>
          <h2 className="pp-head-h2">Trust, confidentiality, and responsible data <span className="pp-head-grad">handling.</span></h2>
          <p className="pp-head-sub">
            MetaSynexa Capital values trust, confidentiality, and responsible data handling.
            Protecting user information remains part of our operational responsibility and
            ecosystem integrity.
          </p>
        </article>

        <article className="pp-close-card" style={{ animation: on ? "ppFadeUp .9s .15s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="pp-head-eb">CONTACT FOR PRIVACY MATTERS</span>
          <h2 className="pp-head-h2">Your information deserves protection. Your trust deserves <span className="pp-head-grad">accountability.</span></h2>
          <p className="pp-head-sub">
            For privacy-related questions, data concerns, or official policy clarification, users
            may contact the MetaSynexa Capital support team through authorized communication
            channels. MetaSynexa Capital remains committed to professional standards,
            structured governance, and responsible privacy practices.
          </p>
          <div className="pp-close-actions">
            <Link to="/contact" className="pp-btn-primary">Contact Support</Link>
            <Link to="/terms-conditions" className="pp-btn-ghost">View Terms</Link>
          </div>
        </article>
      </div>

      <style>{`
        .pp-close { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #07172C 0%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .pp-close-orb { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
        .pp-close-orb-l { top: -10%; left: -10%; width: 520px; height: 520px; background: radial-gradient(circle, rgba(212,175,55,.12), transparent 70%); }
        .pp-close-orb-r { bottom: -14%; right: -10%; width: 560px; height: 560px; background: radial-gradient(circle, rgba(0,191,255,.13), transparent 70%); }
        .pp-close-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; display: grid; gap: 1.4rem; grid-template-columns: 1fr; }
        @media (min-width: 920px) { .pp-close-inner { grid-template-columns: 1fr 1fr; } }
        .pp-close-card { position: relative; padding: 1.65rem; border-radius: 18px; background: linear-gradient(160deg, rgba(6,19,37,.84), rgba(2,11,30,.96)); border: 1px solid rgba(212,175,55,.2); box-shadow: 0 28px 68px rgba(2,11,30,.56); }
        .pp-close-actions { display: flex; gap: .9rem; flex-wrap: wrap; margin-top: 1.5rem; }
      `}</style>
    </section>
  );
}

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <MetaHeader />
      <main>
        <PrivacyHero />
        <CollectionAndUsage />
        <ProtectionAndSharing />
        <AnalyticsRetentionAndSafety />
        <ClosingBlocks />
      </main>
      <Footer />
    </>
  );
}
