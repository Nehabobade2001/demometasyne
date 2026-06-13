import React, { useEffect, useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { Trophy, Users, TrendingUp, Search, X } from "lucide-react";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { setLoading } from "../../redux/slices/loadingSlice";
import {
  getAllRankRewardHistory,
  getAdminMilestoneAll,
  getAdminMilestoneHistory,
  getAdminMilestoneProgressByUser,
} from "../../api/admin.api";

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

const TABS = ["Reward History", "Milestone Slabs", "Milestone History", "User Progress"];

const StatCard = ({ icon: Icon, label, value, accent, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
    className="relative overflow-hidden rounded-2xl p-5 group hover:-translate-y-1 transition-all duration-300"
    style={{ background: T.card, border: `1px solid ${T.border}`, boxShadow: "0 4px 24px rgba(0,8,20,.4)" }}
  >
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

const TH = ({ children }) => (
  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
    style={{ color: T.gold, borderBottom: `1px solid ${T.border}` }}>
    {children}
  </th>
);

const RankRewardHistory = () => {
  const dispatch = useDispatch();
  const [activeTab,        setActiveTab]        = useState(0);
  const [rewardHistory,    setRewardHistory]    = useState([]);
  const [milestoneSlabs,   setMilestoneSlabs]   = useState([]);
  const [milestoneHistory, setMilestoneHistory] = useState([]);
  const [userIdInput,      setUserIdInput]      = useState("");
  const [userProgress,     setUserProgress]     = useState(null);
  const [progressLoading,  setProgressLoading]  = useState(false);

  /* ── Fetch all 3 APIs on mount ── */
  useEffect(() => {
    const fetchAll = async () => {
      dispatch(setLoading(true));
      try {
        const [rewardRes, slabsRes, historyRes] = await Promise.all([
          getAllRankRewardHistory(),
          getAdminMilestoneAll(),
          getAdminMilestoneHistory(),
        ]);

        /* Reward History */
        if (rewardRes?.success)
          setRewardHistory(rewardRes.data?.history || []);
        else
          toast.error(rewardRes?.message || "Failed to load reward history");

        /* Milestone Slabs — /admin/milestone/all */
        if (slabsRes?.success) {
          const raw = slabsRes.data;
          const arr = Array.isArray(raw)
            ? raw
            : Array.isArray(raw?.slabs)      ? raw.slabs
            : Array.isArray(raw?.milestones) ? raw.milestones
            : Array.isArray(raw?.data)       ? raw.data
            : [];
          setMilestoneSlabs(arr);
        } else {
          toast.error(slabsRes?.message || "Failed to load milestone slabs");
        }

        /* Milestone History — /admin/milestone/history */
        if (historyRes?.success) {
          const raw = historyRes.data;
          const arr = Array.isArray(raw)
            ? raw
            : Array.isArray(raw?.history) ? raw.history
            : Array.isArray(raw?.records) ? raw.records
            : Array.isArray(raw?.data)    ? raw.data
            : [];
          setMilestoneHistory(arr);
        } else {
          toast.error(historyRes?.message || "Failed to load milestone history");
        }

      } catch {
        toast.error("Failed to load data");
      } finally {
        dispatch(setLoading(false));
      }
    };
    fetchAll();
  }, [dispatch]);

  /* ── User progress lookup — /admin/milestone/progress/:userId ── */
  const handleFetchUserProgress = async () => {
    if (!userIdInput.trim()) return toast.error("Enter a User ID");
    setProgressLoading(true);
    setUserProgress(null);
    try {
      const res = await getAdminMilestoneProgressByUser(userIdInput.trim());
      if (res?.success) setUserProgress(res.data);
      else toast.error(res?.message || "User not found");
    } catch {
      toast.error("Failed to fetch user progress");
    } finally {
      setProgressLoading(false);
    }
  };

  /* ── Stats ── */
  const totalReward          = useMemo(() => rewardHistory.reduce((s, i) => s + (i.amount || 0), 0), [rewardHistory]);
  const totalMilestoneEarned = useMemo(() => milestoneHistory.reduce((s, i) => s + (i.amount || 0), 0), [milestoneHistory]);

  const tableStyle = {
    background: T.card,
    border: `1px solid ${T.border}`,
    borderRadius: "1rem",
    overflow: "hidden",
  };
  const rowStyle = { borderBottom: `1px solid rgba(212,175,55,.08)` };
  const rowHover = "hover:bg-[rgba(212,175,55,.04)] transition-colors";

  /* ── Reward History columns ── */
  const rewardColumns = [
    { header: "S/N",    accessor: "_id",           cell: (_, i)  => <span style={{ color: T.white }}>{i + 1}</span> },
    { header: "Txn ID", accessor: "id",            cell: (row)   => <span style={{ color: T.white }}>{row?.id || "—"}</span> },
    { header: "User",   accessor: "user.username", cell: (row)   => <span style={{ color: T.white }}>{row?.user?.username || "—"}</span> },
    { header: "Amount", accessor: "amount",        cell: (row)   => <span style={{ color: T.goldBr }} className="font-bold">$ {Number(row?.amount || 0).toFixed(2)}</span> },
    { header: "Type",   accessor: "type",          cell: (row)   => <span style={{ color: T.cyan }}>{row?.type || "—"}</span> },
    {
      header: "Status", accessor: "status",
      cell: (row) => (
        <span style={{ color: row?.status === "Completed" || row?.status === "COMPLETED" ? T.cyan : T.goldBr }}>
          {row?.status || "—"}
        </span>
      ),
    },
    { header: "Date",   accessor: "createdAt",     cell: (row)   => <span style={{ color: T.white }}>{row?.createdAt ? new Date(row.createdAt).toLocaleDateString() : "N/A"}</span> },
  ];

  /* ── Milestone History columns ── */
  const milestoneHistoryColumns = [
    { header: "S/N",       accessor: "_id",           cell: (_, i) => <span style={{ color: T.white }}>{i + 1}</span> },
    { header: "User",      accessor: "user.username", cell: (row)  => <span style={{ color: T.white }}>{row?.user?.username || "—"}</span> },
    {
      header: "Milestone", accessor: "milestoneName",
      cell: (row) => (
        <span style={{ color: T.goldBr }} className="font-semibold">
          {row?.milestoneName || row?.milestone?.name || `Milestone ${row?.milestoneLevel || "N/A"}`}
        </span>
      ),
    },
    {
      header: "Type", accessor: "type",
      cell: (row) => (
        <span className="px-2 py-0.5 rounded-full text-xs font-semibold"
          style={{
            background: row?.type === "INCENTIVE" ? "rgba(212,175,55,.12)" : "rgba(0,191,255,.1)",
            color:      row?.type === "INCENTIVE" ? T.goldBr : T.cyan,
            border:     `1px solid ${row?.type === "INCENTIVE" ? "rgba(212,175,55,.3)" : "rgba(0,191,255,.25)"}`,
          }}>
          {row?.type || "INCENTIVE"}
        </span>
      ),
    },
    { header: "Amount", accessor: "amount", cell: (row) => <span style={{ color: T.goldBr }} className="font-bold">$ {Number(row?.amount || 0).toFixed(2)}</span> },
    {
      header: "Status", accessor: "status",
      cell: (row) => (
        <span style={{ color: row?.status === "COMPLETED" || row?.status === "Completed" ? T.cyan : T.goldBr }}>
          {row?.status || "—"}
        </span>
      ),
    },
    { header: "Date", accessor: "createdAt", cell: (row) => <span style={{ color: T.white }}>{row?.createdAt ? new Date(row.createdAt).toLocaleDateString() : "N/A"}</span> },
  ];

  return (
    <div className="space-y-6 mt-5">

      {/* ── Page Header ── */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl p-6"
        style={{ background: T.card, border: `1px solid ${T.borderHi}`, boxShadow: "0 8px 32px rgba(212,175,55,.1)" }}>
        <AccentLine />
        <div className="relative flex items-center gap-4">
          <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: `linear-gradient(135deg,${T.gold},${T.goldBr})`, border: `1px solid ${T.borderHi}` }}>
            <Trophy className="w-7 h-7" style={{ color: T.bg }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: T.white }}>Growth Milestone Incentive</h1>
            <p className="text-sm mt-0.5" style={{ color: T.whiteDim }}>
              Manage reward history, milestone slabs, history and user progress.
            </p>
          </div>
        </div>
      </motion.div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Trophy}     label="Total Reward Paid"      value={`$ ${totalReward.toFixed(2)}`}          accent={T.gold}   delay={0}    />
        <StatCard icon={TrendingUp} label="Total Milestone Earned" value={`$ ${totalMilestoneEarned.toFixed(2)}`} accent={T.cyan}   delay={0.08} />
        <StatCard icon={Users}      label="Reward Records"         value={rewardHistory.length}                   accent={T.goldBr} delay={0.16} />
        <StatCard icon={Trophy}     label="Milestone Records"      value={milestoneHistory.length}                accent={T.cyan}   delay={0.24} />
      </div>

      {/* ── Tabs ── */}
      <div className="flex flex-wrap gap-1" style={{ borderBottom: `1px solid ${T.border}` }}>
        {TABS.map((tab, i) => (
          <button key={tab} onClick={() => setActiveTab(i)}
            className="px-5 py-3 text-sm font-semibold rounded-t-lg transition-all"
            style={activeTab === i
              ? { background: "rgba(212,175,55,.1)", color: T.goldBr, borderBottom: `2px solid ${T.gold}` }
              : { color: T.whiteDim }}>
            {tab}
          </button>
        ))}
      </div>

      {/* ── Tab 0: Reward History ── */}
      {activeTab === 0 && (
        <DataTable
          title="Rank Reward History"
          columns={rewardColumns}
          data={rewardHistory}
          pageSize={10}
        />
      )}

      {/* ── Tab 1: Milestone Slabs (getAdminMilestoneAll) ── */}
      {activeTab === 1 && (
        <div className="overflow-x-auto" style={tableStyle}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "rgba(212,175,55,.04)" }}>
                {["S/N", "Slab No", "Capital Members Required", "Incentive ($)", "Salary ($)", "Salary Months", "Status"].map((h) => (
                  <TH key={h}>{h}</TH>
                ))}
              </tr>
            </thead>
            <tbody>
              {milestoneSlabs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12" style={{ color: T.whiteDim }}>
                    No milestone slabs found.
                  </td>
                </tr>
              ) : milestoneSlabs.map((slab, i) => (
                <tr key={slab._id || i} className={rowHover} style={rowStyle}>
                  <td className="px-4 py-3" style={{ color: T.white }}>{i + 1}</td>
                  <td className="px-4 py-3 font-bold" style={{ color: T.goldBr }}>{slab.sno ?? slab.slabNo ?? i + 1}</td>
                  <td className="px-4 py-3" style={{ color: T.white }}>{slab.totalCapitalMembers ?? slab.membersRequired ?? "—"}</td>
                  <td className="px-4 py-3 font-bold" style={{ color: T.goldBr }}>$ {Number(slab.incentive || 0).toFixed(2)}</td>
                  <td className="px-4 py-3" style={{ color: T.cyan }}>$ {Number(slab.salary || 0).toFixed(2)}</td>
                  <td className="px-4 py-3" style={{ color: T.white }}>{slab.salaryMonths ?? 0}</td>
                  <td className="px-4 py-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                      style={slab.isActive !== false
                        ? { background: "rgba(0,191,255,.1)",  color: T.cyan,    border: `1px solid rgba(0,191,255,.25)` }
                        : { background: "rgba(239,68,68,.1)",  color: "#f87171", border: "1px solid rgba(239,68,68,.25)" }}>
                      {slab.isActive !== false ? "Active" : "Inactive"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Tab 2: Milestone History (getAdminMilestoneHistory) ── */}
      {activeTab === 2 && (
        <DataTable
          title="Milestone History"
          columns={milestoneHistoryColumns}
          data={milestoneHistory}
          pageSize={10}
        />
      )}

      {/* ── Tab 3: User Progress (getAdminMilestoneProgressByUser) ── */}
      {activeTab === 3 && (
        <div className="space-y-5">
          {/* Search */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-2xl p-5"
            style={{ background: T.card, border: `1px solid ${T.border}` }}>
            <AccentLine />
            <div className="relative">
              <h3 className="font-bold text-base mb-1" style={{ color: T.white }}>
                Check User Milestone Progress
              </h3>
              <p className="text-xs mb-4" style={{ color: T.whiteDim }}>
                Enter a User ID to fetch their milestone progress via <code style={{ color: T.cyan }}>/admin/milestone/progress/:userId</code>
              </p>
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: T.gold }} />
                  <input
                    value={userIdInput}
                    onChange={(e) => setUserIdInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleFetchUserProgress()}
                    placeholder="Enter User ID..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm focus:outline-none"
                    style={{ background: "rgba(255,255,255,.04)", border: `1px solid ${T.border}`, color: T.white }}
                  />
                </div>
                <button
                  onClick={handleFetchUserProgress}
                  disabled={progressLoading}
                  className="px-6 py-2.5 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5 disabled:opacity-50"
                  style={{ background: `linear-gradient(135deg,${T.gold},${T.goldBr})`, color: T.bg }}>
                  {progressLoading ? "Loading..." : "Fetch"}
                </button>
                {userProgress && (
                  <button
                    onClick={() => { setUserProgress(null); setUserIdInput(""); }}
                    className="p-2.5 rounded-xl transition-all hover:-translate-y-0.5"
                    style={{ background: "rgba(255,255,255,.05)", border: `1px solid ${T.border}`, color: T.white }}>
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Progress Result */}
          {userProgress && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              className="space-y-4">

              {/* Summary stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { k: "Capital Members",  v: userProgress.capitalMemberCount ?? 0,                                    c: T.white  },
                  { k: "Total Incentive",  v: `$ ${Number(userProgress.totalIncentiveEarned || 0).toFixed(2)}`,        c: T.goldBr },
                  { k: "Total Salary",     v: `$ ${Number(userProgress.totalSalaryEarned    || 0).toFixed(2)}`,        c: T.cyan   },
                  { k: "Current Slab",     v: userProgress.currentSlab?.sno ?? "None",                                 c: T.goldBr },
                ].map(({ k, v, c }) => (
                  <div key={k} className="relative overflow-hidden rounded-xl p-4"
                    style={{ background: T.card, border: `1px solid ${T.border}` }}>
                    <AccentLine />
                    <p className="text-xs mb-1" style={{ color: T.whiteDim }}>{k}</p>
                    <p className="font-bold text-lg" style={{ color: c }}>{v}</p>
                  </div>
                ))}
              </div>

              {/* Next slab */}
              {userProgress.nextSlab && (
                <div className="relative overflow-hidden rounded-2xl p-5"
                  style={{ background: T.card, border: `1px solid ${T.borderHi}` }}>
                  <AccentLine />
                  <div className="relative">
                    <p className="text-xs font-semibold mb-3" style={{ color: T.gold }}>Next Milestone Target</p>
                    <div className="grid sm:grid-cols-3 gap-4 text-sm">
                      {[
                        { k: "Slab No",          v: userProgress.nextSlab.sno },
                        { k: "Members Required", v: userProgress.nextSlab.totalCapitalMembers },
                        { k: "Members Needed",   v: userProgress.nextSlab.membersNeeded },
                        { k: "Incentive",        v: `$ ${Number(userProgress.nextSlab.incentive || 0).toFixed(2)}` },
                        { k: "Salary",           v: `$ ${Number(userProgress.nextSlab.salary || 0).toFixed(2)}` },
                        { k: "Salary Months",    v: userProgress.nextSlab.salaryMonths ?? 0 },
                      ].map(({ k, v }) => (
                        <div key={k} className="flex justify-between py-2"
                          style={{ borderBottom: `1px solid ${T.border}` }}>
                          <span style={{ color: T.whiteDim }}>{k}:</span>
                          <span className="font-semibold" style={{ color: T.white }}>{v}</span>
                        </div>
                      ))}
                    </div>
                    {/* Progress bar */}
                    {userProgress.nextSlab.totalCapitalMembers > 0 && (
                      <div className="mt-4">
                        <div className="flex justify-between text-xs mb-1.5">
                          <span style={{ color: T.whiteDim }}>Progress</span>
                          <span style={{ color: T.white }}>
                            {userProgress.capitalMemberCount ?? 0} / {userProgress.nextSlab.totalCapitalMembers}
                          </span>
                        </div>
                        <div className="w-full h-2.5 rounded-full overflow-hidden"
                          style={{ background: "rgba(255,255,255,.06)" }}>
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(100, ((userProgress.capitalMemberCount ?? 0) / userProgress.nextSlab.totalCapitalMembers) * 100)}%` }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            className="h-full rounded-full"
                            style={{ background: `linear-gradient(90deg,${T.gold},${T.goldBr})` }}
                          />
                        </div>
                        <p className="text-xs mt-1" style={{ color: T.whiteDim }}>
                          {Math.round(((userProgress.capitalMemberCount ?? 0) / userProgress.nextSlab.totalCapitalMembers) * 100)}% Complete
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* All slabs progress */}
              {userProgress.slabs?.length > 0 && (
                <div className="overflow-x-auto" style={tableStyle}>
                  <table className="w-full text-sm">
                    <thead>
                      <tr style={{ background: "rgba(212,175,55,.04)" }}>
                        {["Slab", "Members Required", "Incentive", "Salary", "Status"].map((h) => <TH key={h}>{h}</TH>)}
                      </tr>
                    </thead>
                    <tbody>
                      {userProgress.slabs.map((slab, i) => (
                        <tr key={i} className={rowHover} style={rowStyle}>
                          <td className="px-4 py-3 font-bold" style={{ color: T.goldBr }}>{slab.sno ?? i + 1}</td>
                          <td className="px-4 py-3" style={{ color: T.white }}>{slab.totalCapitalMembers}</td>
                          <td className="px-4 py-3 font-bold" style={{ color: T.goldBr }}>$ {Number(slab.incentive || 0).toFixed(2)}</td>
                          <td className="px-4 py-3" style={{ color: T.cyan }}>$ {Number(slab.salary || 0).toFixed(2)}</td>
                          <td className="px-4 py-3">
                            <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                              style={slab.isAchieved || slab.status === "COMPLETED"
                                ? { background: "rgba(0,191,255,.1)",  color: T.cyan,    border: `1px solid rgba(0,191,255,.25)` }
                                : { background: "rgba(255,255,255,.05)", color: T.whiteDim, border: `1px solid rgba(255,255,255,.1)` }}>
                              {slab.isAchieved || slab.status === "COMPLETED" ? "Achieved" : "Locked"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </motion.div>
          )}

          {/* Empty state */}
          {!userProgress && !progressLoading && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Search className="w-14 h-14 mb-4" style={{ color: T.gold, opacity: 0.3 }} />
              <p className="font-semibold" style={{ color: T.white }}>Enter a User ID to view progress</p>
              <p className="text-sm mt-1" style={{ color: T.whiteDim }}>
                Fetch milestone progress for any user by their ID.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RankRewardHistory;
