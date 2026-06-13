import React, { useEffect, useState } from "react";
import { setLoading } from "../../redux/slices/loadingSlice";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { useDispatch } from "react-redux";
import { maskWalletAddress } from "../../utils/additionalFunc";
import { useLocation } from "react-router-dom";
import { isToday } from "../../utils/helper";
import { getAllUserWithdrawalHistory } from "../../api/user.api";
import { RiArrowUpCircleFill } from "react-icons/ri";

const G = "#D4AF37", GB = "#F4C542", C = "#00BFFF";

const WithdrawalHistory = () => {
  const [allWithdrawalHistory, setAllWithdrawalHistory] = useState([]);
  const dispatch = useDispatch();
  const location = useLocation();
  const data = location?.state;

  useEffect(() => {
    const fetch = async () => {
      try {
        dispatch(setLoading(true));
        const res = await getAllUserWithdrawalHistory();
        setAllWithdrawalHistory(res?.data?.history || []);
      } catch (err) { console.log(err); }
      finally { dispatch(setLoading(false)); }
    };
    fetch();
  }, []);

  const filtered = data === "today"
    ? allWithdrawalHistory.filter((i) => isToday(new Date(i.createdAt)))
    : allWithdrawalHistory;

  const totalWithdrawn = filtered.reduce((s, i) => s + Number(i?.investment || 0), 0);
  const completed = filtered.filter((i) => i?.status === "Completed").length;
  const pending = filtered.filter((i) => i?.status === "Pending").length;

  const columns = [
    { header: "S/N", accessor: "_id", cell: (_, i) => <span style={{ color: "#F0EAD8" }}>{i + 1}</span> },
    { header: "Transaction ID", accessor: "id", cell: (row) => <span style={{ color: "#F0EAD8", fontFamily: "monospace", fontSize: ".75rem" }}>{row?.id || "-"}</span> },
    { header: "User ID", accessor: "user.username", cell: (row) => <span style={{ color: GB, fontWeight: 600 }}>{row?.user?.username || "-"}</span>, searchValue: (row) => row?.user?.username },
    { header: "Client Address", accessor: "clientAddress", cell: (row) => <span style={{ color: C, fontFamily: "monospace", fontSize: ".75rem" }}>{maskWalletAddress(row?.clientAddress) || "-"}</span> },
    { header: "Main Address", accessor: "mainAddress", cell: (row) => <span style={{ color: "rgba(240,234,216,.55)", fontFamily: "monospace", fontSize: ".75rem" }}>{maskWalletAddress(row?.mainAddress) || "-"}</span> },
    { header: "Amount", accessor: "investment", cell: (row) => <span style={{ color: "#22c55e", fontWeight: 700 }}>$ {row?.investment || "0"}</span> },
    { header: "Gas Fees", accessor: "gasFee", cell: (row) => <span style={{ color: "#ef4444", fontWeight: 600 }}>$ {Number(row?.gasFee ?? 0).toFixed(2)}</span> },
    {
      header: "Status", accessor: "status",
      cell: (row) => {
        const s = row?.status;
        const color = s === "Completed" ? "#22c55e" : s === "Pending" ? GB : "#ef4444";
        const bg = s === "Completed" ? "rgba(34,197,94,.1)" : s === "Pending" ? "rgba(244,197,66,.1)" : "rgba(239,68,68,.1)";
        const border = s === "Completed" ? "rgba(34,197,94,.3)" : s === "Pending" ? "rgba(244,197,66,.3)" : "rgba(239,68,68,.3)";
        return <span style={{ color, background: bg, border: `1px solid ${border}`, padding: "2px 10px", borderRadius: 999, fontSize: ".75rem", fontWeight: 600 }}>{s || "-"}</span>;
      }
    },
    { header: "Date", accessor: "createdAt", cell: (row) => <span style={{ color: "rgba(240,234,216,.45)", fontSize: ".75rem" }}>{new Date(row?.createdAt).toLocaleString()}</span> },
  ];

  return (
    <div className="space-y-5 py-4">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <RiArrowUpCircleFill size={24} style={{ color: G }} />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" style={{ color: "#F0EAD8" }}>Withdrawal History</h1>
          <p className="text-sm" style={{ color: "rgba(240,234,216,.5)" }}>All your withdrawal transactions</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Total Withdrawn", value: `$${totalWithdrawn.toFixed(2)}`, color: G, bg: "rgba(212,175,55,.08)", border: "rgba(212,175,55,.2)" },
          { label: "Completed", value: completed, color: "#22c55e", bg: "rgba(34,197,94,.08)", border: "rgba(34,197,94,.2)" },
          { label: "Pending", value: pending, color: GB, bg: "rgba(244,197,66,.08)", border: "rgba(244,197,66,.2)" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl p-4 text-center"
            style={{ background: s.bg, border: `1px solid ${s.border}` }}>
            <p className="text-xl font-black" style={{ color: s.color }}>{s.value}</p>
            <p className="text-xs mt-0.5" style={{ color: "rgba(240,234,216,.45)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      <DataTable title="Withdrawal History" columns={columns} data={filtered} pageSize={10} />
    </div>
  );
};

export default WithdrawalHistory;
