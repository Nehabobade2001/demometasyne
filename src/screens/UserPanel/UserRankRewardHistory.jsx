import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { Trophy, Target, CheckCircle, Clock, TrendingUp, Users, Award, DollarSign, Star } from "lucide-react";
import { motion } from "framer-motion";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { setLoading } from "../../redux/slices/loadingSlice";
import { getMilestoneSlabs, getMilestoneProgress, getMilestoneHistory } from "../../api/user.api";

const fmt = (n) => Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ── Design tokens ── */
const T = {
  card:     "linear-gradient(160deg,rgba(6,19,37,.94),rgba(2,11,30,.98))",
  border:   "rgba(212,175,55,.18)",
  borderHi: "rgba(212,175,55,.45)",
  gold:     "#D4AF37",
  goldBr:   "#F4C542",
  cyan:     "#00BFFF",
  white:    "#f0ead8",
  whiteDim: "rgba(240,234,216,.7)",
  bg:       "#020B1E",
  line:     "linear-gradient(90deg,transparent,#D4AF37 35%,#00BFFF 65%,transparent)",
};

const AccentLine = () => (
  <span className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: T.line }} />
);

const StatCard = ({ icon: Icon, label, value, accent, subtitle, delay = 0 }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
    className="relative overflow-hidden rounded-2xl p-5 group hover:-translate-y-1 transition-all duration-300"
    style={{ background: T.card, border: `1px solid ${T.border}`, boxShadow: "0 4px 24px rgba(0,8,20,.4)" }}>
    <AccentLine />
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
      style={{ background: "linear-gradient(135deg,rgba(212,175,55,.04),transparent 50%,rgba(0,191,255,.04))" }} />
    <div className="relative flex items-center gap-4">
      <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: `linear-gradient(135deg,${accent},${accent}99)`, border: `1px solid ${accent}40` }}>
        <Icon className="w-6 h-6" style={{ color: T.bg }} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium mb-0.5" style={{ color: T.whiteDim }}>{label}</p>
        <p className="font-bold text-xl leading-tight" style={{ color: T.white }}>{value}</p>
        {subtitle && <p className="text-xs mt-0.5" style={{ color: T.whiteDim }}>{subtitle}</p>}
      </div>
    </div>
  </motion.div>
);

const MilestoneCard = ({ slab, index, isNext, currentMembers }) => {
  const progress  = Math.min(100, (currentMembers / slab.totalCapitalMembers) * 100);
  const isAchieved= slab.isAchieved || slab.status === "COMPLETED";
  const isActive  = isNext && !isAchieved;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}
      className="relative overflow-hidden rounded-2xl group hover:-translate-y-1 transition-all duration-300"
      style={{
        background: T.card,
        border: `1px solid ${isAchieved ? T.borderHi : isActive ? "rgba(212,175,55,.3)" : T.border}`,
        boxShadow: isAchieved ? "0 8px 32px rgba(212,175,55,.12)" : "0 4px 24px rgba(0,8,20,.4)",
      }}>
      <AccentLine />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: "linear-gradient(135deg,rgba(212,175,55,.04),transparent 50%,rgba(0,191,255,.04))" }} />

      <div className="relative p-5">
        {/* Badge */}
        <div className="absolute top-4 right-4">
          {isAchieved
            ? <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
                style={{ background: "rgba(0,191,255,.12)", color: T.cyan, border: `1px solid rgba(0,191,255,.3)` }}>
                <CheckCircle className="w-3 h-3" /> Achieved
              </span>
            : isActive
            ? <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
                style={{ background: "rgba(212,175,55,.12)", color: T.goldBr, border: `1px solid rgba(212,175,55,.3)` }}>
                <Target className="w-3 h-3" /> Next Target
              </span>
            : <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
                style={{ background: "rgba(255,255,255,.05)", color: T.whiteDim, border: `1px solid rgba(255,255,255,.1)` }}>
                <Clock className="w-3 h-3" /> Locked
              </span>}
        </div>

        {/* Title */}
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 pr-24" style={{ color: isAchieved ? T.goldBr : T.white }}>
          <Star className="w-5 h-5 flex-shrink-0" style={{ color: T.gold }} />
          Milestone {slab.sno}
        </h3>

        {/* Info grid */}
        <div className="grid grid-cols-2 gap-3 text-sm mb-4">
          <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,.03)", border: `1px solid ${T.border}` }}>
            <p className="text-xs mb-1" style={{ color: T.whiteDim }}>Target Members</p>
            <p className="font-bold" style={{ color: T.white }}>{slab.totalCapitalMembers}</p>
          </div>
          <div className="rounded-xl p-3" style={{ background: "rgba(212,175,55,.06)", border: `1px solid ${T.border}` }}>
            <p className="text-xs mb-1" style={{ color: T.whiteDim }}>Incentive</p>
            <p className="font-bold" style={{ color: T.goldBr }}>${fmt(slab.incentive)}</p>
          </div>
          {slab.salary > 0 && (
            <>
              <div className="rounded-xl p-3" style={{ background: "rgba(0,191,255,.06)", border: `1px solid ${T.borderCyan}` }}>
                <p className="text-xs mb-1" style={{ color: T.whiteDim }}>Monthly Salary</p>
                <p className="font-bold" style={{ color: T.cyan }}>${fmt(slab.salary)}</p>
              </div>
              <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,.03)", border: `1px solid ${T.border}` }}>
                <p className="text-xs mb-1" style={{ color: T.whiteDim }}>Salary Months</p>
                <p className="font-bold" style={{ color: T.white }}>{slab.salaryMonths}</p>
              </div>
            </>
          )}
        </div>

        {/* Progress bar (only for active) */}
        {isActive && (
          <div className="mb-4">
            <div className="flex justify-between text-xs mb-1.5">
              <span style={{ color: T.whiteDim }}>Progress</span>
              <span className="font-semibold" style={{ color: T.white }}>{currentMembers} / {slab.totalCapitalMembers}</span>
            </div>
            <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,.06)" }}>
              <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }}
                transition={{ duration: 1, delay: 0.5 }} className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg,${T.gold},${T.goldBr})` }} />
            </div>
            <p className="text-xs mt-1" style={{ color: T.whiteDim }}>
              {slab.membersNeeded || (slab.totalCapitalMembers - currentMembers)} more members needed
            </p>
          </div>
        )}

        {/* Total reward */}
        <div className="pt-4" style={{ borderTop: `1px solid ${T.border}` }}>
          <p className="text-xs mb-1" style={{ color: T.whiteDim }}>Total Reward Value</p>
          <p className="font-bold text-lg" style={{ color: T.white }}>
            ${fmt(slab.incentive + (slab.salary * slab.salaryMonths))}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const UserRankRewardHistory = () => {
  const dispatch = useDispatch();
  const [slabs, setSlabs]       = useState([]);
  const [progress, setProgress] = useState(null);
  const [history, setHistory]   = useState([]);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const fetchAll = async () => {
      dispatch(setLoading(true));
      try {
        const [slabsRes, progressRes, historyRes] = await Promise.all([
          getMilestoneSlabs(), getMilestoneProgress(), getMilestoneHistory(),
        ]);
        if (slabsRes?.success)   setSlabs(slabsRes.data || []);
        else toast.error(slabsRes?.message || "Failed to load milestone slabs");
        if (progressRes?.success) setProgress(progressRes.data);
        else toast.error(progressRes?.message || "Failed to load milestone progress");
        if (historyRes?.success)  setHistory(historyRes.data?.history || []);
        else toast.error(historyRes?.message || "Failed to load milestone history");
      } catch { toast.error("Failed to load milestone data"); }
      finally { dispatch(setLoading(false)); }
    };
    fetchAll();
  }, [dispatch]);

  const historyColumns = [
    { header: "S/N",       accessor: "_id",         cell: (_, i) => <span style={{ color: T.white }}>{i + 1}</span> },
    { header: "Milestone", accessor: "milestoneName",cell: (row) => (
        <div>
          <span style={{ color: T.white }} className="font-medium">
            {row?.milestoneName || row?.milestone?.name || `Milestone ${row?.milestoneLevel || "N/A"}`}
          </span>
          {row?.milestoneLevel && <p className="text-xs mt-0.5" style={{ color: T.whiteDim }}>Level {row.milestoneLevel}</p>}
        </div>
      )
    },
    { header: "Type",   accessor: "type",   cell: (row) => (
        <span className="px-2 py-1 rounded-full text-xs font-semibold"
          style={{
            background: row?.type === "INCENTIVE" ? "rgba(212,175,55,.12)" : row?.type === "SALARY" ? "rgba(0,191,255,.1)" : "rgba(255,255,255,.06)",
            color:      row?.type === "INCENTIVE" ? T.goldBr              : row?.type === "SALARY" ? T.cyan              : T.white,
            border:     `1px solid ${row?.type === "INCENTIVE" ? "rgba(212,175,55,.3)" : row?.type === "SALARY" ? "rgba(0,191,255,.25)" : "rgba(255,255,255,.1)"}`,
          }}>
          {row?.type || "INCENTIVE"}
        </span>
      )
    },
    { header: "Amount", accessor: "amount", cell: (row) => <span className="font-bold" style={{ color: T.goldBr }}>${fmt(row?.amount)}</span> },
    { header: "Status", accessor: "status", cell: (row) => (
        <span className="font-medium" style={{
          color: row?.status === "COMPLETED" || row?.status === "Completed" ? T.cyan
               : row?.status === "PENDING" ? T.goldBr : T.white,
        }}>{row?.status || "COMPLETED"}</span>
      )
    },
    { header: "Date",   accessor: "createdAt", cell: (row) => <span style={{ color: T.white }}>{row?.createdAt ? new Date(row.createdAt).toLocaleDateString() : "N/A"}</span> },
  ];

  const currentMembers = progress?.capitalMemberCount || 0;
  const totalIncentive = progress?.totalIncentiveEarned || 0;
  const totalSalary    = progress?.totalSalaryEarned || 0;
  const nextSlab       = progress?.nextSlab;
  const currentSlab    = progress?.currentSlab;
  const tabs = ["Overview", "Milestones", "History"];

  return (
    <div className="space-y-6 mt-5">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-6">
        <h1 className="text-3xl font-bold mb-2 flex items-center justify-center gap-3" style={{ color: T.white }}>
          <Trophy className="w-8 h-8" style={{ color: T.gold }} />
          Growth Milestone Incentive
        </h1>
        <p className="max-w-2xl mx-auto text-sm" style={{ color: T.whiteDim }}>
          Track your progress through our milestone system and earn exclusive rewards as you build your team.
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1" style={{ borderBottom: `1px solid ${T.border}` }}>
        {tabs.map((tab, i) => (
          <button key={tab} onClick={() => setActiveTab(i)}
            className="px-6 py-3 text-sm font-semibold rounded-t-lg transition-all"
            style={activeTab === i
              ? { background: "rgba(212,175,55,.1)", color: T.goldBr, borderBottom: `2px solid ${T.gold}` }
              : { color: T.whiteDim }}>
            {tab}
          </button>
        ))}
      </div>

      {/* Overview */}
      {activeTab === 0 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard icon={Users}     label="Capital Members" value={currentMembers}        accent={T.cyan}   subtitle="Active team members"    delay={0}    />
            <StatCard icon={Trophy}    label="Current Level"   value={currentSlab?.sno||"0"} accent={T.gold}   subtitle={currentSlab ? `${currentSlab.totalCapitalMembers} members` : "Not achieved"} delay={0.08} />
            <StatCard icon={DollarSign}label="Total Incentive" value={`$${fmt(totalIncentive)}`} accent={T.goldBr} subtitle="Milestone rewards earned" delay={0.16} />
            <StatCard icon={Award}     label="Total Salary"    value={`$${fmt(totalSalary)}`}    accent={T.cyan}   subtitle="Monthly salary earned"   delay={0.24} />
          </div>

          {nextSlab && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-2xl p-6"
              style={{ background: T.card, border: `1px solid ${T.borderHi}`, boxShadow: "0 8px 32px rgba(212,175,55,.1)" }}>
              <AccentLine />
              <div className="relative">
                <h3 className="font-bold text-xl mb-5 flex items-center gap-2" style={{ color: T.white }}>
                  <Target className="w-6 h-6" style={{ color: T.gold }} />
                  Next Milestone — <span style={{ color: T.goldBr }}>Milestone {nextSlab.sno}</span>
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3 text-sm">
                    {[
                      { k: "Target Members",  v: nextSlab.totalCapitalMembers, c: T.white },
                      { k: "Members Needed",  v: nextSlab.membersNeeded,       c: T.goldBr },
                      { k: "Incentive Reward",v: `$${fmt(nextSlab.incentive)}`,c: T.cyan },
                      ...(nextSlab.salary > 0 ? [{ k: "Monthly Salary", v: `$${fmt(nextSlab.salary)} × ${nextSlab.salaryMonths}m`, c: T.white }] : []),
                    ].map(({ k, v, c }) => (
                      <div key={k} className="flex justify-between py-2" style={{ borderBottom: `1px solid ${T.border}` }}>
                        <span style={{ color: T.whiteDim }}>{k}:</span>
                        <span className="font-semibold" style={{ color: c }}>{v}</span>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span style={{ color: T.whiteDim }}>Progress</span>
                      <span className="font-semibold" style={{ color: T.white }}>{currentMembers} / {nextSlab.totalCapitalMembers}</span>
                    </div>
                    <div className="w-full h-4 rounded-full overflow-hidden mb-2" style={{ background: "rgba(255,255,255,.06)" }}>
                      <motion.div initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, (currentMembers / nextSlab.totalCapitalMembers) * 100)}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg,${T.gold},${T.goldBr})` }} />
                    </div>
                    <p className="text-xs" style={{ color: T.whiteDim }}>
                      {Math.round((currentMembers / nextSlab.totalCapitalMembers) * 100)}% Complete
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}

      {/* Milestones */}
      {activeTab === 1 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {slabs.map((slab, index) => (
            <MilestoneCard key={slab.sno || index} slab={slab} index={index}
              isNext={nextSlab?.sno === slab.sno} currentMembers={currentMembers} />
          ))}
        </div>
      )}

      {/* History */}
      {activeTab === 2 && (
        <DataTable title="Growth Milestone Incentive" columns={historyColumns} data={history} pageSize={10} />
      )}
    </div>
  );
};

export default UserRankRewardHistory;
