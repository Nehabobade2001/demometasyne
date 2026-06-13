import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { Trophy, Target, CheckCircle, XCircle, Clock, Star, Users, Gift, TrendingUp, AlertCircle, Lock, Award } from "lucide-react";
import { setLoading } from "../../redux/slices/loadingSlice";
import { getLeadershipRanks, getLeadershipProgress, getLeadershipApprovals } from "../../api/user.api";
import DataTable from "../../components/Screen/UserPanel/DataTable";

/* ── Design tokens ── */
const T = {
  bg:        "#020B1E",
  card:      "linear-gradient(160deg,rgba(6,19,37,.94),rgba(2,11,30,.98))",
  border:    "rgba(212,175,55,.18)",
  borderHi:  "rgba(212,175,55,.45)",
  borderCyan:"rgba(0,191,255,.2)",
  gold:      "#D4AF37",
  goldBr:    "#F4C542",
  cyan:      "#00BFFF",
  white:     "#f0ead8",
  whiteDim:  "rgba(240,234,216,.7)",
  line:      "linear-gradient(90deg,transparent,#D4AF37 35%,#00BFFF 65%,transparent)",
};

const TABS = ["Overview", "All Ranks", "Approvals"];

/* ── Shared accent line ── */
const AccentLine = () => (
  <span className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: T.line }} />
);

/* ── Status badge ── */
const statusMap = {
  LOCKED:   { bg: "rgba(255,255,255,.06)",  color: T.whiteDim,  border: "rgba(255,255,255,.1)",  icon: <Lock className="w-3 h-3" />,        label: "Locked"   },
  ELIGIBLE: { bg: "rgba(0,191,255,.1)",     color: T.cyan,      border: "rgba(0,191,255,.25)",   icon: <Target className="w-3 h-3" />,      label: "Eligible" },
  PENDING:  { bg: "rgba(212,175,55,.12)",   color: T.goldBr,    border: "rgba(212,175,55,.3)",   icon: <Clock className="w-3 h-3" />,       label: "Pending"  },
  APPROVED: { bg: "rgba(0,191,255,.12)",    color: T.cyan,      border: "rgba(0,191,255,.3)",    icon: <CheckCircle className="w-3 h-3" />, label: "Approved" },
  REJECTED: { bg: "rgba(239,68,68,.1)",     color: "#f87171",   border: "rgba(239,68,68,.25)",   icon: <XCircle className="w-3 h-3" />,     label: "Rejected" },
};
const StatusBadge = ({ status }) => {
  const s = statusMap[status] || statusMap.LOCKED;
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}` }}>
      {s.icon} {s.label}
    </span>
  );
};

/* ── Stat card ── */
const StatCard = ({ icon: Icon, label, value, accent, delay = 0 }) => (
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
        <p className="font-bold text-xl leading-tight truncate" style={{ color: T.white }}>{value}</p>
      </div>
    </div>
  </motion.div>
);

/* ── Rank card ── */
const RankCard = ({ rank, index, currentTotal }) => {
  const status   = rank.eligibilityStatus || "LOCKED";
  const isGold   = status === "APPROVED";
  const isPending= status === "PENDING";
  const progress = Math.min(100, (currentTotal / rank.capitalMembersRequired) * 100);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.07 }}
      className="relative overflow-hidden rounded-2xl group hover:-translate-y-1 transition-all duration-300"
      style={{
        background: T.card,
        border: `1px solid ${isGold ? T.borderHi : T.border}`,
        boxShadow: isGold ? `0 8px 32px rgba(212,175,55,.12)` : "0 4px 24px rgba(0,8,20,.4)",
      }}>
      <AccentLine />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: "linear-gradient(135deg,rgba(212,175,55,.04),transparent 50%,rgba(0,191,255,.04))" }} />

      <div className="relative p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                background: isGold ? `linear-gradient(135deg,${T.gold},${T.goldBr})` : "rgba(0,191,255,.12)",
                border: `1px solid ${isGold ? T.borderHi : T.borderCyan}`,
              }}>
              {isGold
                ? <CheckCircle className="w-5 h-5" style={{ color: T.bg }} />
                : <Star className="w-5 h-5" style={{ color: T.cyan }} />}
            </div>
            <div>
              <h3 className="font-bold text-base leading-tight" style={{ color: isGold ? T.goldBr : T.white }}>
                {rank.label}
              </h3>
              <p className="text-xs mt-0.5" style={{ color: T.cyan }}>
                {rank.capitalMembersRequired} Capital Members
              </p>
            </div>
          </div>
          <StatusBadge status={status} />
        </div>

        {/* Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1.5">
            <span style={{ color: T.whiteDim }}>Progress</span>
            <span className="font-semibold" style={{ color: T.white }}>{currentTotal} / {rank.capitalMembersRequired}</span>
          </div>
          <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,.06)" }}>
            <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }}
              transition={{ duration: 1.2, ease: "easeOut", delay: index * 0.07 }}
              className="h-full rounded-full"
              style={{ background: isGold ? `linear-gradient(90deg,${T.gold},${T.goldBr})` : `linear-gradient(90deg,${T.cyan},rgba(0,191,255,.5))` }} />
          </div>
          {!isGold && rank.membersNeeded > 0 && (
            <p className="text-xs mt-1" style={{ color: T.whiteDim }}>{rank.membersNeeded} more members needed</p>
          )}
        </div>

        {/* Package */}
        <div className="rounded-xl p-3" style={{ background: "rgba(212,175,55,.04)", border: `1px solid ${T.border}` }}>
          <p className="text-xs font-semibold mb-2 flex items-center gap-1.5" style={{ color: T.gold }}>
            <Gift className="w-3 h-3" /> Recognition Package
          </p>
          <div className="flex flex-wrap gap-1.5">
            {rank.recognitionPackage?.map((item, i) => (
              <span key={i} className="px-2 py-0.5 text-xs rounded-md"
                style={{ background: "rgba(0,191,255,.08)", border: `1px solid ${T.borderCyan}`, color: T.white }}>
                {item}
              </span>
            ))}
          </div>
        </div>

        {isGold && rank.approvedAt && (
          <p className="text-xs mt-3 flex items-center gap-1" style={{ color: T.gold }}>
            <CheckCircle className="w-3 h-3" /> Approved on {new Date(rank.approvedAt).toLocaleDateString()}
          </p>
        )}
        {isPending && (
          <p className="text-xs mt-3 flex items-center gap-1" style={{ color: T.goldBr }}>
            <Clock className="w-3 h-3" /> Approval pending from admin
          </p>
        )}
      </div>
    </motion.div>
  );
};

/* ── Main page ── */
const UserLeadershipPage = () => {
  const dispatch = useDispatch();
  const [ranks, setRanks]       = useState([]);
  const [progress, setProgress] = useState(null);
  const [approvals, setApprovals] = useState([]);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const fetchAll = async () => {
      dispatch(setLoading(true));
      try {
        const [ranksRes, progressRes, approvalsRes] = await Promise.all([
          getLeadershipRanks(), getLeadershipProgress(), getLeadershipApprovals(),
        ]);
        if (ranksRes?.success)    setRanks(ranksRes.data?.ranks || []);
        else toast.error(ranksRes?.message || "Failed to load ranks");
        if (progressRes?.success) setProgress(progressRes.data);
        else toast.error(progressRes?.message || "Failed to load progress");
        if (approvalsRes?.success) setApprovals(Array.isArray(approvalsRes.data) ? approvalsRes.data : []);
        else toast.error(approvalsRes?.message || "Failed to load approvals");
      } catch { toast.error("Failed to load leadership data"); }
      finally { dispatch(setLoading(false)); }
    };
    fetchAll();
  }, [dispatch]);

  const stats        = progress?.stats || {};
  const ratioInfo    = progress?.ratioInfo || {};
  const currentRank  = progress?.currentRank;
  const nextRank     = progress?.nextRank;
  const progressRanks= progress?.ranks || [];
  const totalMembers = stats.total || 0;

  const approvalColumns = [
    { header: "S/N",        accessor: "_id",       cell: (_, i) => <span style={{ color: T.white }}>{i + 1}</span> },
    { header: "Rank",       accessor: "rank",      cell: (row) => <span style={{ color: T.white }}>{row?.rankLabel || row?.rank || "N/A"}</span> },
    { header: "Status",     accessor: "status",    cell: (row) => <StatusBadge status={row?.status || "PENDING"} /> },
    { header: "Admin Note", accessor: "adminNote", cell: (row) => <span style={{ color: T.whiteDim }}>{row?.adminNote || "—"}</span> },
    { header: "Approved At",accessor: "approvedAt",cell: (row) => <span style={{ color: T.white }}>{row?.approvedAt ? new Date(row.approvedAt).toLocaleDateString() : "—"}</span> },
    { header: "Date",       accessor: "createdAt", cell: (row) => <span style={{ color: T.white }}>{row?.createdAt ? new Date(row.createdAt).toLocaleDateString() : "N/A"}</span> },
  ];

  /* shared card style */
  const cardStyle = { background: T.card, border: `1px solid ${T.border}`, boxShadow: "0 4px 24px rgba(0,8,20,.4)" };

  return (
    <div className="space-y-6 mt-5">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-2">
        <h1 className="text-3xl font-bold mb-2 flex items-center justify-center gap-3" style={{ color: T.white }}>
          <Trophy className="w-8 h-8" style={{ color: T.gold }} />
          Leadership Program
        </h1>
        <p className="max-w-2xl mx-auto text-sm" style={{ color: T.whiteDim }}>
          Build your team, maintain the 70:30 ratio, and unlock exclusive leadership ranks with premium recognition packages.
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1" style={{ borderBottom: `1px solid ${T.border}` }}>
        {TABS.map((tab, i) => (
          <button key={tab} onClick={() => setActiveTab(i)}
            className="px-6 py-3 text-sm font-semibold rounded-t-lg transition-all"
            style={activeTab === i
              ? { background: "rgba(212,175,55,.1)", color: T.goldBr, borderBottom: `2px solid ${T.gold}` }
              : { color: T.whiteDim }}>
            {tab}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW ── */}
      {activeTab === 0 && (
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard icon={Users}    label="Total Capital Members"  value={totalMembers}                                              accent={T.cyan}   delay={0}    />
            <StatCard icon={TrendingUp} label="Plan A (Core Wealth)" value={`${stats.planACount||0} (${stats.planAPercent||0}%)`}     accent={T.gold}   delay={0.08} />
            <StatCard icon={Award}    label="Plan B (Strategic)"     value={`${stats.planBCount||0} (${stats.planBPercent||0}%)`}     accent={T.cyan}   delay={0.16} />
            <StatCard icon={Trophy}   label="Current Rank"           value={currentRank?.label || "None"}                             accent={T.goldBr} delay={0.24} />
          </div>

          {/* Ratio card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-2xl p-6"
            style={{ ...cardStyle, borderColor: ratioInfo.isValid ? "rgba(0,191,255,.3)" : "rgba(212,175,55,.25)" }}>
            <AccentLine />
            <div className="relative">
              <div className="flex items-center gap-3 mb-5">
                {ratioInfo.isValid
                  ? <CheckCircle className="w-6 h-6" style={{ color: T.cyan }} />
                  : <AlertCircle className="w-6 h-6" style={{ color: T.goldBr }} />}
                <h3 className="font-bold text-lg" style={{ color: T.white }}>
                  Portfolio Ratio —{" "}
                  <span style={{ color: ratioInfo.isValid ? T.cyan : T.goldBr }}>
                    {ratioInfo.isValid ? "Valid ✓" : "Not Met"}
                  </span>
                </h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                {[
                  { label: "Plan A — Core Wealth Plan",      pct: stats.planAPercent||0, target: ratioInfo.targetA, range: ratioInfo.allowedRangeA, bar: T.gold },
                  { label: "Plan B — Strategic Wealth Plan", pct: stats.planBPercent||0, target: ratioInfo.targetB, range: ratioInfo.allowedRangeB, bar: T.cyan },
                ].map(({ label, pct, target, range, bar }) => (
                  <div key={label} className="rounded-xl p-4" style={{ background: "rgba(255,255,255,.03)", border: `1px solid ${T.border}` }}>
                    <p className="text-xs mb-1" style={{ color: T.whiteDim }}>{label}</p>
                    <div className="flex items-end justify-between mb-2">
                      <span className="font-bold text-2xl" style={{ color: T.white }}>{pct}%</span>
                      <span className="text-xs" style={{ color: T.whiteDim }}>Target: {target} ({range})</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,.06)" }}>
                      <div className="h-full rounded-full transition-all duration-1000"
                        style={{ width: `${Math.min(100, pct)}%`, background: `linear-gradient(90deg,${bar},${bar}80)` }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs flex items-center gap-1.5" style={{ color: T.whiteDim }}>
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: T.gold }} />
                Both plans must maintain the 70:30 ratio (±10%) to qualify for rank recognition.
              </p>
            </div>
          </motion.div>

          {/* Next rank */}
          {nextRank && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-2xl p-6"
              style={{ ...cardStyle, borderColor: T.borderHi }}>
              <AccentLine />
              <div className="relative">
                <h3 className="font-bold text-xl mb-5 flex items-center gap-2" style={{ color: T.white }}>
                  <Target className="w-6 h-6" style={{ color: T.gold }} />
                  Next Target — <span style={{ color: T.goldBr }}>{nextRank.label}</span>
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3 text-sm">
                    {[
                      { k: "Members Required", v: nextRank.capitalMembersRequired, c: T.white },
                      { k: "Members Needed",   v: nextRank.membersNeeded,          c: T.goldBr },
                    ].map(({ k, v, c }) => (
                      <div key={k} className="flex justify-between py-2" style={{ borderBottom: `1px solid ${T.border}` }}>
                        <span style={{ color: T.whiteDim }}>{k}:</span>
                        <span className="font-semibold" style={{ color: c }}>{v}</span>
                      </div>
                    ))}
                    <div className="flex justify-between py-2" style={{ borderBottom: `1px solid ${T.border}` }}>
                      <span style={{ color: T.whiteDim }}>Eligibility:</span>
                      <StatusBadge status={nextRank.eligibilityStatus} />
                    </div>
                    <div className="pt-2">
                      <p className="text-xs font-semibold mb-2 flex items-center gap-1" style={{ color: T.gold }}>
                        <Gift className="w-3 h-3" /> Recognition Package
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {nextRank.recognitionPackage?.map((item, i) => (
                          <span key={i} className="px-2 py-0.5 text-xs rounded-md"
                            style={{ background: "rgba(212,175,55,.08)", border: `1px solid ${T.border}`, color: T.white }}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span style={{ color: T.whiteDim }}>Progress</span>
                      <span className="font-semibold" style={{ color: T.white }}>{totalMembers} / {nextRank.capitalMembersRequired}</span>
                    </div>
                    <div className="w-full h-4 rounded-full overflow-hidden mb-2" style={{ background: "rgba(255,255,255,.06)" }}>
                      <motion.div initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, (totalMembers / nextRank.capitalMembersRequired) * 100)}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg,${T.gold},${T.goldBr})` }} />
                    </div>
                    <p className="text-xs" style={{ color: T.whiteDim }}>
                      {Math.round((totalMembers / nextRank.capitalMembersRequired) * 100)}% Complete
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}

      {/* ── ALL RANKS ── */}
      {activeTab === 1 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {(progressRanks.length > 0 ? progressRanks : ranks).map((rank, i) => (
            <RankCard key={rank.rank || i} rank={rank} index={i} currentTotal={totalMembers} />
          ))}
        </div>
      )}

      {/* ── APPROVALS ── */}
      {activeTab === 2 && (
        approvals.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center">
            <Trophy className="w-16 h-16 mb-4" style={{ color: T.gold, opacity: 0.4 }} />
            <h3 className="font-semibold text-lg mb-1" style={{ color: T.white }}>No Approval Records Yet</h3>
            <p className="text-sm max-w-sm" style={{ color: T.whiteDim }}>
              Once you meet the requirements for a rank, your approval requests will appear here.
            </p>
          </motion.div>
        ) : (
          <DataTable title="Leadership Approval History" columns={approvalColumns} data={approvals} pageSize={10} />
        )
      )}
    </div>
  );
};

export default UserLeadershipPage;
