import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setLoading } from "../../redux/slices/loadingSlice";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { toast } from "react-toastify";
import { getAllRaisedTickets } from "../../api/user.api";
import { RiCustomerService2Fill, RiTimeFill, RiCheckboxCircleFill, RiCloseCircleFill } from "react-icons/ri";
import { MessageSquare } from "lucide-react";

const G = "#D4AF37", GB = "#F4C542", C = "#00BFFF";

const RaiseTicketHistory = () => {
  const dispatch = useDispatch();
  const [allTickets, setAllTickets] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      dispatch(setLoading(true));
      try {
        const res = await getAllRaisedTickets();
        if (res?.success) setAllTickets(res?.data || []);
        else toast.error(res?.message || "Something went wrong");
      } catch (err) { console.log(err); }
      finally { dispatch(setLoading(false)); }
    };
    fetch();
  }, []);

  const pending = allTickets.filter((t) => t?.status === "Pending").length;
  const resolved = allTickets.filter((t) => t?.status !== "Pending").length;

  const columns = [
    { header: "S/N", accessor: "_id", cell: (_, i) => <span style={{ color: "#F0EAD8" }}>{i + 1}</span> },
    {
      header: "Ticket ID", accessor: "id",
      cell: (row) => <span style={{ color: GB, fontFamily: "monospace", fontSize: ".78rem", fontWeight: 600 }}>{row?.id || "-"}</span>
    },
    {
      header: "Subject", accessor: "subject",
      cell: (row) => (
        <span style={{ color: "#F0EAD8", fontWeight: 600, maxWidth: 180, display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {row?.subject || row?.message?.slice(0, 40) || "-"}
        </span>
      )
    },
    {
      header: "Category", accessor: "natureOfComplain",
      cell: (row) => {
        const map = { transaction: "💳 Transaction", withdrawal: "💰 Withdrawal", deposit: "📈 Deposit", account: "👤 Account", technical: "🔧 Technical", other: "❓ Other" };
        return <span style={{ color: C, fontSize: ".8rem" }}>{map[row?.natureOfComplain] || row?.natureOfComplain || "-"}</span>;
      }
    },
    {
      header: "Message", accessor: "message",
      cell: (row) => (
        <span style={{ color: "rgba(240,234,216,.6)", fontSize: ".78rem", maxWidth: 220, display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {row?.message || "-"}
        </span>
      )
    },
    {
      header: "Status", accessor: "status",
      cell: (row) => {
        const isPending = row?.status === "Pending";
        return (
          <span style={{
            color: isPending ? GB : "#22c55e",
            background: isPending ? "rgba(244,197,66,.1)" : "rgba(34,197,94,.1)",
            border: `1px solid ${isPending ? "rgba(244,197,66,.3)" : "rgba(34,197,94,.3)"}`,
            padding: "2px 10px", borderRadius: 999, fontSize: ".75rem", fontWeight: 700,
            display: "inline-flex", alignItems: "center", gap: 4,
          }}>
            {isPending ? <RiTimeFill size={11} /> : <RiCheckboxCircleFill size={11} />}
            {isPending ? "Pending" : "Resolved"}
          </span>
        );
      }
    },
    {
      header: "User ID", accessor: "user.username",
      cell: (row) => <span style={{ color: "#F0EAD8" }}>{row?.user?.username || "-"}</span>,
      searchValue: (row) => row?.user?.username,
    },
    {
      header: "Admin Reply", accessor: "response",
      cell: (row) => (
        row?.response
          ? <span style={{ color: "#22c55e", fontSize: ".78rem", maxWidth: 200, display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.response}</span>
          : <span style={{ color: "rgba(240,234,216,.3)", fontSize: ".75rem", fontStyle: "italic" }}>Awaiting reply...</span>
      )
    },
    {
      header: "Created", accessor: "createdAt",
      cell: (row) => <span style={{ color: "rgba(240,234,216,.45)", fontSize: ".75rem" }}>{new Date(row?.createdAt)?.toLocaleDateString()}</span>
    },
    {
      header: "Updated", accessor: "updatedAt",
      cell: (row) => <span style={{ color: "rgba(240,234,216,.45)", fontSize: ".75rem" }}>{new Date(row?.updatedAt)?.toLocaleDateString()}</span>
    },
  ];

  return (
    <div className="space-y-5 py-4">

      {/* Header */}
      <div className="flex items-center gap-4">
        <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <RiCustomerService2Fill size={24} style={{ color: G }} />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" style={{ color: "#F0EAD8" }}>Ticket History</h1>
          <p className="text-sm" style={{ color: "rgba(240,234,216,.5)" }}>Track all your support tickets and admin replies</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Total Tickets", value: allTickets.length, color: G, bg: "rgba(212,175,55,.08)", border: "rgba(212,175,55,.2)", icon: <MessageSquare size={16} /> },
          { label: "Pending", value: pending, color: GB, bg: "rgba(244,197,66,.08)", border: "rgba(244,197,66,.2)", icon: <RiTimeFill size={16} /> },
          { label: "Resolved", value: resolved, color: "#22c55e", bg: "rgba(34,197,94,.08)", border: "rgba(34,197,94,.2)", icon: <RiCheckboxCircleFill size={16} /> },
        ].map((s) => (
          <div key={s.label} className="rounded-xl p-4 flex items-center gap-3"
            style={{ background: s.bg, border: `1px solid ${s.border}` }}>
            <span style={{ color: s.color, flexShrink: 0 }}>{s.icon}</span>
            <div>
              <p className="text-xl font-black" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs" style={{ color: "rgba(240,234,216,.45)" }}>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Pending notice */}
      {pending > 0 && (
        <div className="flex items-center gap-3 p-3.5 rounded-xl"
          style={{ background: "rgba(244,197,66,.06)", border: "1px solid rgba(244,197,66,.2)" }}>
          <RiTimeFill size={15} style={{ color: GB, flexShrink: 0 }} />
          <p className="text-sm" style={{ color: "rgba(240,234,216,.65)" }}>
            You have <strong style={{ color: GB }}>{pending} pending ticket{pending > 1 ? "s" : ""}</strong>. Our team will respond within 2–4 hours.
          </p>
        </div>
      )}

      <DataTable title="Support Ticket History" columns={columns} data={allTickets} pageSize={10} />
    </div>
  );
};

export default RaiseTicketHistory;
