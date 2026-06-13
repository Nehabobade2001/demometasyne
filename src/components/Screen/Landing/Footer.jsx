import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const isRoute = (href) => typeof href === "string" && href.startsWith("/");
const FooterAnchor = ({ href, children, ...rest }) =>
  isRoute(href) ? (
    <Link to={href} {...rest}>{children}</Link>
  ) : (
    <a href={href} {...rest}>{children}</a>
  );

/* ── Social icons ── */
const IcLinkedIn = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="3" />
    <line x1="7" y1="11" x2="7" y2="17" />
    <circle cx="7" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
    <path d="M11 17v-6m0 2c0-1.5 1-2 2.5-2s2.5.5 2.5 2.5V17" />
  </svg>
);
const IcX = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4l16 16M20 4L4 20" />
  </svg>
);
const IcMail = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);
const IcGlobe = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
  </svg>
);

export default function Footer() {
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
      { threshold: 0.08 }
    );
    obs.observe(rootRef.current);
    return () => obs.disconnect();
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const cols = [
    {
      title: "Quick Links",
      links: [
        { label: "Home", href: "/" },
        { label: "Capital Framework", href: "/capital-plans" },
        { label: "How It Works", href: "/how-it-works" },
        { label: "Careers", href: "/careers" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Leadership", href: "/leadership" },
        { label: "Corporate Profile", href: "/corporate-profile" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Risk Disclosure", href: "/risk-disclosure" },
        { label: "Terms & Conditions", href: "/terms-conditions" },
        { label: "Privacy Policy", href: "/privacy-policy" },
      ],
    },
  ];

  return (
    <footer ref={rootRef} className="ft-section">
      <div aria-hidden className="ft-orb ft-orb-l" />
      <div aria-hidden className="ft-orb ft-orb-r" />
      <div aria-hidden className="ft-grid" />

      {/* Top hairline */}
      <span aria-hidden className="ft-top-rule"
        style={{ width: visible ? "100%" : 0 }} />

      <div className="ft-inner">
        {/* Brand band */}
        <div className="ft-brand"
          style={{ animation: visible ? "ftFadeUp .8s ease both" : "none", opacity: visible ? undefined : 0 }}>
          <div className="ft-brand-copy">
            <div className="ft-brand-lockup">
              <div className="ft-brand-visual">
                <span aria-hidden className="ft-brand-orbit" />
                <img src="/metasynexalogo1st.png" alt="MetaSynexa Bull Icon" className="ft-brand-icon" />
              </div>
              <img src="/metasynexalogo2nd.png" alt="MetaSynexa Capital" className="ft-brand-wordmark" />
            </div>
            <span className="ft-brand-tag">Private Capital Intelligence &middot; India / Dubai</span>
          </div>
        </div>

        {/* Top columns */}
        <div className="ft-grid-cols">
          {/* About column */}
          <div className="ft-col ft-col-about"
            style={{ animation: visible ? "ftFadeUp .8s .15s ease both" : "none", opacity: visible ? undefined : 0 }}>
            <h4 className="ft-col-title">Capital Intelligence</h4>
            <p className="ft-col-body">
              A private portfolio intelligence framework designed for{" "}
              <span className="ft-em-gold">disciplined market participation</span>{" "}
              and{" "}
              <span className="ft-em-blue">structured capital growth</span>.
            </p>
            <div className="ft-socials">
              {[
                { Ic: IcLinkedIn, label: "LinkedIn" },
                { Ic: IcX, label: "X" },
                { Ic: IcMail, label: "Email" },
                { Ic: IcGlobe, label: "Web" },
              ].map(({ Ic, label }, i) => (
                <a
                  key={label}
                  href="#"
                  className="ft-social"
                  aria-label={label}
                  style={{
                    animation: visible ? `ftFadeUp .7s ${0.45 + i * 0.06}s ease both` : "none",
                    opacity: visible ? undefined : 0,
                  }}
                >
                  <span aria-hidden className="ft-social-ring" />
                  <Ic />
                </a>
              ))}
            </div>
          </div>

          {cols.map((col, idx) => (
            <div key={col.title} className="ft-col"
              style={{ animation: visible ? `ftFadeUp .8s ${0.28 + idx * 0.1}s ease both` : "none", opacity: visible ? undefined : 0 }}>
              <h4 className="ft-col-title">{col.title}</h4>
              <ul className="ft-links">
                {col.links.map((l, i) => (
                  <li key={l.label}>
                    <FooterAnchor href={l.href} className="ft-link">
                      <span aria-hidden className="ft-link-dot" />
                      <span className="ft-link-text">{l.label}</span>
                      <span aria-hidden className="ft-link-arrow">
                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6h7m-3-3l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                    </FooterAnchor>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="ft-disclaimer"
          style={{ animation: visible ? "ftFadeUp .9s .8s ease both" : "none", opacity: visible ? undefined : 0 }}>
          <span aria-hidden className="ft-disc-corner tl" />
          <span aria-hidden className="ft-disc-corner tr" />
          <span aria-hidden className="ft-disc-corner bl" />
          <span aria-hidden className="ft-disc-corner br" />

          <div className="ft-disc-head">
            <span className="ft-disc-ico">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <line x1="12" y1="8" x2="12" y2="13" />
                <line x1="12" y1="16" x2="12" y2="16" />
              </svg>
            </span>
            <span className="ft-disc-label">Footer Disclaimer</span>
            <span aria-hidden className="ft-disc-line" />
          </div>

          <p className="ft-disc-body">
            MetaSynexa Capital operates as a{" "}
            <span className="ft-em-gold">private portfolio participation framework</span>.
            All market participation involves risk. Performance targets are{" "}
            <span className="ft-em-blue">market-linked and non-guaranteed</span>.
            Nothing on this website constitutes financial advice, guaranteed returns,
            or public investment solicitation.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="ft-bottom"
          style={{ animation: visible ? "ftFadeUp .8s 1s ease both" : "none", opacity: visible ? undefined : 0 }}>
          <div className="ft-bottom-l">
            <span className="ft-copyright">
              &copy; {new Date().getFullYear()} MetaSynexa Capital. All rights reserved.
            </span>
            <span aria-hidden className="ft-bottom-sep" />
            <span className="ft-bottom-locale">
              <span aria-hidden className="ft-locale-dot" />
              India &middot; Dubai
            </span>
          </div>
          <div className="ft-bottom-r">
            <FooterAnchor href="/privacy-policy" className="ft-legal">Privacy</FooterAnchor>
            <span aria-hidden className="ft-bottom-sep small" />
            <FooterAnchor href="/terms-conditions" className="ft-legal">Terms</FooterAnchor>
            <span aria-hidden className="ft-bottom-sep small" />
            <FooterAnchor href="/risk-disclosure" className="ft-legal">Disclosures</FooterAnchor>

            <button className="ft-top" onClick={scrollTop} aria-label="Back to top">
              <span aria-hidden className="ft-top-ring" />
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M8 13V3m-4 4l4-4 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&display=swap');
        @property --ft-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

        @keyframes ftFadeUp { from { opacity:0; transform:translateY(20px) } to { opacity:1; transform:translateY(0) } }
        @keyframes ftPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.45;transform:scale(.85)} }
        @keyframes ftSpin { to { --ft-a: 360deg; } }
        @keyframes ftGridPan { 0%{background-position:0 0,0 0} 100%{background-position:80px 80px,80px 80px} }

        .ft-section {
          position:relative; width:100%; overflow:hidden;
          padding: clamp(4rem,8vw,6rem) clamp(1.25rem,5vw,4rem) 2rem;
          background: linear-gradient(180deg, #020B1E 0%, #020B1E 60%, #000814 100%);
          font-family: 'Outfit', sans-serif;
          color: rgba(240,234,216,.7);
        }
        .ft-orb { position:absolute; border-radius:50%; pointer-events:none; z-index:0; filter:blur(10px); }
        .ft-orb-l { top:-12%; left:-12%; width:520px; height:520px;
          background: radial-gradient(circle, rgba(212,175,55,.1) 0%, transparent 72%); }
        .ft-orb-r { bottom:-15%; right:-10%; width:560px; height:560px;
          background: radial-gradient(circle, rgba(0,191,255,.1) 0%, transparent 72%); }
        .ft-grid {
          position:absolute; inset:0; pointer-events:none; z-index:0;
          background-image:
            linear-gradient(rgba(212,175,55,.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,191,255,.02) 1px, transparent 1px);
          background-size: 80px 80px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 88%);
          animation: ftGridPan 28s linear infinite;
        }

        .ft-top-rule {
          position: absolute; top: 0; left: 0;
          height: 1px; width: 0;
          background: linear-gradient(90deg, transparent, rgba(212,175,55,.5), rgba(0,191,255,.4), rgba(212,175,55,.5), transparent);
          box-shadow: 0 0 12px rgba(0,191,255,.15);
          transition: width 1.8s ease .3s;
          z-index: 2;
        }

        .ft-inner {
          position: relative; z-index: 2;
          max-width: 1200px; margin: 0 auto;
        }

        /* Brand */
        .ft-brand {
          display:flex; align-items:center;
          padding-bottom: 2.5rem;
          margin-bottom: 2.5rem;
          border-bottom: 1px dashed rgba(212,175,55,.18);
          --ft-icon-size: 72px;
          --ft-ring-size: 70px;
          --ft-ring-offset: 1px;
          --ft-wordmark-h: 72px;
        }
        .ft-brand-visual {
          position: relative;
          width: var(--ft-icon-size);
          height: var(--ft-icon-size);
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .ft-brand-orbit {
          position:absolute; inset: var(--ft-ring-offset); border-radius:50%;
          background: conic-gradient(from var(--ft-a),
            transparent 0deg, rgba(244,197,66,.85) 80deg,
            rgba(0,191,255,.6) 180deg, transparent 270deg);
          mask: radial-gradient(circle, transparent 62%, black 68%);
          -webkit-mask: radial-gradient(circle, transparent 62%, black 68%);
          filter: drop-shadow(0 0 8px rgba(244,197,66,.24)) drop-shadow(0 0 14px rgba(0,191,255,.14));
          animation: ftSpin 5.4s linear infinite;
        }
        .ft-brand-icon {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          filter: drop-shadow(0 2px 10px rgba(212,175,55,.28));
          transition: transform .35s ease, filter .35s ease;
        }
        .ft-brand-copy {
          display:flex;
          flex-direction:column;
          gap: .4rem;
        }
        .ft-brand-lockup {
          display:flex;
          align-items:center;
          gap: .55rem;
        }
        .ft-brand-wordmark {
          height: var(--ft-wordmark-h);
          width: auto;
          max-width: none;
          object-fit: contain;
          display: block;
          filter: drop-shadow(0 2px 8px rgba(212,175,55,.16));
          transition: transform .35s ease, filter .35s ease;
        }
        .ft-brand-tag {
          font-family:'DM Mono', monospace; font-size: .68rem; letter-spacing: .22em;
          color: rgba(201,168,76,.7); text-transform: uppercase;
        }
        .ft-brand:hover .ft-brand-icon,
        .ft-brand:hover .ft-brand-wordmark {
          transform: scale(1.03);
          filter: drop-shadow(0 4px 16px rgba(244,197,66,.45));
        }

        /* Columns grid */
        .ft-grid-cols {
          display: grid; gap: 2.5rem;
          grid-template-columns: 1fr;
          margin-bottom: 3rem;
        }
        @media (min-width: 720px) {
          .ft-grid-cols { grid-template-columns: 1fr 1fr 1fr 1fr; gap: 2rem; }
        }

        .ft-col-title {
          font-family:'Cinzel', serif; font-size: .68rem; font-weight: 600;
          letter-spacing: .32em; text-transform: uppercase;
          color: #c9a84c; margin-bottom: 1.2rem;
          padding-bottom: .65rem;
          border-bottom: 1px solid rgba(212,175,55,.15);
          position: relative;
        }
        .ft-col-title::after {
          content:''; position:absolute; left:0; bottom:-1px;
          width: 28px; height: 1px;
          background: linear-gradient(90deg, #F4C542, #00BFFF);
          box-shadow: 0 0 6px rgba(0,191,255,.3);
        }

        /* About column */
        .ft-col-body {
          font-family:'Cormorant Garamond',Georgia,serif;
          font-size: 1.1rem; line-height: 1.7; font-weight: 400;
          color: #ffffff; margin-bottom: 1.5rem;
        }
        .ft-em-gold { color:#F4C542; font-style:italic; }
        .ft-em-blue { color:#00BFFF; font-style:italic; }

        /* Socials */
        .ft-socials { display:flex; gap: .65rem; }
        .ft-social {
          position: relative;
          width: 38px; height: 38px;
          display:flex; align-items:center; justify-content:center;
          border-radius: 50%;
          background: linear-gradient(160deg, rgba(6,19,37,.55), rgba(2,11,30,.78));
          border: 1px solid rgba(212,175,55,.22);
          color: rgba(201,168,76,.78);
          backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
          transition: transform .3s ease, color .3s ease, border-color .3s ease, box-shadow .3s ease;
          text-decoration: none;
        }
        .ft-social-ring {
          position:absolute; inset:-2px; border-radius:50%;
          background: conic-gradient(from var(--ft-a),
            transparent 0deg, rgba(244,197,66,.7) 80deg, rgba(0,191,255,.55) 180deg, transparent 270deg);
          mask: radial-gradient(circle, transparent 60%, black 62%);
          -webkit-mask: radial-gradient(circle, transparent 60%, black 62%);
          animation: ftSpin 6s linear infinite;
          opacity: 0; transition: opacity .3s ease;
        }
        .ft-social:hover .ft-social-ring { opacity: 1; }
        .ft-social:hover {
          transform: translateY(-3px);
          color: #F4C542;
          border-color: rgba(0,191,255,.55);
          box-shadow: 0 8px 20px rgba(2,11,30,.5), 0 0 14px rgba(0,191,255,.22);
        }

        /* Link list */
        .ft-links { list-style:none; padding:0; margin:0;
          display:flex; flex-direction:column; gap: .55rem; }
        .ft-link {
          position: relative;
          display: flex; align-items:center; gap: 10px;
          padding: 4px 0;
          font-family:'Outfit', sans-serif; font-size: .92rem;
          color: rgba(240,234,216,.65); text-decoration: none;
          transition: color .3s ease, transform .3s ease;
        }
        .ft-link-dot {
          width: 4px; height: 4px; border-radius: 50%;
          background: rgba(212,175,55,.45);
          transition: background .3s ease, box-shadow .3s ease, transform .3s ease;
          flex-shrink: 0;
        }
        .ft-link-arrow {
          display:inline-flex; opacity: 0;
          transform: translateX(-4px); color: #00BFFF;
          transition: opacity .3s ease, transform .3s ease;
        }
        .ft-link:hover { color: #f0ead8; transform: translateX(4px); }
        .ft-link:hover .ft-link-dot {
          background: #F4C542; transform: scale(1.4);
          box-shadow: 0 0 6px rgba(244,197,66,.6);
        }
        .ft-link:hover .ft-link-arrow { opacity: 1; transform: translateX(0); }

        /* Disclaimer */
        .ft-disclaimer {
          position: relative;
          padding: 1.5rem 1.75rem;
          border-radius: 12px;
          background: linear-gradient(160deg, rgba(6,19,37,.5) 0%, rgba(2,11,30,.7) 100%);
          border: 1px solid rgba(212,175,55,.22);
          backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 14px 36px rgba(2,11,30,.45);
          margin-bottom: 2.5rem;
          overflow: hidden;
        }
        .ft-disc-corner {
          position:absolute; width: 14px; height: 14px;
          border-style: solid; border-width: 0;
          border-color: rgba(244,197,66,.5);
        }
        .ft-disc-corner.tl { top:8px; left:8px; border-top-width:1px; border-left-width:1px; }
        .ft-disc-corner.tr { top:8px; right:8px; border-top-width:1px; border-right-width:1px; }
        .ft-disc-corner.bl { bottom:8px; left:8px; border-bottom-width:1px; border-left-width:1px; }
        .ft-disc-corner.br { bottom:8px; right:8px; border-bottom-width:1px; border-right-width:1px; }
        .ft-disc-head {
          display:flex; align-items:center; gap: 12px;
          margin-bottom: .85rem;
        }
        .ft-disc-ico {
          display:inline-flex; align-items:center; justify-content:center;
          width: 28px; height: 28px; border-radius: 50%;
          background: linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98));
          border: 1px solid rgba(244,197,66,.4);
          color: #F4C542;
          box-shadow: inset 0 0 8px rgba(244,197,66,.15);
        }
        .ft-disc-label {
          font-family:'Cinzel',serif; font-size: .68rem; font-weight: 600;
          letter-spacing: .3em; text-transform: uppercase; color: #c9a84c;
        }
        .ft-disc-line {
          flex: 1; height: 1px;
          background: linear-gradient(90deg, rgba(212,175,55,.4), transparent);
        }
        .ft-disc-body {
          font-family:'DM Mono', monospace;
          font-size: .76rem; line-height: 1.7; letter-spacing: .02em;
          color: rgba(240,234,216,.5); margin: 0;
        }

        /* Bottom bar */
        .ft-bottom {
          display:flex; flex-wrap: wrap; align-items:center; gap: 1rem;
          justify-content: space-between;
          padding-top: 1.5rem;
          border-top: 1px dashed rgba(212,175,55,.16);
        }
        .ft-bottom-l, .ft-bottom-r {
          display: flex; align-items: center; gap: .85rem; flex-wrap: wrap;
        }
        .ft-copyright {
          font-family:'DM Mono', monospace; font-size: .7rem; letter-spacing: .04em;
          color: rgba(240,234,216,.42);
        }
        .ft-bottom-sep {
          width: 1px; height: 12px; background: rgba(212,175,55,.25);
        }
        .ft-bottom-sep.small { height: 10px; opacity: .6; }
        .ft-bottom-locale {
          display:inline-flex; align-items:center; gap: 6px;
          font-family:'Cinzel', serif; font-size: .6rem; font-weight: 600;
          letter-spacing: .32em; color: rgba(201,168,76,.7);
          text-transform: uppercase;
        }
        .ft-locale-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 6px #22c55e, 0 0 10px rgba(34,197,94,.4);
          animation: ftPulse 1.8s ease-in-out infinite;
        }
        .ft-legal {
          font-family:'Cinzel', serif; font-size: .62rem; font-weight: 600;
          letter-spacing: .26em; text-transform: uppercase;
          color: rgba(240,234,216,.6); text-decoration: none;
          transition: color .3s ease;
        }
        .ft-legal:hover { color: #F4C542; }

        /* Back to top */
        .ft-top {
          position: relative;
          width: 38px; height: 38px; margin-left: .85rem;
          display:inline-flex; align-items:center; justify-content:center;
          border-radius: 50%;
          background: linear-gradient(160deg, rgba(6,19,37,.6), rgba(2,11,30,.85));
          border: 1px solid rgba(0,191,255,.4);
          color: #00BFFF; cursor: pointer;
          transition: transform .3s ease, border-color .3s ease, box-shadow .3s ease;
        }
        .ft-top-ring {
          position:absolute; inset:-2px; border-radius:50%;
          background: conic-gradient(from var(--ft-a),
            transparent 0deg, rgba(244,197,66,.8) 70deg, rgba(0,191,255,.65) 180deg, transparent 270deg);
          mask: radial-gradient(circle, transparent 60%, black 62%);
          -webkit-mask: radial-gradient(circle, transparent 60%, black 62%);
          animation: ftSpin 5s linear infinite;
        }
        .ft-top:hover {
          transform: translateY(-3px);
          border-color: rgba(244,197,66,.6);
          box-shadow: 0 8px 18px rgba(2,11,30,.5),
            0 0 14px rgba(0,191,255,.3), 0 0 8px rgba(244,197,66,.2);
        }
        @media (max-width: 768px) {
          .ft-brand {
            --ft-icon-size: 60px;
            --ft-ring-size: 58px;
            --ft-wordmark-h: 60px;
          }
          .ft-brand-lockup { gap: .5rem; }
        }
        @media (max-width: 540px) {
          .ft-brand {
            --ft-icon-size: 52px;
            --ft-ring-size: 50px;
            --ft-wordmark-h: 48px;
          }
          .ft-brand-lockup { gap: .42rem; }
          .ft-brand-tag {
            font-size: .58rem;
            letter-spacing: .16em;
          }
        }
        @media (max-width: 399px) {
          .ft-brand {
            --ft-icon-size: 44px;
            --ft-ring-size: 42px;
            --ft-wordmark-h: 38px;
          }
          .ft-brand-lockup { gap: .32rem; }
          .ft-brand-tag {
            font-size: .52rem;
            letter-spacing: .12em;
          }
        }
      `}</style>
    </footer>
  );
}
