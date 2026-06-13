import React from "react";
import { maskWalletAddress } from "../../../utils/additionalFunc";
import moment from "moment";
import { RiUserFill, RiCalendarFill, RiWallet3Fill, RiShieldFill, RiMailFill, RiIdCardFill } from "react-icons/ri";

const InfoRow = ({ icon: Icon, label, value, accent = "#D4AF37" }) => (
  <div className="flex items-center justify-between py-2"
    style={{ borderBottom: "1px solid rgba(212,175,55,.08)" }}>
    <div className="flex items-center gap-2">
      <Icon size={13} style={{ color: accent, flexShrink: 0 }} />
      <span className="text-xs" style={{ color: "rgba(240,234,216,.45)" }}>{label}</span>
    </div>
    <span className="text-xs font-semibold text-right max-w-[140px] truncate"
      style={{ color: "#F0EAD8" }}>{value}</span>
  </div>
);

const PartnerCard = ({ partner, index }) => {
  const { id, username, email, account, investment, createdAt, active } = partner || {};
  const isActive = active?.isActive;

  return (
    <div className="relative rounded-xl overflow-hidden transition-all duration-300 group"
      style={{
        background: "linear-gradient(145deg, #0a1f3a 0%, #061325 50%, #020B1E 100%)",
        border: `1px solid ${isActive ? "rgba(34,197,94,.25)" : "rgba(212,175,55,.2)"}`,
        boxShadow: "0 4px 20px rgba(0,8,20,.45)",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,8,20,.6), 0 0 20px rgba(212,175,55,.08)"; e.currentTarget.style.borderColor = "rgba(212,175,55,.4)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,8,20,.45)"; e.currentTarget.style.borderColor = isActive ? "rgba(34,197,94,.25)" : "rgba(212,175,55,.2)"; }}
    >
      {/* Top accent */}
      <div style={{ height: 2, background: isActive ? "linear-gradient(90deg,transparent,#22c55e 40%,#D4AF37 60%,transparent)" : "linear-gradient(90deg,transparent,#D4AF37 50%,transparent)" }} />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-shrink-0">
            <img
              src={`https://api.dicebear.com/8.x/bottts/svg?seed=${index}`}
              alt={username}
              className="w-12 h-12 rounded-full"
              style={{ border: "2px solid rgba(212,175,55,.35)" }}
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2"
              style={{ background: isActive ? "#22c55e" : "#ef4444", borderColor: "#020B1E" }} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-base truncate" style={{ color: "#F0EAD8" }}>
              {username || "Unnamed"}
            </p>
            <p className="text-xs truncate" style={{ color: "rgba(0,191,255,.6)", fontFamily: "monospace" }}>
              {maskWalletAddress(account) || "No wallet"}
            </p>
          </div>
          {/* Status badge */}
          <span className="flex-shrink-0 text-xs font-bold px-2.5 py-1 rounded-full"
            style={{
              background: isActive ? "rgba(34,197,94,.1)" : "rgba(239,68,68,.1)",
              border: `1px solid ${isActive ? "rgba(34,197,94,.3)" : "rgba(239,68,68,.3)"}`,
              color: isActive ? "#22c55e" : "#ef4444",
            }}>
            {isActive ? "Active" : "Inactive"}
          </span>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "linear-gradient(90deg,transparent,rgba(212,175,55,.2),transparent)", marginBottom: 12 }} />

        {/* Info rows */}
        <div>
          <InfoRow icon={RiIdCardFill} label="User ID" value={id || "N/A"} />
          <InfoRow icon={RiWallet3Fill} label="Investment" value={`$${Number(investment || 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}`} accent="#22c55e" />
          <InfoRow icon={RiMailFill} label="Email" value={email || "Not provided"} accent="#00BFFF" />
          <InfoRow icon={RiShieldFill} label="Verified" value={active?.isVerified ? "✓ Yes" : "✗ No"} accent={active?.isVerified ? "#22c55e" : "#ef4444"} />
          <InfoRow icon={RiCalendarFill} label="Joined" value={createdAt ? moment(createdAt).format("DD MMM YYYY") : "Unknown"} />
        </div>
      </div>
    </div>
  );
};

export default PartnerCard;
