import React from "react";
import { Shield } from "lucide-react";
import { FaTelegramPlane, FaYoutube } from "react-icons/fa";
import { IoLogoFacebook } from "react-icons/io5";
import { FaSquareXTwitter } from "react-icons/fa6";
import AuthSplitLogo from "../UI/AuthSplitLogo";

const G = "#D4AF37", C = "#00BFFF";

const Footer1 = () => {
  return (
    <div style={{ background: "linear-gradient(180deg,#020B1E,#000814)", borderTop: "1px solid rgba(212,175,55,.15)" }}>
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Brand */}
        <AuthSplitLogo iconSize={52} wordmarkHeight={62} tagline="CAPITAL · INTELLIGENCE" />

        {/* Copyright */}
        <p className="text-xs text-center" style={{ color: "rgba(240,234,216,.35)", fontFamily: "monospace" }}>
          © 2025 MetaSynexa. All Rights Reserved
        </p>

        {/* Social + disclaimer */}
        <div className="flex items-center gap-3">
          {[
            { icon: FaTelegramPlane, href: "#", color: C },
            { icon: FaYoutube, href: "#", color: "#ef4444" },
            { icon: IoLogoFacebook, href: "#", color: "#3b82f6" },
            { icon: FaSquareXTwitter, href: "#", color: "#F0EAD8" },
          ].map((s, i) => (
            <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-lg transition-all"
              style={{ background: "rgba(212,175,55,.06)", border: "1px solid rgba(212,175,55,.15)", color: s.color }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(212,175,55,.35)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(212,175,55,.15)"}>
              <s.icon size={14} />
            </a>
          ))}
          <span className="flex items-center gap-1 text-xs ml-1" style={{ color: "rgba(240,234,216,.3)" }}>
            <Shield size={11} style={{ color: "rgba(212,175,55,.4)" }} /> Privacy
          </span>
        </div>
      </div>
    </div>
  );
};

export default Footer1;
