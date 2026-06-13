import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { setLoading } from "../../redux/slices/loadingSlice";
import { getAllTeam } from "../../api/user.api";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { motion } from "framer-motion";
import { Users } from "lucide-react";
import { RiGroupFill, RiUserFollowFill, RiUserUnfollowFill, RiTeamFill } from "react-icons/ri";

const MS = {
  card: "linear-gradient(145deg, #0a1f3a 0%, #061325 50%, #020B1E 100%)",
  border: "rgba(212,175,55,.22)",
  gold: "#D4AF37",
  goldBr: "#F4C542",
  cyan: "#00BFFF",
  text: "#F0EAD8",
  muted: "rgba(240,234,216,.5)",
  hairline: "linear-gradient(90deg, transparent, #D4AF37 40%, #00BFFF 60%, transparent)",
};

const StatCard = ({ label, value, color, bg, border, icon: Icon }) => (
  <div className="rounded-xl p-4 flex items-center gap-3"
    style={{ background: bg, border: `1px solid ${border}` }}>
    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
      style={{ background: `${bg}`, border: `1px solid ${border}` }}>
      <Icon size={20} style={{ color }} />
    </div>
    <div>
      <p className="text-2xl font-black" style={{ color }}>{value}</p>
      <p className="text-xs" style={{ color: MS.muted }}>{label}</p>
    </div>
  </div>
);

const TeamSection = ({ title, members, accent }) => (
  <div className="rounded-xl overflow-hidden"
    style={{ background: MS.card, border: `1px solid ${accent}30`, boxShadow: "0 4px 20px rgba(0,8,20,.4)" }}>
    <div style={{ height: 2, background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />
    <div className="p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-base" style={{ color: MS.text }}>{title}</h3>
        <span className="text-xs px-2.5 py-1 rounded-full font-semibold"
          style={{ background: `${accent}15`, border: `1px solid ${accent}40`, color: accent }}>
          {members?.length || 0} members
        </span>
      </div>

      {!members?.length ? (
        <p className="text-sm py-4 text-center" style={{ color: MS.muted }}>No members in this team</p>
      ) : (
        <div className="space-y-2 max-h-64 overflow-y-auto hide-scrollbar">
          {members.map((m, i) => (
            <div key={m._id || i} className="flex items-center justify-between p-3 rounded-lg"
              style={{ background: "rgba(212,175,55,.04)", border: "1px solid rgba(212,175,55,.1)" }}>
              <div>
                <p className="text-sm font-semibold" style={{ color: MS.text }}>{m.username}</p>
                <p className="text-xs" style={{ color: MS.muted }}>ID: {m.id}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold" style={{ color: "#22c55e" }}>
                  ${Number(m.monthlyBusiness || 0).toFixed(2)}
                </p>
                <p className="text-xs" style={{ color: MS.muted }}>Monthly</p>
              </div>
              <span className="ml-3 text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: m.active?.isActive ? "rgba(34,197,94,.1)" : "rgba(239,68,68,.1)",
                  border: `1px solid ${m.active?.isActive ? "rgba(34,197,94,.3)" : "rgba(239,68,68,.3)"}`,
                  color: m.active?.isActive ? "#22c55e" : "#ef4444",
                }}>
                {m.active?.isActive ? "Active" : "Inactive"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);

const MyAllTeam = () => {
  const dispatch = useDispatch();
  const [teamData, setTeamData] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        dispatch(setLoading(true));
        const res = await getAllTeam();
        if (res?.success) setTeamData(res?.data);
        else { toast.error(res?.message || "Failed to fetch team data"); setTeamData(null); }
      } catch { toast.error("Failed to fetch team data"); setTeamData(null); }
      finally { dispatch(setLoading(false)); }
    };
    fetch();
  }, [dispatch]);

  const columns = [
    { header: "S/N", accessor: "_id", cell: (_, i) => <span style={{ color: MS.text }}>{i + 1}</span> },
    { header: "User ID", accessor: "id", cell: (row) => <span style={{ color: MS.text }}>{row?.id || "-"}</span> },
    { header: "Username", accessor: "username", cell: (row) => <span style={{ color: MS.text, fontWeight: 600 }}>{row?.username || "-"}</span> },
    {
      header: "Wallet", accessor: "walletAddress",
      cell: (row) => <span style={{ color: "rgba(0,191,255,.7)", fontFamily: "monospace", fontSize: ".75rem" }}>
        {row?.walletAddress ? `${row.walletAddress.slice(0, 6)}...${row.walletAddress.slice(-4)}` : "-"}
      </span>
    },
    {
      header: "Level", accessor: "level",
      cell: (row) => <span style={{ color: MS.goldBr, fontWeight: 700, background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.25)", padding: "2px 10px", borderRadius: 999, fontSize: ".75rem" }}>
        L{row?.level || 0}
      </span>
    },
    { header: "Investment", accessor: "investment", cell: (row) => <span style={{ color: "#22c55e", fontWeight: 700 }}>$ {Number(row?.investment || 0).toFixed(2)}</span> },
    {
      header: "Status", accessor: "active.isActive",
      cell: (row) => <span style={{
        color: row?.active?.isActive ? "#22c55e" : "#ef4444",
        background: row?.active?.isActive ? "rgba(34,197,94,.1)" : "rgba(239,68,68,.1)",
        border: `1px solid ${row?.active?.isActive ? "rgba(34,197,94,.3)" : "rgba(239,68,68,.3)"}`,
        padding: "2px 10px", borderRadius: 999, fontSize: ".75rem", fontWeight: 600,
      }}>{row?.active?.isActive ? "Active" : "Inactive"}</span>
    },
    { header: "Joined", accessor: "createdAt", cell: (row) => <span style={{ color: MS.muted, fontSize: ".78rem" }}>{row?.createdAt ? new Date(row.createdAt).toLocaleDateString() : "-"}</span> },
  ];

  const teamSections = [
    { key: "teamA", title: "Team A", accent: "#00BFFF" },
    { key: "teamB", title: "Team B", accent: "#D4AF37" },
    { key: "teamC", title: "Team C", accent: "#22c55e" },
    { key: "teamD", title: "Team D", accent: "#a78bfa" },
    { key: "teamE", title: "Team E", accent: "#fb923c" },
  ];

  return (
    <div className="space-y-5 py-4">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <RiGroupFill size={24} style={{ color: "#D4AF37" }} />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" style={{ color: "#F0EAD8" }}>All Downline</h1>
          <p className="text-sm" style={{ color: "rgba(240,234,216,.5)" }}>Complete team — direct + indirect referrals</p>
        </div>
      </div>

      {teamData ? (
        <>
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard label="Total Members" value={teamData.stats?.totalTeamUsers || 0} color="#D4AF37" bg="rgba(212,175,55,.08)" border="rgba(212,175,55,.2)" icon={RiTeamFill} />
            <StatCard label="Active" value={teamData.stats?.totalActive || 0} color="#22c55e" bg="rgba(34,197,94,.08)" border="rgba(34,197,94,.2)" icon={RiUserFollowFill} />
            <StatCard label="Inactive" value={teamData.stats?.totalInactive || 0} color="#ef4444" bg="rgba(239,68,68,.08)" border="rgba(239,68,68,.2)" icon={RiUserUnfollowFill} />
            <StatCard label="Direct Referrals" value={teamData.stats?.directReferrals || 0} color="#00BFFF" bg="rgba(0,191,255,.08)" border="rgba(0,191,255,.2)" icon={RiGroupFill} />
          </div>

          {/* All members table */}
          <div className="rounded-xl overflow-hidden"
            style={{ background: MS.card, border: `1px solid ${MS.border}`, boxShadow: "0 4px 24px rgba(0,8,20,.5)" }}>
            <div style={{ height: 2, background: MS.hairline }} />
            <div className="p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-4">
                <RiTeamFill size={16} style={{ color: MS.gold }} />
                <h2 className="font-bold text-base" style={{ color: MS.text }}>All Team Members</h2>
                <span className="ml-auto text-xs px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.25)", color: MS.gold }}>
                  {teamData.allTeamMembers?.length || 0} total
                </span>
              </div>
              <DataTable columns={columns} data={teamData.allTeamMembers || []} pageSize={10} />
            </div>
          </div>

          {/* Team categorization */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span style={{ width: 3, height: 20, borderRadius: 2, background: "linear-gradient(180deg,#D4AF37,#00BFFF)", display: "block" }} />
              <h2 className="font-bold text-lg" style={{ color: MS.text }}>Team Categorization</h2>
              <span className="text-sm" style={{ color: MS.muted }}>Based on monthly business</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {teamSections.map((s) => (
                <TeamSection key={s.key} title={s.title} members={teamData[s.key] || []} accent={s.accent} />
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-16 rounded-xl"
          style={{ background: "linear-gradient(145deg,#061325,#020B1E)", border: "1px solid rgba(212,175,55,.15)" }}>
          <Users size={40} className="mx-auto mb-3" style={{ color: "rgba(212,175,55,.25)" }} />
          <p className="font-semibold" style={{ color: "rgba(212,175,55,.5)" }}>No team data available</p>
        </div>
      )}
    </div>
  );
};

export default MyAllTeam;
