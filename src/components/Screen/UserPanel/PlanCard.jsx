/* eslint-disable react/prop-types */
import { getMoneySymbol } from "../../../utils/additionalFunc";
import { RiCheckboxCircleFill, RiTrophyFill } from "react-icons/ri";

const PlanCard = ({ plan, onSelect, isAdmin = false }) => {
  const isRecommended = plan.recommended;
  const inActive = plan.status === false;

  return (
    <div className="relative flex flex-col rounded-xl overflow-hidden transition-all duration-300"
      style={{
        background: "linear-gradient(145deg, #061325 0%, #020B1E 100%)",
        border: isRecommended ? "1px solid rgba(212,175,55,.55)" : "1px solid rgba(212,175,55,.18)",
        boxShadow: isRecommended ? "0 0 32px rgba(212,175,55,.12), 0 4px 24px rgba(0,8,20,.5)" : "0 4px 24px rgba(0,8,20,.4)",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(212,175,55,.5)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,8,20,.6), 0 0 20px rgba(212,175,55,.1)"; }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = isRecommended ? "rgba(212,175,55,.55)" : "rgba(212,175,55,.18)";
        e.currentTarget.style.boxShadow = isRecommended ? "0 0 32px rgba(212,175,55,.12), 0 4px 24px rgba(0,8,20,.5)" : "0 4px 24px rgba(0,8,20,.4)";
      }}
    >
      {/* Top hairline */}
      <span style={{ display: "block", height: "2px", background: isRecommended ? "linear-gradient(90deg, transparent, #F4C542 40%, #00BFFF 60%, transparent)" : "linear-gradient(90deg, transparent, #D4AF37 50%, transparent)" }} />

      {/* Badges */}
      {inActive && (
        <span className="absolute top-3 left-4 text-xs font-bold px-2.5 py-1 rounded-full"
          style={{ background: "rgba(239,68,68,.15)", border: "1px solid rgba(239,68,68,.35)", color: "#ef4444" }}>
          Inactive
        </span>
      )}
      {isRecommended && (
        <div className="absolute top-3 right-4 flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full"
          style={{ background: "rgba(212,175,55,.15)", border: "1px solid rgba(212,175,55,.4)", color: "#F4C542" }}>
          <RiTrophyFill size={12} /> Best Value
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        {/* Plan name */}
        <h3 className="text-lg font-black text-center uppercase tracking-widest mb-1"
          style={{ color: isRecommended ? "#F4C542" : "#F0EAD8" }}>
          {plan.title}
        </h3>

        {/* Min amount */}
        <div className="text-center my-5">
          <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "rgba(212,175,55,.55)" }}>Starting from</p>
          <p className="text-5xl font-black" style={{ color: "#F0EAD8" }}>
            {getMoneySymbol()}{plan.min}
          </p>
        </div>

        {/* Divider */}
        <span style={{ display: "block", height: "1px", background: "linear-gradient(90deg, transparent, rgba(212,175,55,.25), transparent)", marginBottom: "1.25rem" }} />

        {/* Features */}
        <ul className="space-y-2.5 flex-1 mb-6">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: "rgba(240,234,216,.75)" }}>
              <RiCheckboxCircleFill size={16} style={{ color: "#22c55e", flexShrink: 0, marginTop: 2 }} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Button */}
        <button
          onClick={() => onSelect(plan)}
          className="w-full py-3 rounded-xl font-bold text-sm transition-all duration-300"
          style={isRecommended
            ? { background: "linear-gradient(135deg, #b78f1c, #D4AF37)", color: "#020B1E", boxShadow: "0 4px 16px rgba(212,175,55,.3)" }
            : { background: "rgba(212,175,55,.08)", border: "1px solid rgba(212,175,55,.28)", color: "#D4AF37" }
          }
          onMouseEnter={e => {
            if (!isRecommended) { e.currentTarget.style.background = "rgba(212,175,55,.16)"; }
          }}
          onMouseLeave={e => {
            if (!isRecommended) { e.currentTarget.style.background = "rgba(212,175,55,.08)"; }
          }}
        >
          {isAdmin ? "Edit Plan" : "Invest Now"}
        </button>
      </div>
    </div>
  );
};

export default PlanCard;
