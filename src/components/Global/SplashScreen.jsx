import { useEffect, useState } from "react";
import "../../styles/SplashScreen.css";

const SplashScreen = ({ duration = 2800, onFinish }) => {
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const leaveTimer = setTimeout(() => setLeaving(true), duration);
    const hideTimer = setTimeout(() => {
      setHidden(true);
      if (typeof onFinish === "function") onFinish();
    }, duration + 700);

    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(hideTimer);
    };
  }, [duration, onFinish]);

  if (hidden) return null;

  return (
    <div
      className={`SplashScreen ${leaving ? "is-leaving" : ""}`}
      role="status"
      aria-label="Loading Metasynexa"
    >
      <div className="splash-bg-grid" />
      <div className="splash-bg-glow" />
      <div className="splash-bg-rim" />

      <div className="splash-particles" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className={`particle particle-${i + 1}`} />
        ))}
      </div>

      <div className="splash-content">
        <div className="splash-stage">
          <img
            src="/bulllogo1.png"
            alt="Metasynexa Bull Logo"
            className="bull-svg"
          />
          <div className="bull-shadow" />
        </div>

        <h1 className="splash-brand">
          <span className="brand-meta">META</span>
          <span className="brand-syn">SYNEXA</span>
        </h1>

        <div className="splash-divider">
          <span className="divider-line" />
          <span className="divider-label">CAPITAL</span>
          <span className="divider-line" />
        </div>

        <p className="splash-tagline">Powered by intelligence. Driven by trust.</p>

        <div className="splash-progress">
          <div className="splash-progress-bar" />
        </div>

        <p className="splash-footer">Initializing Secure Session</p>
      </div>
    </div>
  );
};

export default SplashScreen;
