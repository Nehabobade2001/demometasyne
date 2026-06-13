import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Star, Crown, Award, Target, DollarSign, Zap } from 'lucide-react';
import { useSelector } from 'react-redux';

const investmentLevels = [
  { id: 1, name: "Bronze Investor",   minInvestment: 0,      maxInvestment: 9999,   color: "bronze", icon: Star  },
  { id: 2, name: "Silver Investor",   minInvestment: 10000,  maxInvestment: 49999,  color: "silver", icon: Award },
  { id: 3, name: "Gold Investor",     minInvestment: 50000,  maxInvestment: 149999, color: "gold",   icon: Crown },
  { id: 4, name: "Platinum Investor", minInvestment: 150000, maxInvestment: 499999, color: "platinum", icon: Zap },
  { id: 5, name: "Diamond Investor",  minInvestment: 500000, maxInvestment: Infinity, color: "diamond", icon: Crown },
];

const MS = {
  card:    "linear-gradient(135deg, rgba(6,19,37,.97) 0%, rgba(2,11,30,1) 100%)",
  border:  "rgba(212,175,55,.18)",
  gold:    "#D4AF37",
  goldBr:  "#F4C542",
  cyan:    "#00BFFF",
  text:    "#f0ead8",
  muted:   "rgba(240,234,216,.45)",
  hairline:"linear-gradient(90deg, transparent, #D4AF37 40%, #00BFFF 60%, transparent)",
};

const fmt = (n) => Number(n || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const SectionCard = ({ children, style = {} }) => (
  <div style={{ background: MS.card, border: `1px solid ${MS.border}`, borderRadius: 14, overflow: "hidden", ...style }}>
    <span style={{ display: "block", height: 1, background: MS.hairline }} />
    <div style={{ padding: "20px 24px" }}>{children}</div>
  </div>
);

const ProgressBar = ({ pct, color1 = MS.gold, color2 = MS.cyan }) => (
  <div style={{ background: "rgba(255,255,255,.06)", borderRadius: 999, height: 10, overflow: "hidden" }}>
    <motion.div
      style={{ height: "100%", borderRadius: 999, background: `linear-gradient(90deg, ${color1}, ${color2})` }}
      initial={{ width: 0 }}
      animate={{ width: `${pct}%` }}
      transition={{ duration: 1.4, ease: "easeOut" }}
    />
  </div>
);

const UserActivityProgress = ({ totalInvestment = 0, totalIncome = null }) => {
  const userInfo = useSelector((state) => state?.isLoggedUser?.data);

  const investmentGoal      = useMemo(() => Number(totalInvestment) * 2.5, [totalInvestment]);
  const investment4XLimit   = useMemo(() => Number(totalInvestment) * 4,   [totalInvestment]);

  const tradingProfit = Number(totalIncome?.totalTrading || 0);

  const progressPercentage = useMemo(() => {
    const inv = Number(totalInvestment) || 0;
    if (inv <= 0) return 0;
    return Math.min((tradingProfit / (inv * 2.5)) * 100, 100);
  }, [totalInvestment, tradingProfit]);

  const amountToGoal = useMemo(() => Math.max(0, investmentGoal - tradingProfit), [investmentGoal, tradingProfit]);

  const totalIncomeExcludingReward = useMemo(() => {
    if (!totalIncome) return 0;
    return (
      Number(totalIncome?.totalTrading  || 0) +
      Number(totalIncome?.totalLevel    || 0) +
      Number(totalIncome?.totalReferral || 0) +
      Number(totalIncome?.totalOverride || 0) +
      Number(totalIncome?.totalTeamBonus|| 0) +
      Number(totalIncome?.totalSalary   || 0) +
      Number(totalIncome?.totalBdf      || 0) +
      Number(totalIncome?.totalRoyalty  || 0)
    );
  }, [totalIncome]);

  const progress4XPercentage = useMemo(() => {
    const inv = Number(totalInvestment) || 0;
    if (inv <= 0) return 0;
    return Math.min((totalIncomeExcludingReward / (inv * 4)) * 100, 100);
  }, [totalInvestment, totalIncomeExcludingReward]);

  const amountTo4XGoal = useMemo(() => Math.max(0, investment4XLimit - totalIncomeExcludingReward), [investment4XLimit, totalIncomeExcludingReward]);

  const incomeBreakdown = useMemo(() => [
    { name: "Target Performance Range",   value: Number(totalIncome?.totalTrading  || 0), accent: "#22c55e" },
    { name: "Portfolio Performance Revenue Share", value: Number(totalIncome?.totalLevel    || 0), accent: MS.cyan   },
    { name: "Partner Acquisition Incentive",  value: Number(totalIncome?.totalReferral || 0), accent: "#a78bfa" },
    { name: "Override Income",  value: Number(totalIncome?.totalOverride || 0), accent: "#38bdf8" },
    { name: "Team Bonus",       value: Number(totalIncome?.totalTeamBonus|| 0), accent: MS.gold   },
    { name: "Salary Income",    value: Number(totalIncome?.totalSalary   || 0), accent: "#fb923c" },
    { name: "BDF Income",       value: Number(totalIncome?.totalBdf      || 0), accent: "#f472b6" },
    { name: "Royalty Income",   value: Number(totalIncome?.totalRoyalty  || 0), accent: "#818cf8" },
  ], [totalIncome]);

  return (
    <motion.div className="space-y-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

      {/* ── Header card ── */}
      <SectionCard>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div style={{ width: 44, height: 44, borderRadius: 10, background: "rgba(212,175,55,.1)", border: `1px solid rgba(212,175,55,.25)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <TrendingUp size={20} style={{ color: MS.gold }} />
            </div>
            <div>
              <p style={{ color: MS.text, fontWeight: 700, fontSize: "1.1rem" }}>Investment Progress</p>
              <p style={{ color: MS.muted, fontSize: ".78rem" }}>Track your journey to the next level</p>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <p style={{ color: MS.text, fontWeight: 900, fontSize: "1.8rem", lineHeight: 1 }}>
              ${Number(totalInvestment || 0).toLocaleString()}
            </p>
            <p style={{ color: "rgba(212,175,55,.55)", fontSize: ".7rem", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "monospace" }}>
              Self Investment
            </p>
          </div>
        </div>
      </SectionCard>

      {/* ── Trading Profit 2.5x ── */}
      <SectionCard>
        <div className="flex items-center gap-3 mb-5">
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(0,191,255,.08)", border: "1px solid rgba(0,191,255,.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <DollarSign size={18} style={{ color: MS.cyan }} />
          </div>
          <div>
            <p style={{ color: MS.text, fontWeight: 700, fontSize: "1rem" }}>Target Performance Range</p>
            <p style={{ color: MS.muted, fontSize: ".78rem" }}>Progress towards 2.5x goal</p>
          </div>
          <div className="ml-auto text-right">
            <p style={{ color: MS.goldBr, fontWeight: 800, fontSize: "1.4rem" }}>${fmt(tradingProfit)}</p>
            <p style={{ color: MS.muted, fontSize: ".7rem", fontFamily: "monospace" }}>/ ${fmt(investmentGoal)}</p>
          </div>
        </div>

        <div className="flex justify-between items-center mb-2">
          <span style={{ color: MS.muted, fontSize: ".75rem" }}>Current</span>
          <span style={{ color: MS.gold, fontWeight: 700, fontSize: ".85rem", background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.25)", padding: "2px 10px", borderRadius: 999 }}>
            {progressPercentage.toFixed(1)}%
          </span>
          <span style={{ color: MS.muted, fontSize: ".75rem" }}>2.5x Goal</span>
        </div>
        <ProgressBar pct={progressPercentage} color1={MS.gold} color2={MS.cyan} />

        <div className="flex items-center gap-2 mt-4 p-3 rounded-lg" style={{ background: "rgba(0,191,255,.05)", border: "1px solid rgba(0,191,255,.15)" }}>
          <Target size={16} style={{ color: MS.cyan, flexShrink: 0 }} />
          <span style={{ color: MS.muted, fontSize: ".82rem" }}>
            Need <span style={{ color: MS.cyan, fontWeight: 700 }}>${fmt(amountToGoal)}</span> more trading profit to reach 2.5x goal
          </span>
        </div>
      </SectionCard>

      {/* ── All Income 4x ── */}
      <SectionCard>
        <div className="flex items-center gap-3 mb-5">
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <TrendingUp size={18} style={{ color: MS.gold }} />
          </div>
          <div>
            <p style={{ color: MS.text, fontWeight: 700, fontSize: "1rem" }}>All Type of Income</p>
            <p style={{ color: MS.muted, fontSize: ".78rem" }}>Progress towards 4x investment limit</p>
          </div>
          <div className="ml-auto text-right">
            <p style={{ color: MS.goldBr, fontWeight: 800, fontSize: "1.4rem" }}>${fmt(totalIncomeExcludingReward)}</p>
            <p style={{ color: MS.muted, fontSize: ".7rem", fontFamily: "monospace" }}>/ ${fmt(investment4XLimit)}</p>
          </div>
        </div>

        <div className="flex justify-between items-center mb-2">
          <span style={{ color: MS.muted, fontSize: ".75rem" }}>Current</span>
          <span style={{ color: MS.gold, fontWeight: 700, fontSize: ".85rem", background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.25)", padding: "2px 10px", borderRadius: 999 }}>
            {progress4XPercentage.toFixed(1)}%
          </span>
          <span style={{ color: MS.muted, fontSize: ".75rem" }}>4x Target</span>
        </div>
        <ProgressBar pct={progress4XPercentage} color1={MS.gold} color2="#22c55e" />

        <div className="flex items-center gap-2 mt-4 mb-6 p-3 rounded-lg" style={{ background: "rgba(212,175,55,.05)", border: "1px solid rgba(212,175,55,.15)" }}>
          <Target size={16} style={{ color: MS.gold, flexShrink: 0 }} />
          <span style={{ color: MS.muted, fontSize: ".82rem" }}>
            Need <span style={{ color: MS.gold, fontWeight: 700 }}>${fmt(amountTo4XGoal)}</span> more income to reach 4x target
          </span>
        </div>

        {/* Income breakdown grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {incomeBreakdown.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="flex flex-col items-center justify-center text-center p-3 rounded-xl"
              style={{ background: "rgba(212,175,55,.04)", border: "1px solid rgba(212,175,55,.1)", minHeight: 80 }}
            >
              <p style={{ color: MS.muted, fontSize: ".7rem", marginBottom: 6, lineHeight: 1.3 }}>{item.name}</p>
              <p style={{ color: item.accent, fontWeight: 700, fontSize: ".95rem" }}>${fmt(item.value)}</p>
            </motion.div>
          ))}
        </div>
      </SectionCard>

    </motion.div>
  );
};

export default UserActivityProgress;
