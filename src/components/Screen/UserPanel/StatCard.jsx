/* eslint-disable react/prop-types */
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  RiTeamFill, RiRobot2Fill, RiMoneyDollarCircleFill, RiExchangeDollarFill,
  RiWallet3Fill, RiArrowUpCircleFill, RiGroupFill, RiBarChartFill,
  RiTrophyFill, RiUserHeartFill, RiCoinsFill, RiStockFill, RiBankFill,
  RiUserAddFill, RiUserFollowFill, RiUserUnfollowFill,
} from "react-icons/ri";
import { TrendingUp, TrendingDown } from "lucide-react";

/* ──────────────────────────────────────────────────────────
   FLOATING METALLIC COIN
   – round, beveled, light reflections, soft drop shadow
   – tones: "gold" | "silver" | "ai"  (ai = chrome/cyan tinted)
─────────────────────────────────────────────────────────── */
const MetallicCoin = ({ children, tone = "gold" }) => {
  const palettes = {
    gold: {
      // outer thin metallic rim
      rim: "conic-gradient(from 210deg, #F6D87A, #8B6914, #FFE38E, #B8862A, #5C3F12, #F6D87A)",
      // coin face (radial — top-left highlight → bottom-right shadow)
      face:
        "radial-gradient(circle at 30% 25%, #FFE9A8 0%, #E9C56C 22%, #C9A24C 48%, #8B6914 78%, #4A370E 100%)",
      // soft inner top highlight (the wet shine)
      shine:
        "radial-gradient(ellipse 80% 50% at 50% 18%, rgba(255,243,200,.55) 0%, rgba(255,243,200,0) 65%)",
      // colored ambient glow under the coin — subtle premium drop, no halo
      ambient: "0 4px 10px rgba(0,0,0,.28), 0 2px 6px rgba(139,105,20,.18)",
      icon: "#FFF6D2",
    },
    silver: {
      rim: "conic-gradient(from 210deg, #F5F6F8, #6E6E76, #FFFFFF, #A8A8AE, #4E4E55, #F5F6F8)",
      face:
        "radial-gradient(circle at 30% 25%, #FFFFFF 0%, #DCDEE3 22%, #A8AAB2 50%, #6E707A 80%, #3A3C44 100%)",
      shine:
        "radial-gradient(ellipse 80% 50% at 50% 18%, rgba(255,255,255,.6) 0%, rgba(255,255,255,0) 65%)",
      ambient: "0 4px 10px rgba(0,0,0,.28), 0 2px 6px rgba(110,112,122,.16)",
      icon: "#FFFFFF",
    },
    ai: {
      rim: "conic-gradient(from 210deg, #B8E6FF, #1E5F8B, #E0F5FF, #4A9BC8, #0B3A5F, #B8E6FF)",
      face:
        "radial-gradient(circle at 30% 25%, #E8F7FF 0%, #9BD4F2 22%, #5DA6CC 50%, #2A6B95 80%, #0E3551 100%)",
      shine:
        "radial-gradient(ellipse 80% 50% at 50% 18%, rgba(232,247,255,.6) 0%, rgba(232,247,255,0) 65%)",
      ambient: "0 4px 10px rgba(0,0,0,.28), 0 2px 6px rgba(42,107,149,.18)",
      icon: "#F0FAFF",
    },
  };
  const p = palettes[tone] || palettes.gold;

  return (
    <div className="relative flex-shrink-0" style={{ width: 54, height: 54 }}>
      {/* outer rim (metallic ring) */}
      <div
        className="absolute inset-0 rounded-full"
        style={{ background: p.rim, padding: 1.4, boxShadow: p.ambient }}
      >
        {/* coin face */}
        <div
          className="w-full h-full rounded-full relative overflow-hidden"
          style={{
            background: p.face,
            boxShadow:
              "inset 0 -6px 10px rgba(0,0,0,.45), inset 0 6px 10px rgba(255,255,255,.18), inset 0 0 0 1px rgba(0,0,0,.25)",
            color: p.icon,
          }}
        >
          {/* top wet shine */}
          <span
            aria-hidden
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{ background: p.shine, mixBlendMode: "screen" }}
          />
          {/* tiny specular highlight */}
          <span
            aria-hidden
            className="absolute rounded-full pointer-events-none"
            style={{
              top: 6, left: 10, width: 14, height: 6,
              background: "radial-gradient(ellipse, rgba(255,255,255,.55) 0%, rgba(255,255,255,0) 75%)",
              transform: "rotate(-20deg)",
              filter: "blur(.75px)",
            }}
          />
          {/* icon perfectly centered */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="drop-shadow-[0_1px_1px_rgba(0,0,0,.55)]">{children}</span>
          </div>
        </div>
      </div>
      {/* floating ground shadow — soft, premium */}
      <span
        aria-hidden
        className="absolute left-1/2 -translate-x-1/2 rounded-full pointer-events-none"
        style={{
          bottom: -4, width: 32, height: 4,
          background: "radial-gradient(ellipse, rgba(0,0,0,.28) 0%, rgba(0,0,0,0) 75%)",
          filter: "blur(2.5px)",
        }}
      />
    </div>
  );
};

/* ── icon + tone resolver ── */
const resolveIcon = (title = "") => {
  const t = title.toLowerCase();
  if (t.includes("ai agent") || t.includes("bot"))   return { node: <RiRobot2Fill size={26} />, tone: "ai" };
  if (t.includes("withdraw"))                         return { node: <RiArrowUpCircleFill size={26} />, tone: "silver" };
  if (t.includes("inactive"))                         return { node: <RiUserUnfollowFill size={26} />, tone: "silver" };

  if (t.includes("active partner") || t.includes("active user")) return { node: <RiUserFollowFill size={26} />, tone: "gold" };
  if (t.includes("total partner") || t.includes("all user") || t.includes("total user")) return { node: <RiTeamFill size={26} />, tone: "gold" };
  if (t.includes("downline") || t.includes("team bonus")) return { node: <RiGroupFill size={26} />, tone: "gold" };
  if (t.includes("trading"))                           return { node: <RiStockFill size={26} />,    tone: "gold" };
  if (t.includes("referral"))                          return { node: <RiUserAddFill size={26} />,  tone: "gold" };
  if (t.includes("level") || t.includes("sponsor"))    return { node: <RiBarChartFill size={26} />, tone: "gold" };
  if (t.includes("rank") || t.includes("reward"))      return { node: <RiTrophyFill size={26} />,   tone: "gold" };
  if (t.includes("investment") || t.includes("self invest")) return { node: <RiCoinsFill size={26} />, tone: "gold" };
  if (t.includes("transaction"))                       return { node: <RiExchangeDollarFill size={26} />, tone: "gold" };
  if (t.includes("salary"))                            return { node: <RiBankFill size={26} />,     tone: "gold" };
  if (t.includes("royalty"))                           return { node: <RiUserHeartFill size={26} />, tone: "gold" };
  if (t.includes("wallet"))                            return { node: <RiWallet3Fill size={26} />,  tone: "gold" };
  if (t.includes("income"))                            return { node: <RiMoneyDollarCircleFill size={26} />, tone: "gold" };
  return { node: <RiMoneyDollarCircleFill size={26} />, tone: "gold" };
};

const StatCard = ({ title, value, change, changeType, path, data }) => {
  const isPositive = changeType === "positive";
  const navigate = useNavigate();
  const { node: iconNode, tone } = resolveIcon(title);

  return (
    <motion.div
      onClick={() => navigate(path, { state: data })}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3, transition: { type: "spring", stiffness: 320, damping: 22 } }}
      className="
        group relative cursor-pointer
        rounded-2xl overflow-hidden
        bg-gradient-to-br from-[#0a1424] to-[#040914]
        border border-slate-800/60
        shadow-[0_0_15px_rgba(30,58,138,0.20)]
        hover:border-slate-700/80
        hover:shadow-[0_0_28px_rgba(30,58,138,0.45),0_0_18px_rgba(212,175,55,0.10)]
        transition-all duration-300
      "
    >
      {/* hairline gold sweep at top — extremely thin */}
      <span
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(212,175,55,.55) 40%, rgba(244,213,124,.7) 50%, rgba(212,175,55,.55) 60%, transparent 100%)",
        }}
      />

      {/* hairline cyan sweep at bottom — equally thin */}
      <span
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px pointer-events-none opacity-60"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(0,191,255,.45) 50%, transparent 100%)",
        }}
      />

      {/* soft inner blue radial glow */}
      <span
        aria-hidden
        className="absolute -top-16 -right-12 w-48 h-48 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(30,58,138,.32) 0%, rgba(30,58,138,0) 65%)",
          filter: "blur(6px)",
        }}
      />
      <span
        aria-hidden
        className="absolute -bottom-20 -left-12 w-52 h-52 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,191,255,.10) 0%, rgba(0,191,255,0) 65%)",
          filter: "blur(8px)",
        }}
      />

      {/* faint constellation lines */}
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.08]"
        viewBox="0 0 200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M10 30 L60 50 L120 25 L180 55 M40 90 L100 70 L150 95"
          stroke="#C4A46A" strokeWidth=".35" fill="none"
        />
        {[[10,30],[60,50],[120,25],[180,55],[40,90],[100,70],[150,95]].map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r="1.1" fill="#F4C542" />
        ))}
      </svg>

      {/* CONTENT */}
      <div className="relative p-5">
        <div className="flex items-start justify-between gap-3">
          {/* left text block */}
          <div className="flex-1 min-w-0">
            <p
              className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] mb-3 leading-snug font-sans"
              style={{ color: "#D4AF37" }}
            >
              {title}
            </p>

            <p
              className="font-extrabold leading-none break-all font-sans tracking-tight text-white"
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                textShadow: "0 1px 0 rgba(0,0,0,.5), 0 0 24px rgba(244,213,124,.12)",
              }}
            >
              {value}
            </p>

            {change && (
              <div className="flex items-center gap-1.5 mt-3">
                {isPositive
                  ? <TrendingUp  size={13} className="text-emerald-400" />
                  : <TrendingDown size={13} className="text-rose-400" />}
                <span
                  className={`text-[11px] font-semibold tracking-wider ${
                    isPositive ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {change} TODAY
                </span>
              </div>
            )}
          </div>

          {/* right floating coin */}
          <MetallicCoin tone={tone}>{iconNode}</MetallicCoin>
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
