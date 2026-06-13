/* Reusable MetaSynexa Brand Logo — same as website navbar */
/* Usage: <BrandLogo size={38} showText tagline="CAPITAL · INTELLIGENCE" /> */

const BrandLogo = ({ size = 38, showText = true, tagline = "CAPITAL · INTELLIGENCE", textSize = "1rem" }) => {
  const id = `ms-grad-${size}`;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
      {/* Icon mark */}
      <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
        {/* Spinning conic ring */}
        <div style={{
          position: "absolute",
          inset: -3,
          borderRadius: "50%",
          background: "conic-gradient(from 0deg, transparent 0deg, rgba(244,197,66,.85) 70deg, rgba(168,85,247,.55) 130deg, rgba(0,191,255,.7) 190deg, transparent 280deg)",
          WebkitMask: "radial-gradient(circle, transparent 60%, black 62%)",
          mask: "radial-gradient(circle, transparent 60%, black 62%)",
          animation: "ms-logo-spin 5s linear infinite",
        }} />

        {/* Disc background */}
        <div style={{
          position: "relative",
          width: size,
          height: size,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(160deg, rgba(6,19,37,.95), rgba(2,11,30,.98))",
          border: "1px solid rgba(244,197,66,.45)",
          boxShadow: "inset 0 0 10px rgba(244,197,66,.12), 0 0 14px rgba(0,191,255,.12)",
        }}>
          {/* Hexagon + M SVG */}
          <svg width={size * 0.72} height={size * 0.72} viewBox="0 0 48 48" fill="none">
            <defs>
              <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F4C542" />
                <stop offset="100%" stopColor="#D4AF37" />
              </linearGradient>
            </defs>
            {/* Hexagon */}
            <path
              d="M24 3 L42 13 V35 L24 45 L6 35 V13 Z"
              stroke={`url(#${id})`}
              strokeWidth="1.6"
              fill="rgba(244,197,66,.06)"
            />
            {/* M shape */}
            <path
              d="M14 32 V18 L24 26 L34 18 V32"
              stroke={`url(#${id})`}
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Cyan dot */}
            <circle cx="24" cy="26" r="1.5" fill="#00BFFF"
              style={{ filter: "drop-shadow(0 0 3px #00BFFF)" }}>
              <animate attributeName="opacity" values="1;.4;1" dur="2s" repeatCount="indefinite" />
            </circle>
          </svg>
        </div>
      </div>

      {/* Text */}
      {showText && (
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
          <span style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 600,
            fontSize: textSize,
            background: "linear-gradient(135deg, #f0ead8 0%, #F4C542 60%, #f0ead8 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            whiteSpace: "nowrap",
          }}>
            MetaSynexa
          </span>
          {tagline && (
            <span style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.52rem",
              letterSpacing: "0.28em",
              color: "rgba(201,168,76,.7)",
              marginTop: 4,
              textTransform: "uppercase",
            }}>
              {tagline}
            </span>
          )}
        </div>
      )}

      <style>{`
        @property --ms-logo-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @keyframes ms-logo-spin { to { --ms-logo-a: 360deg; } }
      `}</style>
    </div>
  );
};

export default BrandLogo;
