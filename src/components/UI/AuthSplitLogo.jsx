const AuthSplitLogo = ({
  iconSize = 44,
  wordmarkHeight = 44,
  tagline = "CAPITAL · INTELLIGENCE",
}) => {
  return (
    <div
      className="asl-root"
      style={{
        "--asl-icon-size": `${iconSize}px`,
        "--asl-wordmark-h": `${wordmarkHeight}px`,
        "--asl-ring-size": `${Math.round(iconSize * 0.96)}px`,
        "--asl-ring-offset": `${Math.round((iconSize - Math.round(iconSize * 0.96)) / 2)}px`,
      }}
    >
      <div className="asl-lockup">
        <div className="asl-icon-wrap">
          <span aria-hidden className="asl-ring" />
          <img src="/metasynexalogo1st.png" alt="MetaSynexa Bull Icon" className="asl-icon" />
        </div>
        <img src="/metasynexalogo2nd.png" alt="MetaSynexa Capital" className="asl-wordmark" />
      </div>

      {tagline ? <span className="asl-tagline">{tagline}</span> : null}

      <style>{`
        @property --asl-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @keyframes aslSpin { to { --asl-a: 360deg; } }

        .asl-root {
          display: inline-flex;
          flex-direction: column;
          gap: 4px;
          line-height: 1;
        }
        .asl-lockup {
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .asl-icon-wrap {
          position: relative;
          width: var(--asl-icon-size);
          height: var(--asl-icon-size);
          flex: 0 0 auto;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .asl-ring {
          position: absolute;
          inset: var(--asl-ring-offset);
          border-radius: 50%;
          background: conic-gradient(
            from var(--asl-a),
            rgba(244,197,66,0) 0deg,
            rgba(244,197,66,.88) 72deg,
            rgba(0,191,255,.72) 180deg,
            rgba(244,197,66,.18) 248deg,
            rgba(244,197,66,0) 320deg
          );
          -webkit-mask: radial-gradient(circle, transparent 62%, #000 68%);
          mask: radial-gradient(circle, transparent 62%, #000 68%);
          filter: drop-shadow(0 0 8px rgba(244,197,66,.22)) drop-shadow(0 0 12px rgba(0,191,255,.12));
          animation: aslSpin 5.4s linear infinite;
        }
        .asl-icon {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          filter: drop-shadow(0 2px 8px rgba(212,175,55,.26));
        }
        .asl-wordmark {
          height: var(--asl-wordmark-h);
          width: auto;
          object-fit: contain;
          display: block;
          filter: drop-shadow(0 2px 8px rgba(212,175,55,.16));
        }
        .asl-tagline {
          font-family: 'DM Mono', monospace;
          font-size: .58rem;
          letter-spacing: .22em;
          text-transform: uppercase;
          color: rgba(201,168,76,.72);
          margin-left: calc(var(--asl-icon-size) + 8px);
        }
      `}</style>
    </div>
  );
};

export default AuthSplitLogo;
