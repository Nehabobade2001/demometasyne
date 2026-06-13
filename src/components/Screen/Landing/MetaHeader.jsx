
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const isRoute = (href) => typeof href === "string" && href.startsWith("/");
const NavAnchor = ({ href, children, ...rest }) =>
  isRoute(href) ? (
    <Link to={href} {...rest}>{children}</Link>
  ) : (
    <a href={href} {...rest}>{children}</a>
  );

/* ── Brand monogram ── */
const Monogram = ({ on }) => (
  <svg width="34" height="34" viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="hd-mono" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F4C542" />
        <stop offset="100%" stopColor="#D4AF37" />
      </linearGradient>
    </defs>
    <path d="M24 3 L42 13 V35 L24 45 L6 35 V13 Z"
      stroke="url(#hd-mono)" strokeWidth="1.6" fill="rgba(244,197,66,.06)"
      strokeDasharray="140" strokeDashoffset={on ? 0 : 140}
      style={{ transition: "stroke-dashoffset 1.1s ease .2s" }} />
    <path d="M14 32 V18 L24 26 L34 18 V32"
      stroke="url(#hd-mono)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"
      strokeDasharray="60" strokeDashoffset={on ? 0 : 60}
      style={{ transition: "stroke-dashoffset 1s ease .9s" }} />
    <circle cx="24" cy="26" r="1.5" fill="#00BFFF" opacity={on ? 1 : 0}
      style={{ transition: "opacity .5s ease 1.6s", filter: "drop-shadow(0 0 3px #00BFFF)" }}>
      <animate attributeName="opacity" values="1;.4;1" dur="2s" repeatCount="indefinite" />
    </circle>
  </svg>
);

const PRIMARY_NAV = [
  { label: "Home", href: "/" },
  { label: "About", mobileLabel: "About MetaSynexa", href: "/about" },
  { label: "Leadership", href: "/leadership" },
  { label: "Capital Plans", href: "/capital-plans" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Risk Governance", href: "/risk-governance" },
  { label: "Growth Network", href: "/growth-network" },
  { label: "Insights", href: "/insights" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", mobileLabel: "Contact Us", href: "/contact" },
];

const SECONDARY_NAV = [
  { label: "Corporate Careers", href: "/careers" },
  { label: "Risk Disclosure", href: "/risk-disclosure" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Corporate Profile", href: "/corporate-profile" },
];

const MOBILE_PRIMARY_NAV = [
  PRIMARY_NAV[0],
  PRIMARY_NAV[1],
  PRIMARY_NAV[9],
  PRIMARY_NAV[2],
  PRIMARY_NAV[3],
  PRIMARY_NAV[4],
  PRIMARY_NAV[5],
  PRIMARY_NAV[6],
  PRIMARY_NAV[7],
  PRIMARY_NAV[8],
].map((item) => ({
  ...item,
  label: item.mobileLabel ?? item.label,
}));

const MOBILE_NAV = [
  ...MOBILE_PRIMARY_NAV,
  ...SECONDARY_NAV,
];

export default function MetaHeader() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hoverIdx, setHoverIdx] = useState(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const panelRef = useRef(null);
  const panelNavRef = useRef(null);
  const moreRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (open && panelRef.current && !panelRef.current.contains(e.target)) setOpen(false);
      if (moreOpen && moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [moreOpen, open]);

  useLayoutEffect(() => {
    if (!open || !panelNavRef.current) return;
    const nav = panelNavRef.current;
    nav.scrollTop = 0;
    const raf = requestAnimationFrame(() => {
      nav.scrollTop = 0;
    });
    const timer = setTimeout(() => {
      nav.scrollTop = 0;
    }, 60);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [open]);

  return (
    <>
      <header className={`hd-wrap ${scrolled ? "scrolled" : ""}`}>
        {/* Top hairline */}
        <span aria-hidden className="hd-hairline" />

        <div className="hd-inner">
          {/* Brand */}
          <Link to="/" className="hd-brand"
            style={{ animation: mounted ? "hdFadeDown .7s ease both" : "none", opacity: mounted ? undefined : 0 }}>
            <span className="hd-brand-visual">
              <span aria-hidden className="hd-brand-orbit" />
              <img src="/metasynexalogo1st.png" alt="MetaSynexa Bull Icon" className="hd-brand-icon" />
            </span>
            <img src="/metasynexalogo2nd.png" alt="MetaSynexa Capital" className="hd-brand-wordmark" />
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hd-nav"
            onMouseLeave={() => {
              setHoverIdx(null);
              setMoreOpen(false);
            }}
          >
            {PRIMARY_NAV.map((item, i) => (
              <NavAnchor
                key={item.label}
                href={item.href}
                className={`hd-link ${hoverIdx === i ? "hover" : ""}`}
                onMouseEnter={() => setHoverIdx(i)}
                style={{
                  animation: mounted ? `hdFadeDown .6s ${0.08 + i * 0.035}s ease both` : "none",
                  opacity: mounted ? undefined : 0,
                }}
              >
                <span className="hd-link-label">{item.label}</span>
                <span aria-hidden className="hd-link-uline" />
              </NavAnchor>
            ))}

            <div
              ref={moreRef}
              className={`hd-more ${moreOpen ? "open" : ""}`}
              onMouseEnter={() => setMoreOpen(true)}
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button
                type="button"
                className="hd-link hd-more-trigger"
                aria-haspopup="menu"
                aria-expanded={moreOpen}
                onClick={() => setMoreOpen((prev) => !prev)}
              >
                <span className="hd-link-label">More</span>
                <span aria-hidden className="hd-more-caret">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path d="M1 1.25 5 4.75 9 1.25" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span aria-hidden className="hd-link-uline" />
              </button>

              <div className="hd-more-menu" role="menu">
                {SECONDARY_NAV.map((item, i) => (
                  <NavAnchor
                    key={item.label}
                    href={item.href}
                    className="hd-more-item"
                    role="menuitem"
                    onClick={() => setMoreOpen(false)}
                    style={{
                      animation: mounted ? `hdFadeDown .45s ${0.02 + i * 0.035}s ease both` : "none",
                    }}
                  >
                    <span className="hd-more-item-label">{item.label}</span>
                    <span aria-hidden className="hd-more-item-arrow">
                      <svg width="12" height="8" viewBox="0 0 16 8" fill="none">
                        <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </NavAnchor>
                ))}
              </div>
            </div>
          </nav>

          {/* Right cluster: status + CTA + hamburger */}
          <div className="hd-right">
            <div className="hd-cta-wrap"
              style={{ animation: mounted ? "hdFadeDown .7s .55s ease both" : "none", opacity: mounted ? undefined : 0 }}>
              <span aria-hidden className="hd-cta-ring" />
              <Link
                to="/register"
                className="hd-cta"
                onMouseMove={e => {
                  const r = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - r.left) / r.width) * 100;
                  const y = ((e.clientY - r.top) / r.height) * 100;
                  e.currentTarget.style.setProperty("--hdmx", `${x}%`);
                  e.currentTarget.style.setProperty("--hdmy", `${y}%`);
                }}
              >
                <span aria-hidden className="hd-cta-spot" />
                <span className="hd-cta-label">Get Started</span>
                <span aria-hidden className="hd-cta-arrow">
                  <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
                    <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </div>

            {/* Hamburger */}
            <button
              className={`hd-burger ${open ? "open" : ""}`}
              aria-label="Toggle navigation"
              aria-expanded={open}
              onClick={() => setOpen(o => !o)}
              style={{ animation: mounted ? "hdFadeDown .7s .6s ease both" : "none", opacity: mounted ? undefined : 0 }}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-in panel */}
      <div className={`hd-overlay ${open ? "on" : ""}`} aria-hidden={!open} />
      <aside ref={panelRef} className={`hd-panel ${open ? "on" : ""}`} aria-hidden={!open}>
        <div className="hd-panel-head">
          <span className="hd-panel-brand">
            <span className="hd-brand-visual hd-brand-visual-panel">
              <span aria-hidden className="hd-brand-orbit" />
              <img src="/metasynexalogo1st.png" alt="MetaSynexa Bull Icon" className="hd-brand-icon hd-brand-icon-panel" />
            </span>
            <img src="/metasynexalogo2nd.png" alt="MetaSynexa Capital" className="hd-brand-wordmark hd-brand-wordmark-panel" />
          </span>
          <button className="hd-panel-close" onClick={() => setOpen(false)} aria-label="Close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <span aria-hidden className="hd-panel-rule" />
        <nav ref={panelNavRef} className="hd-panel-nav">
          {MOBILE_NAV.map((item, i) => (
            <NavAnchor
              key={item.label}
              href={item.href}
              className="hd-panel-link"
              onClick={() => setOpen(false)}
              style={{
                animation: open ? `hdFadeRight .55s ${0.1 + i * 0.07}s ease both` : "none",
                opacity: open ? undefined : 0,
              }}
            >
              <span className="hd-panel-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="hd-panel-label">{item.label}</span>
              <span aria-hidden className="hd-panel-arrow">
                <svg width="14" height="10" viewBox="0 0 16 10" fill="none">
                  <path d="M1 5h13m-4-4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </NavAnchor>
          ))}
        </nav>

        <div className="hd-panel-foot">
          <div className="hd-panel-cta-row">
            <div className="hd-cta-wrap">
              <Link to="/contact" className="hd-cta hd-cta-secondary" onClick={() => setOpen(false)}>
                <span className="hd-cta-label">Contact Us</span>
                <span aria-hidden className="hd-cta-arrow">
                  <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
                    <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </div>
            <div className="hd-cta-wrap">
              <span aria-hidden className="hd-cta-ring" />
              <Link to="/register" className="hd-cta" onClick={() => setOpen(false)}>
                <span className="hd-cta-label">Get Started</span>
                <span aria-hidden className="hd-cta-arrow">
                  <svg width="14" height="8" viewBox="0 0 16 8" fill="none">
                    <path d="M1 4h13m-4-3l4 3-4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </aside>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cinzel:wght@400;600&family=DM+Mono:wght@300;400;500&family=Outfit:wght@400;500;600&display=swap');
        @property --hd-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

        @keyframes hdFadeDown { from { opacity:0; transform:translateY(-14px) } to { opacity:1; transform:translateY(0) } }
        @keyframes hdFadeRight { from { opacity:0; transform: translateX(-14px) } to { opacity:1; transform: translateX(0) } }
        @keyframes hdPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.45;transform:scale(.85)} }
        @keyframes hdSpin { to { --hd-a: 360deg; } }
        @keyframes hdScan { 0% { transform: translateX(-120px) } 100% { transform: translateX(110vw) } }
        @keyframes hdGridShift { 0% { background-position: 0 0, 0 0 } 100% { background-position: 40px 40px, 40px 40px } }
        @keyframes hdCornerPulse { 0%,100% { opacity:.55; box-shadow: 0 0 0 rgba(0,191,255,0) } 50% { opacity:1; box-shadow: 0 0 8px rgba(0,191,255,.5) } }
        @keyframes hdBullHalo { 0%, 100% { opacity: .38; transform: translateY(-50%) scale(.96); } 50% { opacity: .92; transform: translateY(-50%) scale(1.03); } }

        .hd-wrap {
          position: sticky; top: 0; z-index: 60;
          width: 100%;
          background: transparent;
          transition: background .35s ease, backdrop-filter .35s ease, border-color .35s ease, padding .35s ease;
          padding: 14px 0;
          font-family: 'Outfit', sans-serif;
        }
        .hd-wrap::before {
          content:''; position:absolute; inset:0; pointer-events:none;
          background-image:
            linear-gradient(rgba(0,191,255,.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(244,197,66,.04) 1px, transparent 1px);
          background-size: 40px 40px, 40px 40px;
          mask: linear-gradient(180deg, rgba(0,0,0,.7), transparent 85%);
          -webkit-mask: linear-gradient(180deg, rgba(0,0,0,.7), transparent 85%);
          opacity: 0; transition: opacity .4s ease;
          animation: hdGridShift 18s linear infinite;
        }
        .hd-wrap.scrolled::before { opacity: 1; }
        .hd-wrap.scrolled {
          background: linear-gradient(180deg, rgba(2,11,30,.85) 0%, rgba(2,11,30,.7) 100%);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          padding: 10px 0;
          box-shadow: 0 10px 30px rgba(2,11,30,.45);
        }
        .hd-hairline {
          position:absolute; left:0; right:0; bottom:0; height:1px;
          background: linear-gradient(90deg, transparent, rgba(212,175,55,.35), rgba(0,191,255,.3), rgba(212,175,55,.35), transparent);
          opacity: 0; transition: opacity .35s ease;
          overflow: hidden;
        }
        .hd-hairline::after {
          content:''; position:absolute; top:-1px; bottom:-1px; width: 90px;
          background: linear-gradient(90deg, transparent, rgba(0,191,255,.95) 45%, rgba(168,85,247,.7) 55%, transparent);
          filter: blur(1.5px);
          animation: hdScan 5s linear infinite;
        }
        .hd-wrap.scrolled .hd-hairline { opacity: 1; }

        .hd-inner {
          position: relative;
          display:flex; align-items:center; justify-content: space-between;
          gap: 1rem;
          max-width: 1600px; margin: 0 auto;
          min-height: 72px;
          padding: 0 clamp(.85rem, 2vw, 1.35rem);
          background: linear-gradient(180deg, rgba(6,19,37,.94), rgba(2,11,30,.9));
          border: 1px solid rgba(212,175,55,.16);
          border-radius: 18px;
          box-shadow: 0 18px 42px rgba(0,8,20,.3), inset 0 1px 0 rgba(255,255,255,.03);
        }
        .hd-wrap.scrolled .hd-inner {
          border-color: rgba(212,175,55,.24);
          box-shadow: 0 22px 44px rgba(0,8,20,.42), inset 0 1px 0 rgba(255,255,255,.05);
        }
        .hd-inner::before, .hd-inner::after {
          content:''; position:absolute; width: 14px; height: 14px;
          border: 1px solid rgba(0,191,255,.55);
          pointer-events:none;
          animation: hdCornerPulse 3.2s ease-in-out infinite;
        }
        .hd-inner::before {
          top:-1px; left:-1px;
          border-right:none; border-bottom:none;
          border-top-left-radius: 18px;
        }
        .hd-inner::after {
          bottom:-1px; right:-1px;
          border-left:none; border-top:none;
          border-bottom-right-radius: 18px;
          animation-delay: 1.6s;
        }

        /* BRAND */
        .hd-brand {
          display:flex; align-items:center; gap: 12px;
          text-decoration: none;
          flex-shrink: 0;
          min-width: 0;
          --hd-icon-size: 72px;
          --hd-wordmark-h: 98px;
          --hd-ring-size: 70px;
          --hd-ring-offset: 1px;
        }
        .hd-brand-visual {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex: 0 0 auto;
          width: var(--hd-icon-size);
          height: var(--hd-icon-size);
        }
        .hd-brand-visual-panel {
          width: 60px;
          height: 60px;
        }
        .hd-brand-orbit {
          position: absolute;
          inset: var(--hd-ring-offset);
          pointer-events: none;
          z-index: 0;
        }
        .hd-brand-orbit {
          border-radius: 50%;
          opacity: .78;
          background: conic-gradient(
            from var(--hd-a),
            rgba(244,197,66,0) 0deg,
            rgba(244,197,66,.78) 62deg,
            rgba(0,191,255,.72) 176deg,
            rgba(244,197,66,.18) 248deg,
            rgba(244,197,66,0) 320deg
          );
          -webkit-mask: radial-gradient(circle, transparent 62%, #000 68%);
          mask: radial-gradient(circle, transparent 62%, #000 68%);
          filter: drop-shadow(0 0 8px rgba(244,197,66,.24)) drop-shadow(0 0 14px rgba(0,191,255,.14));
          animation: hdSpin 5.4s linear infinite;
        }
        .hd-brand-icon {
          position: relative; z-index: 2;
          width: 100%;
          height: 100%;
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          display: block;
          filter: drop-shadow(0 2px 10px rgba(212,175,55,.28));
          transition: transform .35s ease, filter .35s ease;
        }
        .hd-brand-wordmark {
          height: var(--hd-wordmark-h);
          width: auto;
          max-width: none;
          object-fit: contain;
          display: block;
          filter: drop-shadow(0 2px 8px rgba(212,175,55,.16));
          transition: transform .35s ease, filter .35s ease;
        }
        .hd-brand:hover .hd-brand-icon,
        .hd-brand:hover .hd-brand-wordmark {
          transform: scale(1.03);
          filter: drop-shadow(0 4px 16px rgba(244,197,66,.45));
        }
        .hd-brand:hover .hd-brand-orbit {
          opacity: .86;
          animation-duration: 5.2s;
          filter: drop-shadow(0 0 8px rgba(244,197,66,.22)) drop-shadow(0 0 12px rgba(0,191,255,.14));
        }
        .hd-brand-icon-panel {
          width: 100%;
          height: 100%;
          max-width: 100%;
          max-height: 100%;
        }
        .hd-brand-wordmark-panel {
          height: 52px;
        }
        .hd-panel-brand {
          display: flex; align-items: center; gap: 10px;
          --hd-ring-offset: -4px;
        }
        .hd-brand-mark { position:relative; width: 38px; height: 38px; flex-shrink: 0; }
        .hd-mono-ring {
          position:absolute; inset:-3px; border-radius:50%;
          background: conic-gradient(from var(--hd-a),
            transparent 0deg, rgba(244,197,66,.85) 70deg,
            rgba(168,85,247,.55) 130deg,
            rgba(0,191,255,.7) 190deg, transparent 280deg);
          mask: radial-gradient(circle, transparent 60%, black 62%);
          -webkit-mask: radial-gradient(circle, transparent 60%, black 62%);
          animation: hdSpin 5s linear infinite;
        }
        .hd-mono-disc {
          position:relative; width: 38px; height: 38px; border-radius: 50%;
          display:flex; align-items:center; justify-content:center;
          background: linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98));
          border: 1px solid rgba(244,197,66,.45);
          box-shadow: inset 0 0 10px rgba(244,197,66,.12), 0 0 14px rgba(0,191,255,.12);
        }
        .hd-brand-text { display:flex; flex-direction:column; line-height: 1; min-width: 0; }
        .hd-brand-name {
          font-family:'Playfair Display',Georgia,serif; font-weight: 600;
          font-size: clamp(.95rem, 1.4vw, 1.1rem);
          background: linear-gradient(135deg, #f0ead8 0%, #F4C542 60%, #f0ead8 100%);
          -webkit-background-clip:text; background-clip:text;
          -webkit-text-fill-color:transparent;
          white-space: nowrap;
        }
        .hd-brand-tag {
          font-family:'DM Mono', monospace; font-size: .55rem;
          letter-spacing: .32em; color: rgba(201,168,76,.7);
          margin-top: 4px; text-transform: uppercase;
          white-space: nowrap;
        }

        /* NAV */
        .hd-nav {
          display: none; align-items:center; gap: 3px; flex: 1; justify-content: center;
          min-width: 0;
        }
        @media (min-width: 1440px) {
          .hd-nav { display: flex; }
        }
        .hd-link {
          position: relative;
          display:inline-flex; align-items:center;
          gap: 6px;
          padding: 10px 9px;
          border-radius: 999px;
          text-decoration: none;
          color: rgba(240,234,216,.76);
          transition: color .3s ease, background .3s ease, border-color .3s ease;
          white-space: nowrap;
          border: 1px solid transparent;
        }
        .hd-link:hover {
          color: #F4C542;
          background: rgba(244,197,66,.06);
          border-color: rgba(212,175,55,.14);
        }
        .hd-link-label {
          font-family:'Outfit', sans-serif; font-size: .66rem;
          font-weight: 500; letter-spacing: .12em;
          text-transform: uppercase;
        }
        .hd-link-uline {
          position:absolute; left: 14px; right: 14px; bottom: 6px;
          height: 1px;
          background: linear-gradient(90deg, transparent, #F4C542, #00BFFF, transparent);
          transform: scaleX(0); transform-origin: left;
          transition: transform .35s ease;
          box-shadow: 0 0 8px rgba(0,191,255,.3);
        }
        .hd-link:hover .hd-link-uline { transform: scaleX(1); }
        @media (min-width: 1680px) {
          .hd-link { padding: 10px 11px; }
          .hd-link-label { font-size: .69rem; }
        }
        .hd-more {
          position: relative;
          display: inline-flex;
          align-items: center;
        }
        .hd-more-trigger {
          font: inherit;
          background: transparent;
          cursor: pointer;
        }
        .hd-more-caret {
          display: inline-flex;
          color: rgba(201,168,76,.7);
          transform: translateY(1px);
          transition: transform .25s ease, color .25s ease;
        }
        .hd-more.open .hd-more-caret {
          color: #00BFFF;
          transform: translateY(1px) rotate(180deg);
        }
        .hd-more-menu {
          position: absolute;
          top: calc(100% + 12px);
          right: 0;
          min-width: 260px;
          padding: 10px;
          display: grid;
          gap: 8px;
          background: linear-gradient(180deg, rgba(6,19,37,.98), rgba(2,11,30,.95));
          border: 1px solid rgba(212,175,55,.2);
          border-radius: 16px;
          box-shadow: 0 18px 36px rgba(0,8,20,.55);
          opacity: 0;
          transform: translateY(8px);
          pointer-events: none;
          transition: opacity .25s ease, transform .25s ease;
        }
        .hd-more.open .hd-more-menu {
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }
        .hd-more-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 14px;
          border-radius: 12px;
          text-decoration: none;
          color: rgba(240,234,216,.82);
          background: linear-gradient(160deg, rgba(6,19,37,.38), rgba(2,11,30,.5));
          border: 1px solid rgba(212,175,55,.12);
          transition: border-color .25s ease, color .25s ease, transform .25s ease, background .25s ease;
        }
        .hd-more-item:hover {
          color: #f0ead8;
          border-color: rgba(0,191,255,.36);
          background: linear-gradient(160deg, rgba(6,19,37,.62), rgba(2,11,30,.76));
          transform: translateX(3px);
        }
        .hd-more-item-label {
          font-family:'Outfit', sans-serif;
          font-size: .76rem;
          letter-spacing: .06em;
        }
        .hd-more-item-arrow {
          display: inline-flex;
          color: rgba(201,168,76,.72);
          flex-shrink: 0;
        }

        /* RIGHT CLUSTER */
        .hd-right { display:flex; align-items: center; gap: .85rem; flex-shrink: 0; }

        /* CTA */
        .hd-cta-wrap { position: relative; display: inline-block; border-radius: 5px; padding: 1.5px; }
        .hd-cta-ring {
          position:absolute; inset:-1px; border-radius:5px;
          background: conic-gradient(from var(--hd-a),
            transparent 0deg, rgba(212,175,55,.95) 50deg, rgba(244,197,66,.9) 90deg,
            rgba(168,85,247,.55) 130deg,
            rgba(0,191,255,.7) 175deg, transparent 240deg);
          animation: hdSpin 3s linear infinite;
          pointer-events:none;
        }
        .hd-cta {
          position: relative; z-index: 1; overflow: hidden;
          display: inline-flex; align-items: center; gap: 8px;
          padding: 8px 14px; border: none; border-radius: 4px;
          background: linear-gradient(135deg, #b78f1c 0%, #D4AF37 45%, #F4C542 100%);
          color: #020B1E;
          font-family:'Cinzel',serif; font-weight: 600; font-size: .62rem;
          letter-spacing: .14em; text-transform: uppercase; cursor: pointer;
          transition: filter .25s ease, transform .25s ease, box-shadow .25s ease;
          white-space: nowrap;
          box-shadow: 0 4px 14px rgba(212,175,55,.25);
          text-decoration: none;
        }
        .hd-cta:hover {
          filter: brightness(1.1);
          transform: translateY(-1px);
          box-shadow: 0 6px 22px rgba(244,197,66,.5), 0 0 18px rgba(0,191,255,.18);
        }
        .hd-cta-spot {
          position:absolute; inset:0; pointer-events:none; opacity:0;
          background: radial-gradient(120px circle at var(--hdmx,50%) var(--hdmy,50%),
            rgba(240,234,216,.22), transparent 60%);
          transition: opacity .35s ease;
        }
        .hd-cta:hover .hd-cta-spot { opacity: 1; }
        .hd-cta-label { position: relative; z-index: 1; }
        .hd-cta-arrow {
          display: inline-flex; color: #020B1E;
          transform: translateX(0); transition: transform .35s ease;
        }
        .hd-cta:hover .hd-cta-arrow { transform: translateX(4px); }

        /* HAMBURGER */
        .hd-burger {
          display: inline-flex; flex-direction: column; justify-content: center; gap: 5px;
          width: 40px; height: 40px;
          background: linear-gradient(160deg, rgba(6,19,37,.6), rgba(2,11,30,.78));
          border: 1px solid rgba(212,175,55,.32);
          border-radius: 8px;
          cursor: pointer;
          padding: 0 10px;
          transition: border-color .3s ease, box-shadow .3s ease;
          flex-shrink: 0;
        }
        @media (min-width: 1440px) { .hd-burger { display: none; } }
        .hd-burger span {
          display: block; width: 100%; height: 1.5px; background: #c9a84c;
          transition: transform .35s ease, opacity .25s ease, background .3s ease;
        }
        .hd-burger.open { border-color: rgba(0,191,255,.55); box-shadow: 0 0 14px rgba(0,191,255,.25); }
        .hd-burger.open span { background: #00BFFF; }
        .hd-burger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .hd-burger.open span:nth-child(2) { opacity: 0; }
        .hd-burger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* OVERLAY + PANEL */
        .hd-overlay {
          position: fixed; inset: 0; z-index: 70;
          background: rgba(0,8,20,.55);
          backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
          opacity: 0; pointer-events: none;
          transition: opacity .35s ease;
        }
        .hd-overlay.on { opacity: 1; pointer-events: auto; }

        .hd-panel {
          position: fixed; top: 0; right: 0; bottom: 0; z-index: 80;
          width: min(86vw, 380px);
          height: 100dvh;
          max-height: 100dvh;
          box-sizing: border-box;
          overflow: hidden;
          background:
            radial-gradient(ellipse at top, rgba(6,19,37,.95) 0%, rgba(2,11,30,.98) 60%);
          border-left: 1px solid rgba(244,197,66,.25);
          box-shadow: -20px 0 50px rgba(2,11,30,.6);
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          transform: translateX(100%);
          transition: transform .4s cubic-bezier(.65,0,.35,1);
          display: grid;
          grid-template-rows: auto auto minmax(0, 1fr) auto;
          padding: 1.5rem 1.5rem 1.75rem;
        }
        .hd-panel.on { transform: translateX(0); }

        .hd-panel-head {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 1.25rem;
        }
        .hd-panel-brand {
          display: flex; align-items: center; gap: 12px;
        }
        .hd-panel-mono {
          width: 40px; height: 40px; border-radius: 50%;
          display:flex; align-items:center; justify-content:center;
          background: linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98));
          border: 1px solid rgba(244,197,66,.45);
        }
        .hd-panel-close {
          display: inline-flex; align-items: center; justify-content: center;
          width: 36px; height: 36px; border-radius: 50%;
          background: rgba(6,19,37,.6); color: rgba(240,234,216,.75);
          border: 1px solid rgba(212,175,55,.22);
          cursor: pointer; transition: color .3s ease, border-color .3s ease;
        }
        .hd-panel-close:hover { color: #00BFFF; border-color: rgba(0,191,255,.55); }
        .hd-panel-rule {
          display: block; height: 1px; margin-bottom: 1rem;
          background: linear-gradient(90deg, transparent, rgba(212,175,55,.4), rgba(0,191,255,.3), transparent);
        }

        .hd-panel-nav {
          display: flex; flex-direction: column; gap: .35rem;
          min-height: 0;
          overflow-y: auto;
          overflow-x: hidden;
          margin: 0 -.35rem 1rem;
          padding: 0 .35rem 1.25rem;
          scroll-padding-bottom: 1rem;
          scrollbar-width: thin;
          scrollbar-color: rgba(212,175,55,.45) transparent;
          -webkit-overflow-scrolling: touch;
          overscroll-behavior: contain;
        }
        .hd-panel-nav::-webkit-scrollbar { width: 5px; }
        .hd-panel-nav::-webkit-scrollbar-track { background: transparent; }
        .hd-panel-nav::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, rgba(244,197,66,.5), rgba(0,191,255,.4));
          border-radius: 999px;
        }
        .hd-panel-link {
          display: flex; align-items: center; gap: 14px;
          padding: 12px 12px; border-radius: 8px;
          text-decoration: none;
          color: rgba(240,234,216,.82);
          background: linear-gradient(160deg, rgba(6,19,37,.4), rgba(2,11,30,.55));
          border: 1px solid rgba(212,175,55,.16);
          flex-shrink: 0;
          transition: border-color .3s ease, transform .3s ease, color .3s ease, background .3s ease, box-shadow .3s ease;
        }
        .hd-panel-link:hover {
          border-color: rgba(0,191,255,.55);
          background: linear-gradient(160deg, rgba(6,19,37,.6), rgba(2,11,30,.78));
          transform: translateX(4px);
          color: #f0ead8;
          box-shadow: 0 10px 22px rgba(2,11,30,.45), 0 0 14px rgba(0,191,255,.15);
        }
        .hd-panel-num {
          font-family:'Playfair Display', serif; font-style: italic;
          font-size: 1rem; color: #F4C542; line-height: 1;
          width: 24px; flex-shrink: 0;
        }
        .hd-panel-label {
          font-family:'Cinzel', serif; font-size: .78rem; font-weight: 600;
          letter-spacing: .22em; text-transform: uppercase;
          flex: 1;
        }
        .hd-panel-arrow {
          display: inline-flex; color: rgba(201,168,76,.55);
          transform: translateX(-4px); opacity: .5;
          transition: transform .3s ease, color .3s ease, opacity .3s ease;
        }
        .hd-panel-link:hover .hd-panel-arrow { color: #00BFFF; transform: translateX(0); opacity: 1; }

        .hd-panel-foot {
          display: flex; flex-direction: column; gap: .85rem;
          padding-top: 1rem;
          padding-bottom: calc(env(safe-area-inset-bottom, 0px) + .15rem);
          flex-shrink: 0;
          border-top: 1px dashed rgba(212,175,55,.18);
          background: linear-gradient(180deg, rgba(2,11,30,0) 0%, rgba(2,11,30,.92) 18%, rgba(2,11,30,.98) 100%);
        }
        /* CTA row inside panel — side-by-side on small screens, stacked on bigger */
        .hd-panel-cta-row {
          display: flex; flex-direction: column; gap: .65rem;
          width: 100%;
        }
        .hd-panel-foot .hd-cta-wrap { align-self: stretch; }
        .hd-panel-foot .hd-cta { width: 100%; justify-content: center; padding: 14px 18px; font-size: .76rem; }
        .hd-panel-foot .hd-cta-secondary {
          background: rgba(2,11,30,.26);
          color: #F0EAD8;
          border: 1px solid rgba(212,175,55,.34);
          box-shadow: 0 8px 22px rgba(2,11,30,.32);
        }
        .hd-panel-foot .hd-cta-secondary:hover {
          border-color: rgba(0,191,255,.55);
          color: #00BFFF;
          box-shadow: 0 10px 24px rgba(0,191,255,.16);
        }

        /* ──────────── RESPONSIVE ──────────── */
        @media (max-width: 1024px) {
          .hd-inner { gap: .75rem; min-height: 64px; padding: 0 1rem; }
          .hd-cta { padding: 7px 12px; font-size: .58rem; letter-spacing: .12em; }
          .hd-cta-arrow svg { width: 12px; height: 7px; }
        }

        @media (max-width: 768px) {
          .hd-wrap { padding: 12px 0; }
          .hd-wrap.scrolled { padding: 8px 0; }
          .hd-inner {
            padding: 0 .85rem;
            min-height: 60px;
            gap: .6rem;
            border-radius: 14px;
          }
          .hd-inner::before, .hd-inner::after {
            width: 11px; height: 11px;
            border-top-left-radius: 14px;
            border-bottom-right-radius: 14px;
          }
          .hd-brand {
            gap: 10px;
            --hd-icon-size: 62px;
            --hd-wordmark-h: 76px;
            --hd-ring-size: 60px;
            --hd-ring-offset: 1px;
          }
          .hd-brand-mark { width: 34px; height: 34px; }
          .hd-mono-disc { width: 34px; height: 34px; }
          .hd-mono-disc svg { width: 26px; height: 26px; }
          .hd-brand-name { font-size: .92rem; }
          .hd-brand-tag { font-size: .5rem; letter-spacing: .26em; margin-top: 3px; }
          .hd-right { gap: .55rem; }
          .hd-cta { padding: 7px 11px; font-size: .56rem; letter-spacing: .1em; gap: 6px; }
          .hd-burger { width: 38px; height: 38px; padding: 0 9px; gap: 4px; }
        }

        @media (max-width: 540px) {
          .hd-inner {
            padding: 0 .65rem;
            min-height: 56px;
            gap: .45rem;
            border-radius: 12px;
          }
          .hd-inner::before, .hd-inner::after {
            border-top-left-radius: 12px;
            border-bottom-right-radius: 12px;
          }
          .hd-brand {
            gap: 8px;
            --hd-icon-size: 52px;
            --hd-wordmark-h: 60px;
            --hd-ring-size: 50px;
            --hd-ring-offset: 1px;
          }
          .hd-brand-mark { width: 30px; height: 30px; }
          .hd-mono-disc { width: 30px; height: 30px; }
          .hd-mono-disc svg { width: 22px; height: 22px; }
          .hd-mono-ring { inset: -2px; }
          .hd-brand-name { font-size: .82rem; }
          .hd-brand-tag { display: none; }
          .hd-right { gap: .4rem; }
          .hd-cta { padding: 6px 10px; font-size: .5rem; letter-spacing: .08em; gap: 5px; }
          .hd-cta-arrow svg { width: 11px; height: 6px; }
          .hd-burger { width: 34px; height: 34px; padding: 0 8px; }
        }

        /* === SUPER SMALL SCREENS (iPhone SE / 360–399px) === */
        /* Get Started button STAYS VISIBLE — just more compact */
        @media (max-width: 399px) {
          .hd-inner { padding: 0 .5rem; gap: .35rem; min-height: 54px; }
          .hd-brand {
            gap: 7px;
            --hd-icon-size: 44px;
            --hd-wordmark-h: 48px;
            --hd-ring-size: 42px;
            --hd-ring-offset: 1px;
          }
          .hd-brand-mark { width: 28px; height: 28px; }
          .hd-mono-disc { width: 28px; height: 28px; }
          .hd-mono-disc svg { width: 20px; height: 20px; }
          .hd-brand-name { font-size: .76rem; }
          .hd-right { gap: .35rem; }
          .hd-cta { padding: 5px 8px; font-size: .46rem; letter-spacing: .06em; gap: 4px; }
          .hd-cta-arrow svg { width: 10px; height: 6px; }
          .hd-burger { width: 32px; height: 32px; padding: 0 7px; gap: 4px; }
        }

        /* Extra-tiny (<340px) — fallback: shrink brand text, keep button */
        @media (max-width: 339px) {
          .hd-brand-name { font-size: .7rem; }
          .hd-cta { padding: 5px 7px; font-size: .44rem; }
          .hd-cta-arrow { display: none; }
        }

        /* Mobile panel adjustments */
        @media (max-width: 540px) {
          .hd-panel { padding: 1.1rem 1rem 1.25rem; width: min(92vw, 360px); }
          .hd-panel-head { margin-bottom: .85rem; }
          .hd-panel-rule { margin-bottom: .75rem; }
          .hd-panel-mono { width: 36px; height: 36px; }
          .hd-panel-close { width: 32px; height: 32px; }
          .hd-panel-nav { gap: .3rem; margin-bottom: .85rem; }
          .hd-panel-link { padding: 10px 11px; gap: 12px; }
          .hd-panel-num { font-size: .88rem; width: 22px; }
          .hd-panel-label { font-size: .68rem; letter-spacing: .16em; }
          .hd-panel-foot { gap: .6rem; padding-top: .85rem; }
          .hd-panel-foot .hd-cta { padding: 12px 16px; font-size: .68rem; }
        }

        @media (max-height: 740px) {
          .hd-panel {
            padding: .85rem .9rem .95rem;
          }
          .hd-panel-head { margin-bottom: .7rem; }
          .hd-panel-rule { margin-bottom: .6rem; }
          .hd-panel-nav {
            gap: .24rem;
            margin-bottom: .6rem;
            padding-bottom: .8rem;
          }
          .hd-panel-link {
            padding: 9px 10px;
            gap: 10px;
          }
          .hd-panel-num {
            font-size: .82rem;
            width: 20px;
          }
          .hd-panel-label {
            font-size: .64rem;
            letter-spacing: .14em;
          }
          .hd-panel-foot {
            gap: .5rem;
            padding-top: .6rem;
          }
          .hd-panel-cta-row { gap: .5rem; }
          .hd-panel-foot .hd-cta {
            min-height: 42px;
            padding: 10px 14px;
            font-size: .64rem;
          }
        }

        /* === MOBILE PANEL: side-by-side CTAs on narrow screens to save vertical space === */
        @media (max-width: 399px) {
          .hd-panel { padding: .85rem .85rem 1rem; width: min(92vw, 340px); }
          .hd-panel-head { margin-bottom: .6rem; }
          .hd-panel-rule { margin-bottom: .55rem; }
          .hd-panel-brand { gap: 9px; }
          .hd-panel-mono { width: 32px; height: 32px; }
          .hd-panel-close { width: 30px; height: 30px; }
          .hd-panel-nav {
            gap: .22rem;
            margin-bottom: .55rem;
            padding-bottom: .7rem;
          }
          .hd-panel-link {
            padding: 8px 9px;
            gap: 9px;
            border-radius: 7px;
          }
          .hd-panel-num {
            font-size: .76rem;
            width: 18px;
          }
          .hd-panel-label {
            font-size: .58rem;
            letter-spacing: .12em;
          }
          .hd-panel-foot {
            gap: .5rem;
            padding-top: .6rem;
          }
          /* Stack BOTH CTAs side-by-side on tiny screens so both fit */
          .hd-panel-cta-row {
            flex-direction: row;
            gap: .45rem;
          }
          .hd-panel-cta-row .hd-cta-wrap {
            flex: 1;
            min-width: 0;
          }
          .hd-panel-foot .hd-cta {
            padding: 10px 8px;
            font-size: .56rem;
            letter-spacing: .1em;
            gap: 5px;
            min-height: 40px;
          }
          .hd-panel-foot .hd-cta-arrow svg { width: 11px; height: 6px; }
        }
      `}</style>
    </>
  );
}
