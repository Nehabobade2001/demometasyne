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

function ContactHero({ onPrimary, onSecondary }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="cu-hero">
      <div aria-hidden className="cu-hero-grid" />
      <div aria-hidden className="cu-hero-vignette" />
      <div aria-hidden className="cu-hero-orb cu-hero-orb-l" />
      <div aria-hidden className="cu-hero-orb cu-hero-orb-r" />

      <svg aria-hidden className="cu-hero-mark" viewBox="0 0 580 420" fill="none">
        <defs>
          <linearGradient id="cu-mark-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4C542" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#00BFFF" stopOpacity="0.38" />
          </linearGradient>
        </defs>
        <rect x="80" y="66" width="420" height="286" rx="24" stroke="url(#cu-mark-line)" strokeWidth="1.2" opacity="0.3" />
        <path d="M140 150 H440" stroke="rgba(212,175,55,.18)" strokeWidth="1" />
        <path d="M140 212 H440" stroke="rgba(212,175,55,.14)" strokeWidth="1" />
        <path d="M140 274 H440" stroke="rgba(212,175,55,.12)" strokeWidth="1" />
        <path d="M176 226 L250 176 L320 226 L402 146" stroke="#00BFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.44" />
        <path d="M176 202 L250 246 L320 196 L402 238" stroke="#F4C542" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.34" />
        {[176, 250, 320, 402].map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy={[226, 176, 226, 146][i]} r="10" fill="rgba(0,191,255,.08)" stroke="rgba(0,191,255,.22)" />
            <circle cx={cx} cy={[226, 176, 226, 146][i]} r="4.5" fill="#00BFFF" opacity="0.62" />
          </g>
        ))}
        {[176, 250, 320, 402].map((cx, i) => (
          <g key={`${cx}-gold`}>
            <circle cx={cx} cy={[202, 246, 196, 238][i]} r="10" fill="rgba(244,197,66,.08)" stroke="rgba(244,197,66,.24)" />
            <circle cx={cx} cy={[202, 246, 196, 238][i]} r="4.5" fill="#F4C542" opacity="0.58" />
          </g>
        ))}
      </svg>

      <div className="cu-hero-inner">
        <div className="cu-hero-eb" style={{ animation: mounted ? "cuFadeUp .8s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span className="cu-hero-eb-bk">[</span>
          <span className="cu-hero-eb-tx">CONTACT US · METASYNEXA CAPITAL</span>
          <span className="cu-hero-eb-bk">]</span>
        </div>

        <h1 className="cu-hero-h1" style={{ animation: mounted ? "cuFadeUp 1s .15s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          Connect with <em>MetaSynexa</em>
          <br />
          <span className="cu-hero-grad">Capital.</span>
        </h1>

        <p className="cu-hero-sub" style={{ animation: mounted ? "cuFadeUp 1s .35s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          We believe meaningful financial participation begins with clarity, strategic understanding,
          and direct communication. Whether you are exploring capital participation, corporate growth
          opportunities, or strategic business collaboration, our team is available to guide you
          through the next steps.
        </p>

        <p className="cu-hero-note" style={{ animation: mounted ? "cuFadeUp 1s .5s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          Connect with MetaSynexa Capital to learn more about our framework, participation
          standards, and operational ecosystem.
        </p>

        <div className="cu-hero-actions" style={{ animation: mounted ? "cuFadeUp 1s .65s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <button type="button" className="cu-btn-primary" onClick={onPrimary}>
            Submit Inquiry
          </button>
          <button type="button" className="cu-btn-ghost" onClick={onSecondary}>
            Request Strategic Consultation
          </button>
        </div>

        <div className="cu-hero-meta" style={{ animation: mounted ? "cuFadeUp 1s .8s ease both" : "none", opacity: mounted ? undefined : 0 }}>
          <span><i /> General Inquiries</span>
          <span><i /> Strategic Consultation</span>
          <span><i /> Corporate Growth</span>
          <span><i /> Career Pathways</span>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@400;500;600&display=swap');

        @keyframes cuFadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes cuGridShift { 0% { background-position: 0 0, 0 0; } 100% { background-position: 60px 60px, 60px 60px; } }
        @keyframes cuFloat { 0%,100% { transform: translate(-50%, -50%) translateY(0); } 50% { transform: translate(-50%, -50%) translateY(-10px); } }
        @keyframes cuPulse { 0%,100% { opacity: .5; transform: scale(1); } 50% { opacity: 1; transform: scale(.9); } }

        .cu-hero { position: relative; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 8rem 0 5rem; background: linear-gradient(160deg, #020B1E 0%, #061325 45%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cu-hero-grid { position: absolute; inset: 0; pointer-events: none;
          background-image: linear-gradient(rgba(212,175,55,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 28%, transparent 80%);
          -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 28%, transparent 80%);
          animation: cuGridShift 34s linear infinite;
        }
        .cu-hero-vignette { position: absolute; inset: 0; background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(2,11,30,.02) 0%, rgba(2,11,30,.34) 58%, rgba(2,11,30,.82) 100%); }
        .cu-hero-orb { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(70px); }
        .cu-hero-orb-l { top: 14%; left: -9%; width: 440px; height: 440px; background: radial-gradient(circle, rgba(212,175,55,.18) 0%, transparent 70%); }
        .cu-hero-orb-r { bottom: 10%; right: -9%; width: 480px; height: 480px; background: radial-gradient(circle, rgba(0,191,255,.15) 0%, transparent 70%); }
        .cu-hero-mark { position: absolute; top: 54%; left: 50%; width: min(72vw, 780px); transform: translate(-50%, -50%); opacity: .58; pointer-events: none; animation: cuFloat 10s ease-in-out infinite; filter: drop-shadow(0 0 30px rgba(244,197,66,.08)); }

        .cu-hero-inner { position: relative; z-index: 2; max-width: 1100px; padding: 0 clamp(1.25rem, 5vw, 4rem); text-align: center; }
        .cu-hero-eb { display: inline-flex; align-items: center; gap: 14px; padding: 8px 18px; margin-bottom: 2rem; border: 1px solid rgba(212,175,55,.3); border-radius: 999px; background: linear-gradient(135deg, rgba(6,19,37,.7), rgba(2,11,30,.78)); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
        .cu-hero-eb-bk { font-family: 'DM Mono', monospace; color:#FFFFF #F4C542; font-size: .85rem; }
        .cu-hero-eb-tx { font-family: 'Cinzel', serif; font-size: .65rem; font-weight: 600; letter-spacing: .32em; color:#FFFFF #C0C0C0; }
        .cu-hero-h1 { font-family: 'Playfair Display', serif; font-weight: 600; font-size: clamp(2.4rem, 5.8vw, 4.8rem); line-height: 1.06; color:#FFFFF #F0EAD8; letter-spacing: -.01em; margin: 0 0 1.6rem; }
        .cu-hero-h1 em { color:#FFFFF rgba(240,234,216,.8); font-style: italic; }
        .cu-hero-grad { background: linear-gradient(135deg, #B8860B 0%, #D4AF37 35%, #F4C542 65%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .cu-hero-sub, .cu-hero-note { font-family: 'Cormorant Garamond', serif; font-size: clamp(1.08rem, 1.7vw, 1.3rem); line-height: 1.8; color:#FFFFF rgba(240,234,216,.68); max-width: 920px; margin: 0 auto; font-weight: 300; }
        .cu-hero-note { max-width: 760px; margin-top: 1rem; color:#FFFFF rgba(240,234,216,.58); }
        .cu-hero-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 2.4rem; }
        .cu-btn-primary, .cu-btn-ghost { display: inline-flex; align-items: center; justify-content: center; min-height: 54px; padding: 0 28px; border-radius: 6px; font-family: 'Cinzel', serif; font-size: .72rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; cursor: pointer; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease, color .25s ease; }
        .cu-btn-primary { border: none; background: linear-gradient(135deg, #B8860B 0%, #D4AF37 55%, #F4C542 100%); color:#FFFFF #020B1E; box-shadow: 0 10px 28px rgba(212,175,55,.26); }
        .cu-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 14px 34px rgba(244,197,66,.38), 0 0 20px rgba(0,191,255,.15); }
        .cu-btn-ghost { border: 1px solid rgba(212,175,55,.35); background: rgba(2,11,30,.22); color:#FFFFF #F0EAD8; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
        .cu-btn-ghost:hover { transform: translateY(-2px); border-color:#FFFFF rgba(0,191,255,.58); box-shadow: 0 10px 24px rgba(0,191,255,.16); color:#FFFFF #00BFFF; }
        .cu-hero-meta { display: inline-flex; gap: 1.3rem; flex-wrap: wrap; justify-content: center; margin-top: 2.3rem; }
        .cu-hero-meta span { display: inline-flex; align-items: center; gap: 8px; font-family: 'Cinzel', serif; font-size: .68rem; font-weight: 600; letter-spacing: .24em; text-transform: uppercase; color:#FFFFF #C0C0C0; }
        .cu-hero-meta i { width: 6px; height: 6px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.6); animation: cuPulse 2.4s ease-in-out infinite; }
        .cu-hero-meta span:nth-child(2) i, .cu-hero-meta span:nth-child(4) i { background: #00BFFF; box-shadow: 0 0 10px rgba(0,191,255,.65); }

        @media (max-width: 720px) {
          .cu-hero { min-height: auto; padding-top: 7rem; }
          .cu-hero-mark { width: 120vw; opacity: .42; }
          .cu-hero-eb-tx { letter-spacing: .22em; }
        }
      `}</style>
    </section>
  );
}

function InquiryTracks({ onSelect }) {
  const [ref, on] = useReveal();
  const cards = [
    {
      title: "Business Communication",
      body: "Official business-related discussions, framework inquiries, and participation guidance.",
      icon: "M4 6 h16 v12 H4 Z M4 10 h16 M8 3 v6 M16 3 v6",
      category: "General Support Inquiry",
    },
    {
      title: "Strategic Consultation",
      body: "Private consultation for individuals seeking deeper understanding of capital participation models and operational structure.",
      icon: "M12 3 a7 7 0 1 1 0 14 a7 7 0 0 1 0 -14 M12 9 v3 l2.5 2.5",
      category: "Strategic Consultation Request",
    },
    {
      title: "Corporate Growth Inquiries",
      body: "For business expansion, partner network participation, and corporate growth discussions.",
      icon: "M4 19 L10 13 L14 17 L20 9 M20 9 H15 M20 9 V14",
      category: "Corporate Growth Network Inquiry",
    },
    {
      title: "Career Inquiries",
      body: "For individuals interested in structured corporate opportunities and leadership pathways.",
      icon: "M12 12 a4 4 0 1 0 0-.01 M5 21 c0-4 3-6 7-6 s7 2 7 6",
      category: "Career Application Inquiry",
    },
  ];

  return (
    <section ref={ref} className="cu-tracks">
      <div aria-hidden className="cu-tracks-orb cu-tracks-orb-l" />
      <div aria-hidden className="cu-tracks-orb cu-tracks-orb-r" />

      <div className="cu-tracks-inner">
        <div className="cu-head" style={{ animation: on ? "cuFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cu-head-eb">GENERAL INQUIRIES</span>
          <h2 className="cu-head-h2">Speak with Our <span className="cu-head-grad">Strategic Team.</span></h2>
          <p className="cu-head-sub">
            For general business inquiries, framework understanding, and strategic discussions,
            connect with our official support team through the track that matches your objective.
          </p>
        </div>

        <div className="cu-tracks-grid">
          {cards.map((card, i) => (
            <article
              key={card.title}
              className="cu-track-card"
              style={{ animation: on ? `cuFadeUp .85s ${0.14 + i * 0.09}s ease both` : "none", opacity: on ? undefined : 0 }}
            >
              <div className="cu-track-icon">
                <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
                  <path d={card.icon} stroke="url(#cu-track-grad)" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
                  <defs>
                    <linearGradient id="cu-track-grad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#F4C542" />
                      <stop offset="100%" stopColor="#00BFFF" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
              <button type="button" className="cu-card-link" onClick={() => onSelect(card.category)}>
                Open Inquiry Track
              </button>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .cu-tracks { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #020B1E 0%, #07172C 50%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cu-tracks-orb { position: absolute; width: 520px; height: 520px; border-radius: 50%; filter: blur(80px); pointer-events: none; }
        .cu-tracks-orb-l { top: -8%; left: -10%; background: radial-gradient(circle, rgba(212,175,55,.14), transparent 70%); }
        .cu-tracks-orb-r { bottom: -12%; right: -10%; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }
        .cu-tracks-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; }
        .cu-head { text-align: center; max-width: 860px; margin: 0 auto 3.25rem; }
        .cu-head-eb { display: inline-block; font-family: 'DM Mono', monospace; font-size: .65rem; letter-spacing: .3em; color:#FFFFF #C9A84C; padding: 6px 14px; border: 1px solid rgba(212,175,55,.28); border-radius: 999px; margin-bottom: 1.25rem; }
        .cu-head-h2 { font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4vw, 3rem); color:#FFFFF #F0EAD8; line-height: 1.16; margin: 0 0 1rem; }
        .cu-head-grad { background: linear-gradient(135deg, #B8860B 0%, #F4C542 60%, #00BFFF 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color:#FFFFF transparent; color:#FFFFF transparent; font-style: italic; }
        .cu-head-sub { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; line-height: 1.8; color:#FFFFF rgba(240,234,216,.62); font-weight: 300; margin: 0; }
        .cu-tracks-grid { display: grid; gap: 1.35rem; grid-template-columns: 1fr; }
        @media (min-width: 760px) { .cu-tracks-grid { grid-template-columns: 1fr 1fr; } }
        .cu-track-card { position: relative; padding: 1.8rem 1.55rem; border-radius: 16px; background: linear-gradient(160deg, rgba(6,19,37,.78), rgba(2,11,30,.92)); border: 1px solid rgba(212,175,55,.2); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: 0 26px 60px rgba(2,11,30,.5); overflow: hidden; }
        .cu-track-card::before { content: ""; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(244,197,66,.07), transparent 40%, rgba(0,191,255,.07)); opacity: .55; pointer-events: none; }
        .cu-track-card:hover { border-color:#FFFFF rgba(0,191,255,.42); box-shadow: 0 30px 70px rgba(2,11,30,.6), 0 0 30px rgba(0,191,255,.12); }
        .cu-track-icon { position: relative; width: 52px; height: 52px; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; background: linear-gradient(160deg, rgba(6,19,37,.96), rgba(2,11,30,.98)); border: 1px solid rgba(212,175,55,.46); margin-bottom: 1rem; }
        .cu-track-card h3 { position: relative; font-family: 'Playfair Display', serif; font-size: 1.42rem; color:#FFFFF #F0EAD8; margin: 0 0 .75rem; }
        .cu-track-card p { position: relative; font-family: 'Cormorant Garamond', serif; font-size: 1.06rem; line-height: 1.75; color:#FFFFF rgba(240,234,216,.64); font-weight: 300; margin: 0 0 1.25rem; }
        .cu-card-link { position: relative; border: none; padding: 0; background: transparent; font-family: 'Cinzel', serif; font-size: .63rem; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color:#FFFFF #C9A84C; cursor: pointer; }
        .cu-card-link:hover { color:#FFFFF #00BFFF; }
      `}</style>
    </section>
  );
}

function ContactInformation() {
  const [ref, on] = useReveal();
  const channels = [
    {
      title: "Corporate Email",
      body: "Official communication for business and support-related inquiries.",
      tag: "Official Communication Channels",
    },
    {
      title: "Support Team",
      body: "Dedicated support for framework guidance and participation assistance.",
      tag: "Framework Guidance",
    },
    {
      title: "Career Support",
      body: "Corporate career-related application and growth support.",
      tag: "Career Desk",
    },
    {
      title: "Business Development Desk",
      body: "Strategic partnership and ecosystem growth discussions.",
      tag: "Growth Discussions",
    },
  ];

  const presence = [
    {
      title: "India Operations",
      body: "Strategic management, trading operations, business support, and ecosystem development.",
      accent: "gold",
    },
    {
      title: "Dubai Operations",
      body: "International operational coordination, strategic market support, and ecosystem expansion.",
      accent: "blue",
    },
    {
      title: "AI Intelligence Infrastructure",
      body: "Digital analytical systems supporting market intelligence and strategic execution.",
      accent: "mix",
    },
  ];

  return (
    <section ref={ref} className="cu-info">
      <div aria-hidden className="cu-info-grid" />

      <div className="cu-info-inner">
        <div className="cu-info-layout">
          <div className="cu-info-copy" style={{ animation: on ? "cuFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
            <span className="cu-head-eb">CONTACT INFORMATION SECTION</span>
            <h2 className="cu-head-h2">Official <span className="cu-head-grad">Communication Channels.</span></h2>
            <p className="cu-head-sub">
              Structured communication ensures the right inquiry reaches the right internal team.
              Each channel supports a specific category of conversation, from participation guidance
              to corporate growth coordination.
            </p>
          </div>

          <div className="cu-info-cards">
            {channels.map((item, i) => (
              <article
                key={item.title}
                className="cu-info-card"
                style={{ animation: on ? `cuFadeUp .85s ${0.14 + i * 0.08}s ease both` : "none", opacity: on ? undefined : 0 }}
              >
                <span className="cu-info-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="cu-presence-wrap">
          <div className="cu-presence-head" style={{ animation: on ? "cuFadeUp .8s .18s ease both" : "none", opacity: on ? undefined : 0 }}>
            <span className="cu-head-eb">OPERATIONAL PRESENCE</span>
            <h2 className="cu-head-h2">Strategic Operational <span className="cu-head-grad">Locations.</span></h2>
          </div>

          <div className="cu-presence-grid">
            {presence.map((item, i) => (
              <article
                key={item.title}
                className={`cu-presence-card ${item.accent}`}
                style={{ animation: on ? `cuFadeUp .85s ${0.26 + i * 0.1}s ease both` : "none", opacity: on ? undefined : 0 }}
              >
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .cu-info { position: relative; padding: clamp(5rem, 8vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #061325 0%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cu-info-grid { position: absolute; inset: 0; pointer-events: none; opacity: .28;
          background-image: linear-gradient(rgba(212,175,55,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,.03) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse at center, black 34%, transparent 88%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 34%, transparent 88%);
        }
        .cu-info-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; }
        .cu-info-layout { display: grid; gap: 2rem; align-items: start; }
        @media (min-width: 980px) { .cu-info-layout { grid-template-columns: .9fr 1.1fr; } }
        .cu-info-copy { max-width: 520px; }
        .cu-info-cards, .cu-presence-grid { display: grid; gap: 1.2rem; grid-template-columns: 1fr; }
        @media (min-width: 760px) { .cu-info-cards { grid-template-columns: 1fr 1fr; } }
        @media (min-width: 960px) { .cu-presence-grid { grid-template-columns: repeat(3, 1fr); } }
        .cu-info-card, .cu-presence-card { position: relative; padding: 1.55rem; border-radius: 15px; background: linear-gradient(160deg, rgba(6,19,37,.8), rgba(2,11,30,.94)); border: 1px solid rgba(212,175,55,.18); box-shadow: 0 20px 54px rgba(2,11,30,.48); overflow: hidden; }
        .cu-info-card::before, .cu-presence-card::before { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(135deg, rgba(244,197,66,.05), transparent 42%, rgba(0,191,255,.06)); }
        .cu-info-tag { position: relative; display: inline-flex; margin-bottom: .8rem; padding: 4px 10px; border: 1px solid rgba(244,197,66,.28); border-radius: 999px; font-family: 'DM Mono', monospace; font-size: .56rem; letter-spacing: .22em; text-transform: uppercase; color:#FFFFF #C9A84C; background: rgba(244,197,66,.06); }
        .cu-info-card h3, .cu-presence-card h3 { position: relative; font-family: 'Playfair Display', serif; font-size: 1.25rem; color:#FFFFF #F0EAD8; margin: 0 0 .6rem; }
        .cu-info-card p, .cu-presence-card p { position: relative; font-family: 'Cormorant Garamond', serif; font-size: 1.04rem; line-height: 1.72; color:#FFFFF rgba(240,234,216,.64); font-weight: 300; margin: 0; }
        .cu-presence-wrap { margin-top: 3.4rem; }
        .cu-presence-head { text-align: center; max-width: 760px; margin: 0 auto 2rem; }
        .cu-presence-card.gold { border-color:#FFFFF rgba(212,175,55,.22); }
        .cu-presence-card.blue { border-color:#FFFFF rgba(0,191,255,.22); }
        .cu-presence-card.mix { border-color:#FFFFF rgba(162,196,214,.22); }
      `}</style>
    </section>
  );
}

function InquiryFormSection({ category, setCategory, onConsultation }) {
  const [ref, on] = useReveal();
  const categories = [
    "Capital Participation Inquiry",
    "Strategic Consultation Request",
    "Corporate Growth Network Inquiry",
    "Career Application Inquiry",
    "Business Collaboration Inquiry",
    "General Support Inquiry",
  ];

  return (
    <section ref={ref} id="contact-form" className="cu-form-sec">
      <div aria-hidden className="cu-form-orb cu-form-orb-l" />
      <div aria-hidden className="cu-form-orb cu-form-orb-r" />

      <div className="cu-form-inner">
        <div className="cu-form-copy" style={{ animation: on ? "cuFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cu-head-eb">INQUIRY FORM SECTION</span>
          <h2 className="cu-head-h2">Submit Your <span className="cu-head-grad">Inquiry.</span></h2>
          <p className="cu-head-sub">
            Use the official inquiry form to connect with the MetaSynexa Capital team. Our team
            reviews all inquiries under internal response protocols.
          </p>
          <div className="cu-form-list">
            {categories.map((item) => (
              <span key={item}><i /> {item}</span>
            ))}
          </div>
        </div>

        <div className="cu-form-card" style={{ animation: on ? "cuFadeUp .85s .15s ease both" : "none", opacity: on ? undefined : 0 }}>
          <form className="cu-form" onSubmit={(e) => e.preventDefault()}>
            <label>
              <span>Full Name</span>
              <input type="text" name="name" placeholder="Enter your name" />
            </label>
            <label>
              <span>Email Address</span>
              <input type="email" name="email" placeholder="Enter your email" />
            </label>
            <label>
              <span>Inquiry Category</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" rows="6" placeholder="Share your inquiry, objective, or requested discussion context." />
            </label>

            <div className="cu-form-actions">
              <button type="submit" className="cu-btn-primary">Submit Inquiry</button>
              <button type="button" className="cu-btn-ghost" onClick={onConsultation}>Request Strategic Consultation</button>
            </div>
          </form>
        </div>
      </div>

      <style>{`
        .cu-form-sec { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #020B1E 0%, #07172C 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cu-form-orb { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(80px); }
        .cu-form-orb-l { top: -10%; left: -12%; width: 520px; height: 520px; background: radial-gradient(circle, rgba(212,175,55,.12), transparent 70%); }
        .cu-form-orb-r { bottom: -10%; right: -12%; width: 560px; height: 560px; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }
        .cu-form-inner { position: relative; z-index: 2; max-width: 1180px; margin: 0 auto; display: grid; gap: 2rem; align-items: start; }
        @media (min-width: 960px) { .cu-form-inner { grid-template-columns: .9fr 1.1fr; } }
        .cu-form-copy { max-width: 520px; }
        .cu-form-list { display: grid; gap: .75rem; margin-top: 1.5rem; }
        .cu-form-list span { display: inline-flex; align-items: center; gap: 9px; font-family: 'Cinzel', serif; font-size: .72rem; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color:#FFFFF #C0C0C0; }
        .cu-form-list i { width: 7px; height: 7px; border-radius: 50%; background: #F4C542; box-shadow: 0 0 10px rgba(244,197,66,.6); flex-shrink: 0; }
        .cu-form-card { position: relative; padding: 1.6rem; border-radius: 18px; background: linear-gradient(160deg, rgba(6,19,37,.84), rgba(2,11,30,.96)); border: 1px solid rgba(212,175,55,.2); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); box-shadow: 0 28px 68px rgba(2,11,30,.56); }
        .cu-form { display: grid; gap: 1rem; }
        .cu-form label { display: grid; gap: .55rem; }
        .cu-form label span { font-family: 'DM Mono', monospace; font-size: .64rem; letter-spacing: .22em; text-transform: uppercase; color:#FFFFF #C9A84C; }
        .cu-form input, .cu-form select, .cu-form textarea {
          width: 100%;
          border: 1px solid rgba(212,175,55,.18);
          background: rgba(2,11,30,.55);
          color:#FFFFF #F0EAD8;
          border-radius: 10px;
          padding: 14px 15px;
          font-family: 'Outfit', sans-serif;
          font-size: .95rem;
          outline: none;
          transition: border-color .25s ease, box-shadow .25s ease, background .25s ease;
        }
        .cu-form input::placeholder, .cu-form textarea::placeholder { color:#FFFFF rgba(240,234,216,.35); }
        .cu-form input:focus, .cu-form select:focus, .cu-form textarea:focus {
          border-color:#FFFFF rgba(0,191,255,.5);
          box-shadow: 0 0 0 3px rgba(0,191,255,.08);
          background: rgba(2,11,30,.74);
        }
        .cu-form textarea { resize: vertical; min-height: 150px; }
        .cu-form-actions { display: flex; gap: .9rem; flex-wrap: wrap; margin-top: .5rem; }
      `}</style>
    </section>
  );
}

function ResponseStandards() {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="cu-standards">
      <div className="cu-standards-inner">
        <div className="cu-standards-head" style={{ animation: on ? "cuFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          <span className="cu-head-eb">RESPONSE STANDARDS</span>
          <h2 className="cu-head-h2">Structured Communication. <span className="cu-head-grad">Professional Support.</span></h2>
        </div>

        <div className="cu-standards-grid">
          <article className="cu-standard-card" style={{ animation: on ? "cuFadeUp .85s .12s ease both" : "none", opacity: on ? undefined : 0 }}>
            <h3>Internal Response Protocols</h3>
            <p>
              MetaSynexa Capital follows a structured internal communication process designed to
              ensure clarity, professional support, and efficient response management. Our
              objective is to provide timely, transparent, and professional communication for
              every inquiry.
            </p>
          </article>

          <article className="cu-standard-card" style={{ animation: on ? "cuFadeUp .85s .22s ease both" : "none", opacity: on ? undefined : 0 }}>
            <h3>Professional Communication Standards</h3>
            <p>
              To maintain operational efficiency and ecosystem integrity, all communication
              requests are reviewed through official internal channels. Participation and career
              opportunities remain subject to internal review and eligibility standards.
            </p>
          </article>
        </div>
      </div>

      <style>{`
        .cu-standards { position: relative; padding: clamp(4.6rem, 8vw, 6.5rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #07172C 0%, #020B1E 100%); font-family: 'Outfit', sans-serif; }
        .cu-standards-inner { max-width: 1180px; margin: 0 auto; }
        .cu-standards-head { text-align: center; max-width: 820px; margin: 0 auto 2.2rem; }
        .cu-standards-grid { display: grid; gap: 1.3rem; grid-template-columns: 1fr; }
        @media (min-width: 860px) { .cu-standards-grid { grid-template-columns: 1fr 1fr; } }
        .cu-standard-card { position: relative; padding: 1.7rem 1.55rem; border-radius: 16px; background: linear-gradient(160deg, rgba(6,19,37,.8), rgba(2,11,30,.94)); border: 1px solid rgba(212,175,55,.18); box-shadow: 0 20px 56px rgba(2,11,30,.48); }
        .cu-standard-card h3 { font-family: 'Playfair Display', serif; font-size: 1.45rem; color:#FFFFF #F0EAD8; margin: 0 0 .75rem; }
        .cu-standard-card p { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; line-height: 1.78; color:#FFFFF rgba(240,234,216,.64); font-weight: 300; margin: 0; }
      `}</style>
    </section>
  );
}

function ClosingSection({ onPrimary, onSecondary }) {
  const [ref, on] = useReveal();

  return (
    <section ref={ref} className="cu-close">
      <div aria-hidden className="cu-close-orb cu-close-orb-l" />
      <div aria-hidden className="cu-close-orb cu-close-orb-r" />

      <div className="cu-close-inner">
        <span className="cu-head-eb" style={{ animation: on ? "cuFadeUp .8s ease both" : "none", opacity: on ? undefined : 0 }}>
          START THE CONVERSATION
        </span>
        <h2 className="cu-close-h2" style={{ animation: on ? "cuFadeUp .9s .12s ease both" : "none", opacity: on ? undefined : 0 }}>
          Explore structured capital participation, business growth opportunities, and
          professional career pathways with <span className="cu-head-grad">clarity.</span>
        </h2>
        <p className="cu-close-sub" style={{ animation: on ? "cuFadeUp .95s .22s ease both" : "none", opacity: on ? undefined : 0 }}>
          Take the first step toward understanding the MetaSynexa Capital financial ecosystem
          through direct, structured communication.
        </p>

        <div className="cu-close-actions" style={{ animation: on ? "cuFadeUp 1s .32s ease both" : "none", opacity: on ? undefined : 0 }}>
          <button type="button" className="cu-btn-primary" onClick={onPrimary}>Submit Inquiry</button>
          <button type="button" className="cu-btn-ghost" onClick={onSecondary}>Request Strategic Consultation</button>
        </div>
      </div>

      <style>{`
        .cu-close { position: relative; padding: clamp(5rem, 9vw, 7rem) clamp(1.25rem, 5vw, 4rem); background: linear-gradient(180deg, #020B1E 0%, #020B1E 100%); overflow: hidden; font-family: 'Outfit', sans-serif; }
        .cu-close-orb { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(85px); }
        .cu-close-orb-l { top: -14%; left: -10%; width: 540px; height: 540px; background: radial-gradient(circle, rgba(212,175,55,.16), transparent 70%); }
        .cu-close-orb-r { bottom: -14%; right: -10%; width: 580px; height: 580px; background: radial-gradient(circle, rgba(0,191,255,.14), transparent 70%); }
        .cu-close-inner { position: relative; z-index: 2; max-width: 920px; margin: 0 auto; text-align: center; }
        .cu-close-h2 { font-family: 'Playfair Display', serif; font-size: clamp(2.1rem, 4.5vw, 3.55rem); color:#FFFFF #F0EAD8; line-height: 1.16; margin: 0 0 1.35rem; }
        .cu-close-sub { font-family: 'Cormorant Garamond', serif; font-size: 1.14rem; line-height: 1.8; color: rgba(240,234,216,.64); font-weight: 300; max-width: 760px; margin: 0 auto 2.3rem; }
        .cu-close-actions { display: inline-flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
      `}</style>
    </section>
  );
}

export default function ContactUs() {
  const [category, setCategory] = useState("General Support Inquiry");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const focusForm = (nextCategory) => {
    if (nextCategory) setCategory(nextCategory);
    const form = document.getElementById("contact-form");
    if (form) form.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <MetaHeader />
      <main>
        <ContactHero
          onPrimary={() => focusForm("General Support Inquiry")}
          onSecondary={() => focusForm("Strategic Consultation Request")}
        />
        <InquiryTracks onSelect={focusForm} />
        <ContactInformation />
        <InquiryFormSection
          category={category}
          setCategory={setCategory}
          onConsultation={() => focusForm("Strategic Consultation Request")}
        />
        <ResponseStandards />
        <ClosingSection
          onPrimary={() => focusForm("General Support Inquiry")}
          onSecondary={() => focusForm("Strategic Consultation Request")}
        />
      </main>
      <Footer />
    </>
  );
}
