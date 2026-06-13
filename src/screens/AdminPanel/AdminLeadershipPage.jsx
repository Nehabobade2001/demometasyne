import React, { useEffect, useState, useCallback } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { Trophy, Clock, CheckCircle, XCircle, Search, ChevronLeft, ChevronRight, Eye, X } from "lucide-react";
import { setLoading } from "../../redux/slices/loadingSlice";
import { getAdminLeadershipRequests, adminLeadershipApproveReject, getAdminLeadershipAllUsers, getAdminLeadershipByUser } from "../../api/admin.api";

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

const STATUS_TABS  = ["ALL", "PENDING", "APPROVED", "REJECTED"];
const TABS_LABELS  = [...STATUS_TABS, "All Users"];

const statusMap = {
  PENDING:  { bg: "rgba(212,175,55,.12)", color: T.goldBr, border: "rgba(212,175,55,.3)",  icon: <Clock className="w-3 h-3" /> },
  APPROVED: { bg: "rgba(0,191,255,.1)",   color: T.cyan,   border: "rgba(0,191,255,.25)", icon: <CheckCircle className="w-3 h-3" /> },
  REJECTED: { bg: "rgba(239,68,68,.1)",   color: "#f87171",border: "rgba(239,68,68,.25)", icon: <XCircle className="w-3 h-3" /> },
};
const StatusBadge = ({ status }) => {
  const s = statusMap[status] || statusMap.PENDING;
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}` }}>
      {s.icon} {status}
    </span>
  );
};

const Pagination = ({ page, totalPages, onPrev, onNext }) => (
  <div className="flex items-center justify-between mt-4">
    <p className="text-sm" style={{ color: T.whiteDim }}>Page {page} of {totalPages || 1}</p>
    <div className="flex gap-2">
      {[{ icon: ChevronLeft, fn: onPrev, dis: page <= 1 }, { icon: ChevronRight, fn: onNext, dis: page >= (totalPages || 1) }].map(({ icon: Icon, fn, dis }, i) => (
        <button key={i} onClick={fn} disabled={dis}
          className="p-2 rounded-lg transition-colors disabled:opacity-30"
          style={{ background: "rgba(212,175,55,.1)", border: `1px solid ${T.border}`, color: T.white }}>
          <Icon className="w-4 h-4" />
        </button>
      ))}
    </div>
  </div>
);

/* shared th style */
const TH = ({ children }) => (
  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
    style={{ color: T.gold, borderBottom: `1px solid ${T.border}` }}>
    {children}
  </th>
);

const AdminLeadershipPage = () => {
  const dispatch = useDispatch();
  const [activeTab,       setActiveTab]       = useState(0);
  const [requests,        setRequests]        = useState([]);
  const [allUsers,        setAllUsers]        = useState([]);
  const [page,            setPage]            = useState(1);
  const [totalPages,      setTotalPages]      = useState(1);
  const [usersPage,       setUsersPage]       = useState(1);
  const [usersTotalPages, setUsersTotalPages] = useState(1);
  const [search,          setSearch]          = useState("");
  const [actionModal,     setActionModal]     = useState(null);
  const [adminNote,       setAdminNote]       = useState("");
  const [userDetailModal, setUserDetailModal] = useState(null);
  const [userDetailLoading, setUserDetailLoading] = useState(false);
  const LIMIT = 20;

  const fetchRequests = useCallback(async (status, pg) => {
    dispatch(setLoading(true));
    try {
      const res = await getAdminLeadershipRequests(status, pg, LIMIT);
      if (res?.success) { setRequests(res.data?.records || res.data || []); setTotalPages(res.data?.totalPages || 1); }
      else { toast.error(res?.message || "Failed to load requests"); setRequests([]); }
    } catch { toast.error("Failed to load leadership requests"); }
    finally { dispatch(setLoading(false)); }
  }, [dispatch]);

  const fetchAllUsers = useCallback(async (pg) => {
    dispatch(setLoading(true));
    try {
      const res = await getAdminLeadershipAllUsers(pg, LIMIT);
      if (res?.success) { setAllUsers(res.data?.users || res.data || []); setUsersTotalPages(res.data?.totalPages || 1); }
      else { toast.error(res?.message || "Failed to load users"); setAllUsers([]); }
    } catch { toast.error("Failed to load leadership users"); }
    finally { dispatch(setLoading(false)); }
  }, [dispatch]);

  useEffect(() => {
    activeTab < 4 ? fetchRequests(STATUS_TABS[activeTab], page) : fetchAllUsers(usersPage);
  }, [activeTab, page, usersPage, fetchRequests, fetchAllUsers]);

  const handleViewUser = async (userId) => {
    setUserDetailLoading(true);
    try {
      const res = await getAdminLeadershipByUser(userId);
      if (res?.success) setUserDetailModal(res.data);
      else toast.error(res?.message || "Failed to fetch user details");
    } catch { toast.error("Something went wrong"); }
    finally { setUserDetailLoading(false); }
  };

  const handleAction = async () => {    if (!actionModal) return;
    dispatch(setLoading(true));
    try {
      const res = await adminLeadershipApproveReject({
        recordId: actionModal.record._id || actionModal.record.id,
        action: actionModal.action,
        adminNote: adminNote.trim() || undefined,
      });
      if (res?.success) {
        Swal.fire({ icon: "success", text: res.message || "Action completed", toast: true, position: "top-end", showConfirmButton: false, timer: 3000, timerProgressBar: true });
        setActionModal(null); setAdminNote("");
        fetchRequests(STATUS_TABS[activeTab], page);
      } else toast.error(res?.message || "Action failed");
    } catch { toast.error("Something went wrong"); }
    finally { dispatch(setLoading(false)); }
  };

  const s = search.toLowerCase();
  const filteredRequests = requests.filter((r) => !s || r?.user?.username?.toLowerCase().includes(s) || r?.rankName?.toLowerCase().includes(s) || r?.status?.toLowerCase().includes(s));
  const filteredUsers    = allUsers.filter((u)  => !s || u?.username?.toLowerCase().includes(s) || u?.email?.toLowerCase().includes(s));

  const tableStyle = { background: T.card, border: `1px solid ${T.border}`, borderRadius: "1rem", overflow: "hidden" };
  const rowHover   = "hover:bg-[rgba(212,175,55,.04)] transition-colors";

  return (
    <div className="space-y-6 mt-5">
      {/* Header */}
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
            <h1 className="text-2xl font-bold" style={{ color: T.white }}>Leadership Management</h1>
            <p className="text-sm mt-0.5" style={{ color: T.whiteDim }}>Review and manage leadership rank requests.</p>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1" style={{ borderBottom: `1px solid ${T.border}` }}>
        {TABS_LABELS.map((tab, i) => (
          <button key={tab} onClick={() => { setActiveTab(i); setPage(1); setUsersPage(1); setSearch(""); }}
            className="px-5 py-3 text-sm font-semibold rounded-t-lg transition-all"
            style={activeTab === i
              ? { background: "rgba(212,175,55,.1)", color: T.goldBr, borderBottom: `2px solid ${T.gold}` }
              : { color: T.whiteDim }}>
            {tab}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: T.gold }} />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm focus:outline-none"
          style={{ background: "rgba(255,255,255,.04)", border: `1px solid ${T.border}`, color: T.white }} />
      </div>

      {/* Requests table */}
      {activeTab < 4 && (
        <>
          <div className="overflow-x-auto" style={tableStyle}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "rgba(212,175,55,.04)" }}>
                  {["S/N", "User", "Rank", "Status", "Admin Note", "Date", "Actions"].map((h) => <TH key={h}>{h}</TH>)}
                </tr>
              </thead>
              <tbody>
                {filteredRequests.length === 0 ? (
                  <tr><td colSpan={7} className="text-center py-12" style={{ color: T.whiteDim }}>No records found.</td></tr>
                ) : filteredRequests.map((row, i) => (
                  <tr key={row._id || i} className={rowHover} style={{ borderBottom: `1px solid rgba(212,175,55,.08)` }}>
                    <td className="px-4 py-3" style={{ color: T.white }}>{(page - 1) * LIMIT + i + 1}</td>
                    <td className="px-4 py-3 font-medium" style={{ color: T.white }}>{row?.user?.username || row?.userId || "—"}</td>
                    <td className="px-4 py-3" style={{ color: T.goldBr }}>{row?.rankName || row?.rank?.name || "—"}</td>
                    <td className="px-4 py-3"><StatusBadge status={row?.status} /></td>
                    <td className="px-4 py-3 max-w-[180px] truncate" style={{ color: T.whiteDim }}>{row?.adminNote || "—"}</td>
                    <td className="px-4 py-3 whitespace-nowrap" style={{ color: T.white }}>{row?.createdAt ? new Date(row.createdAt).toLocaleDateString() : "N/A"}</td>
                    <td className="px-4 py-3">
                      {row?.status === "PENDING" ? (
                        <div className="flex gap-2">
                          <button onClick={() => { setActionModal({ record: row, action: "APPROVED" }); setAdminNote(""); }}
                            className="px-3 py-1.5 text-xs rounded-lg font-semibold transition-all hover:-translate-y-0.5"
                            style={{ background: "rgba(0,191,255,.15)", color: T.cyan, border: `1px solid rgba(0,191,255,.3)` }}>
                            Approve
                          </button>
                          <button onClick={() => { setActionModal({ record: row, action: "REJECTED" }); setAdminNote(""); }}
                            className="px-3 py-1.5 text-xs rounded-lg font-semibold transition-all hover:-translate-y-0.5"
                            style={{ background: "rgba(239,68,68,.12)", color: "#f87171", border: "1px solid rgba(239,68,68,.25)" }}>
                            Reject
                          </button>
                        </div>
                      ) : <span style={{ color: T.whiteDim }}>—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={page} totalPages={totalPages} onPrev={() => setPage((p) => p - 1)} onNext={() => setPage((p) => p + 1)} />
        </>
      )}

      {/* All Users table */}
      {activeTab === 4 && (
        <>
          <div className="overflow-x-auto" style={tableStyle}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "rgba(212,175,55,.04)" }}>
                  {["S/N", "Username", "Email", "Current Rank", "Total Business", "Status", "Joined", "Action"].map((h) => <TH key={h}>{h}</TH>)}
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr><td colSpan={7} className="text-center py-12" style={{ color: T.whiteDim }}>No users found.</td></tr>
                ) : filteredUsers.map((user, i) => (
                  <tr key={user._id || i} className={rowHover} style={{ borderBottom: `1px solid rgba(212,175,55,.08)` }}>
                    <td className="px-4 py-3" style={{ color: T.white }}>{(usersPage - 1) * LIMIT + i + 1}</td>
                    <td className="px-4 py-3 font-medium" style={{ color: T.white }}>{user?.username || "—"}</td>
                    <td className="px-4 py-3" style={{ color: T.whiteDim }}>{user?.email || "—"}</td>
                    <td className="px-4 py-3 font-semibold" style={{ color: T.goldBr }}>{user?.currentRank?.name || user?.rankName || "None"}</td>
                    <td className="px-4 py-3 font-semibold" style={{ color: T.cyan }}>${Number(user?.totalBusiness || 0).toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                        style={user?.isActive
                          ? { background: "rgba(0,191,255,.1)", color: T.cyan, border: `1px solid rgba(0,191,255,.25)` }
                          : { background: "rgba(239,68,68,.1)", color: "#f87171", border: "1px solid rgba(239,68,68,.25)" }}>
                        {user?.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap" style={{ color: T.white }}>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleViewUser(user._id || user.id)}
                        disabled={userDetailLoading}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:-translate-y-0.5 disabled:opacity-50"
                        style={{ background: "rgba(212,175,55,.12)", color: T.goldBr, border: `1px solid rgba(212,175,55,.3)` }}>
                        <Eye className="w-3.5 h-3.5" /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={usersPage} totalPages={usersTotalPages} onPrev={() => setUsersPage((p) => p - 1)} onNext={() => setUsersPage((p) => p + 1)} />
        </>
      )}

      {/* Approve / Reject Modal */}
      {actionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(2,11,30,.85)", backdropFilter: "blur(4px)" }}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="relative overflow-hidden rounded-2xl p-6 w-full max-w-md"
            style={{ background: T.card, border: `1px solid ${actionModal.action === "APPROVED" ? "rgba(0,191,255,.3)" : "rgba(239,68,68,.3)"}`, boxShadow: "0 24px 64px rgba(0,8,20,.6)" }}>
            <AccentLine />
            <div className="relative">
              <h2 className="text-xl font-bold mb-1" style={{ color: T.white }}>
                {actionModal.action === "APPROVED" ? "Approve" : "Reject"} Request
              </h2>
              <p className="text-sm mb-5" style={{ color: T.whiteDim }}>
                User: <span style={{ color: T.white, fontWeight: 600 }}>{actionModal.record?.user?.username || "—"}</span>
                &nbsp;·&nbsp;
                Rank: <span style={{ color: T.goldBr, fontWeight: 600 }}>{actionModal.record?.rankName || "—"}</span>
              </p>
              <div className="space-y-2 mb-5">
                <label className="text-xs font-semibold" style={{ color: T.gold }}>Admin Note (optional)</label>
                <textarea value={adminNote} onChange={(e) => setAdminNote(e.target.value)} rows={3}
                  placeholder="Add a note..."
                  className="w-full p-3 rounded-xl text-sm resize-none focus:outline-none"
                  style={{ background: "rgba(255,255,255,.04)", border: `1px solid ${T.border}`, color: T.white }} />
              </div>
              <div className="flex justify-end gap-3">
                <button onClick={() => { setActionModal(null); setAdminNote(""); }}
                  className="px-4 py-2 rounded-xl text-sm font-medium transition-all hover:-translate-y-0.5"
                  style={{ background: "rgba(255,255,255,.06)", border: `1px solid ${T.border}`, color: T.white }}>
                  Cancel
                </button>
                <button onClick={handleAction}
                  className="px-5 py-2 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5"
                  style={actionModal.action === "APPROVED"
                    ? { background: "rgba(0,191,255,.15)", color: T.cyan, border: `1px solid rgba(0,191,255,.35)` }
                    : { background: "rgba(239,68,68,.15)", color: "#f87171", border: "1px solid rgba(239,68,68,.35)" }}>
                  Confirm {actionModal.action === "APPROVED" ? "Approve" : "Reject"}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      {/* User Detail Modal */}
      {userDetailModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(2,11,30,.88)", backdropFilter: "blur(6px)" }}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="relative overflow-hidden rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            style={{ background: T.card, border: `1px solid ${T.borderHi}`, boxShadow: "0 24px 64px rgba(0,8,20,.7)" }}>
            <AccentLine />
            <div className="relative p-6">
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: `linear-gradient(135deg,${T.gold},${T.goldBr})`, border: `1px solid ${T.borderHi}` }}>
                    <Trophy className="w-5 h-5" style={{ color: T.bg }} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold" style={{ color: T.white }}>
                      {userDetailModal?.user?.username || userDetailModal?.username || "User"}
                    </h2>
                    <p className="text-xs mt-0.5" style={{ color: T.whiteDim }}>Leadership Progress Details</p>
                  </div>
                </div>
                <button onClick={() => setUserDetailModal(null)}
                  className="p-2 rounded-lg transition-all hover:-translate-y-0.5"
                  style={{ background: "rgba(255,255,255,.06)", border: `1px solid ${T.border}`, color: T.white }}>
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Current Rank */}
              <div className="rounded-xl p-4 mb-4" style={{ background: "rgba(212,175,55,.06)", border: `1px solid ${T.border}` }}>
                <p className="text-xs font-semibold mb-1" style={{ color: T.gold }}>Current Rank</p>
                <p className="text-lg font-bold" style={{ color: T.goldBr }}>
                  {userDetailModal?.currentRank?.label || userDetailModal?.currentRank?.name || "None"}
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
                {[
                  { k: "Total Members",   v: userDetailModal?.stats?.total ?? userDetailModal?.capitalMemberCount ?? 0 },
                  { k: "Plan A Count",    v: userDetailModal?.stats?.planACount ?? 0 },
                  { k: "Plan B Count",    v: userDetailModal?.stats?.planBCount ?? 0 },
                  { k: "Plan A %",        v: `${userDetailModal?.stats?.planAPercent ?? 0}%` },
                  { k: "Plan B %",        v: `${userDetailModal?.stats?.planBPercent ?? 0}%` },
                  { k: "Ratio Valid",     v: userDetailModal?.ratioValid ? "Yes ✓" : "No ✗", hi: userDetailModal?.ratioValid },
                ].map(({ k, v, hi }) => (
                  <div key={k} className="rounded-xl p-3" style={{ background: "rgba(255,255,255,.03)", border: `1px solid ${T.border}` }}>
                    <p className="text-xs mb-1" style={{ color: T.whiteDim }}>{k}</p>
                    <p className="font-bold" style={{ color: hi !== undefined ? (hi ? T.cyan : "#f87171") : T.white }}>{v}</p>
                  </div>
                ))}
              </div>

              {/* Ranks Progress */}
              {userDetailModal?.ranks?.length > 0 && (
                <div>
                  <p className="text-xs font-semibold mb-3" style={{ color: T.gold }}>Rank Progress</p>
                  <div className="space-y-2">
                    {userDetailModal.ranks.map((rank, i) => {
                      const isApproved = rank.eligibilityStatus === "APPROVED";
                      const isPending  = rank.eligibilityStatus === "PENDING";
                      return (
                        <div key={i} className="flex items-center justify-between rounded-xl px-4 py-3"
                          style={{ background: "rgba(255,255,255,.03)", border: `1px solid ${isApproved ? T.borderHi : T.border}` }}>
                          <div>
                            <p className="font-semibold text-sm" style={{ color: isApproved ? T.goldBr : T.white }}>{rank.label}</p>
                            <p className="text-xs mt-0.5" style={{ color: T.whiteDim }}>{rank.capitalMembersRequired} members required</p>
                          </div>
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                            style={isApproved
                              ? { background: "rgba(0,191,255,.1)",   color: T.cyan,    border: `1px solid rgba(0,191,255,.25)` }
                              : isPending
                              ? { background: "rgba(212,175,55,.12)", color: T.goldBr,  border: `1px solid rgba(212,175,55,.3)` }
                              : { background: "rgba(255,255,255,.05)",color: T.whiteDim,border: `1px solid rgba(255,255,255,.1)` }}>
                            {rank.eligibilityStatus || "LOCKED"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminLeadershipPage;
