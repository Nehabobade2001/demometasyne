import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { setLoading } from "../../redux/slices/loadingSlice";
import { getMyAiAgents, getUserActiveAiAgent, getAllAiAgents, upgradeAiAgent } from "../../api/user.api";
import DataTable from "../../components/Screen/UserPanel/DataTable";
import { useNavigate } from "react-router-dom";
import { AuthenticatedUserRouters } from "../../constants/routes";
import { ethers } from "ethers";
import Swal from "sweetalert2";
import { ArrowRight, TrendingUp, ShieldCheck, Calendar, DollarSign, Zap } from "lucide-react";
import { RiRobot2Fill, RiTeamFill, RiArrowUpCircleFill, RiShieldCheckLine } from "react-icons/ri";
import { PAYMENT_ADDRESS } from "../../constants/paymentAddress";
import { motion } from "framer-motion";

/* ── Brand tokens ── */
const G = "#D4AF37", GB = "#F4C542", C = "#00BFFF";
const card = "linear-gradient(145deg,#0a1f3a 0%,#061325 55%,#020B1E 100%)";
const hairline = `linear-gradient(90deg,transparent,${G} 40%,${C} 60%,transparent)`;

const MyAiAgents = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userInfo = useSelector((s) => s?.isLoggedUser?.data);
  const [myAgents, setMyAgents] = useState([]);
  const [activeAgent, setActiveAgent] = useState(null);
  const [hasActiveAgent, setHasActiveAgent] = useState(false);
  const [availableAgents, setAvailableAgents] = useState([]);
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [selectedUpgrade, setSelectedUpgrade] = useState(null);

  useEffect(() => {
    fetchMyAgents();
    fetchActiveAgent();
    fetchAvailableAgents();
  }, []);

  const fetchMyAgents = async () => {
    try {
      dispatch(setLoading(true));
      const res = await getMyAiAgents();
      setMyAgents(res?.success ? res.data || [] : []);
      if (!res?.success) toast.error(res?.message || "Failed to fetch AI Agents");
    } catch { toast.error("Failed to fetch AI Agents"); setMyAgents([]); }
    finally { dispatch(setLoading(false)); }
  };

  const fetchActiveAgent = async () => {
    try {
      const res = await getUserActiveAiAgent();
      if (res?.success) { setHasActiveAgent(res.data?.hasActiveAgent || false); setActiveAgent(res.data?.activeAgent || null); }
    } catch { setHasActiveAgent(false); setActiveAgent(null); }
  };

  const fetchAvailableAgents = async () => {
    try {
      const res = await getAllAiAgents();
      setAvailableAgents(res?.success ? res.data || [] : []);
    } catch { setAvailableAgents([]); }
  };

  const handleUpgrade = async (agent) => {
    setSelectedUpgrade(agent); setIsUpgrading(true);
    try {
      dispatch(setLoading(true));
      if (!window.ethereum) {
        Swal.fire({ icon: "error", title: "Wallet Not Found", text: "Install MetaMask, Trust Wallet, SafePal, or Bitget.", background: "#061325", color: "#F0EAD8", confirmButtonColor: G });
        return;
      }
      await window.ethereum.request({ method: "eth_requestAccounts" });
      try {
        await window.ethereum.request({ method: "wallet_switchEthereumChain", params: [{ chainId: "0x38" }] });
      } catch (se) {
        if (se.code === 4902) await window.ethereum.request({ method: "wallet_addEthereumChain", params: [{ chainId: "0x38", chainName: "Binance Smart Chain", nativeCurrency: { name: "BNB", symbol: "BNB", decimals: 18 }, rpcUrls: ["https://bsc-dataseed1.binance.org/"], blockExplorerUrls: ["https://bscscan.com/"] }] });
      }
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const userAddress = await signer.getAddress();
      if (userAddress.toLowerCase() !== userInfo?.account?.toLowerCase()) throw new Error("Connect to your registered wallet.");
      if (!PAYMENT_ADDRESS) { toast.error("Payment address not configured"); return; }
      const USDT_ABI = ["function transfer(address to,uint256 amount) returns(bool)", "function balanceOf(address) view returns(uint256)", "function decimals() view returns(uint8)"];
      const usdt = new ethers.Contract("0x55d398326f99059fF775485246999027B3197955", USDT_ABI, signer);
      let dec = 18; try { dec = await usdt.decimals(); } catch {}
      const bal = await usdt.balanceOf(userAddress);
      const amt = ethers.parseUnits(agent.price.toString(), dec);
      if (bal < amt) throw new Error(`Insufficient USDT. Need ${agent.price} USDT.`);
      toast.info("Confirm the transaction in your wallet...");
      const tx = await usdt.transfer(PAYMENT_ADDRESS, amt);
      toast.info("Waiting for confirmation...");
      await tx.wait();
      const res = await upgradeAiAgent(agent.id, { txnHash: tx.hash, fromWalletAddress: userAddress, toWalletAddress: PAYMENT_ADDRESS, amount: agent.price });
      if (res?.success) {
        Swal.fire({ icon: "success", title: "Upgraded!", text: `${agent.name} upgraded successfully!`, background: "#061325", color: "#F0EAD8", confirmButtonColor: G });
        await fetchMyAgents(); await fetchActiveAgent(); await fetchAvailableAgents(); setSelectedUpgrade(null);
      } else toast.error(res?.message || "Upgrade failed");
    } catch (err) {
      Swal.fire({ icon: "error", title: "Upgrade Failed", text: err.message || "Please try again.", background: "#061325", color: "#F0EAD8", confirmButtonColor: G });
    } finally { dispatch(setLoading(false)); setIsUpgrading(false); }
  };

  const columns = [
    { header: "S/N", accessor: "_id", cell: (_, i) => <span style={{ color: "#F0EAD8" }}>{i + 1}</span> },
    { header: "Purchase ID", accessor: "id", cell: (row) => <span style={{ color: "#F0EAD8", fontFamily: "monospace", fontSize: ".78rem" }}>{row?.id || "-"}</span> },
    { header: "Agent Name", accessor: "agentId.name", cell: (row) => <span style={{ color: GB, fontWeight: 700 }}>{row?.agentId?.name || "-"}</span> },
    { header: "Price", accessor: "amount", cell: (row) => <span style={{ color: "#22c55e", fontWeight: 700 }}>${row?.amount?.toFixed(2) || "0.00"}</span> },
    { header: "Monthly ROI", accessor: "agentId.monthlyReturnPercentMax", cell: (row) => <span style={{ color: C, fontWeight: 600 }}>{row?.agentId?.monthlyReturnPercentMin || 0}% – {row?.agentId?.monthlyReturnPercentMax || 0}%</span> },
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
    { header: "Purchased At", accessor: "purchasedAt", cell: (row) => <span style={{ color: "rgba(240,234,216,.5)", fontSize: ".78rem" }}>{row?.purchasedAt ? new Date(row.purchasedAt).toLocaleDateString() : row?.createdAt ? new Date(row.createdAt).toLocaleDateString() : "-"}</span> },
  ];

  const totalPurchased = myAgents.reduce((s, a) => s + Number(a?.amount || 0), 0);

  return (
    <div className="space-y-6 py-4">

      {/* ── Page header ── */}
      <div className="rounded-xl overflow-hidden" style={{ background: card, border: `1px solid rgba(212,175,55,.25)`, boxShadow: "0 4px 28px rgba(0,8,20,.5)" }}>
        <div style={{ height: 3, background: hairline }} />
        <div className="p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.35)", boxShadow: "0 0 20px rgba(212,175,55,.1)" }}>
                <RiRobot2Fill size={28} style={{ color: G }} />
              </div>
              <div>
                <h1 className="text-2xl font-black" style={{ color: "#F0EAD8" }}>My Portfolio</h1>
                <p className="text-sm mt-0.5" style={{ color: "rgba(240,234,216,.5)" }}>
                  {myAgents.length} portfolio{myAgents.length !== 1 ? "s" : ""} activated · Total: ${totalPurchased.toFixed(2)} USDT
                </p>
              </div>
            </div>

            {/* Action button */}
            <motion.button
              onClick={() => navigate(AuthenticatedUserRouters.BUY_AI_AGENT)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm flex-shrink-0"
              style={{ background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E", boxShadow: "0 4px 16px rgba(212,175,55,.25)" }}
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            >
              {hasActiveAgent ? <><RiArrowUpCircleFill size={16} /> Upgrade Portfolio</> : <><RiRobot2Fill size={16} /> Activate Portfolio</>}
            </motion.button>
          </div>

          {/* Active agent banner */}
          {hasActiveAgent && activeAgent && (
            <div className="mt-5 flex items-center gap-3 p-3.5 rounded-xl"
              style={{ background: "rgba(34,197,94,.07)", border: "1px solid rgba(34,197,94,.25)" }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(34,197,94,.12)", border: "1px solid rgba(34,197,94,.3)" }}>
                <RiRobot2Fill size={18} style={{ color: "#22c55e" }} />
              </div>
              <div>
                <p className="text-sm font-bold" style={{ color: "#22c55e" }}>
                  Active Portfolio: {activeAgent.agentId?.name || "N/A"}
                </p>
                <p className="text-xs" style={{ color: "rgba(34,197,94,.6)" }}>
                  Currently earning daily trading profits
                </p>
              </div>
              <span className="ml-auto flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full"
                style={{ background: "rgba(34,197,94,.1)", border: "1px solid rgba(34,197,94,.3)", color: "#22c55e" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Live
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ── Stats row ── */}
      {myAgents.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Total Portfolios", value: myAgents.length, color: G, bg: "rgba(212,175,55,.08)", border: "rgba(212,175,55,.2)", icon: <RiRobot2Fill size={18} /> },
            { label: "Total Invested", value: `$${totalPurchased.toFixed(2)}`, color: "#22c55e", bg: "rgba(34,197,94,.08)", border: "rgba(34,197,94,.2)", icon: <DollarSign size={16} /> },
            { label: "Active Portfolio", value: hasActiveAgent ? activeAgent?.agentId?.name || "Yes" : "None", color: C, bg: "rgba(0,191,255,.08)", border: "rgba(0,191,255,.2)", icon: <Zap size={16} /> },
            { label: "Completed", value: myAgents.filter(a => a.status === "Completed").length, color: GB, bg: "rgba(244,197,66,.08)", border: "rgba(244,197,66,.2)", icon: <ShieldCheck size={16} /> },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="rounded-xl p-4 flex items-center gap-3"
              style={{ background: s.bg, border: `1px solid ${s.border}` }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.color }}>
                {s.icon}
              </div>
              <div className="min-w-0">
                <p className="font-black text-lg leading-none truncate" style={{ color: s.color }}>{s.value}</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(240,234,216,.45)" }}>{s.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* ── Agent cards ── */}
      {myAgents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {myAgents.map((purchase, idx) => {
            const isActive = hasActiveAgent && activeAgent && purchase._id?.toString() === activeAgent._id?.toString();
            const upgrades = availableAgents.filter(a => a.price > (activeAgent?.agentId?.price || 0));

            return (
              <motion.div key={purchase._id}
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.08 }}
                className="relative rounded-xl overflow-hidden flex flex-col"
                style={{
                  background: card,
                  border: `1px solid ${isActive ? "rgba(34,197,94,.35)" : "rgba(212,175,55,.2)"}`,
                  boxShadow: isActive ? "0 0 24px rgba(34,197,94,.1)" : "0 4px 20px rgba(0,8,20,.45)",
                  transition: "all .3s ease",
                }}
                whileHover={{ y: -3, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              >
                {/* Top accent */}
                <div style={{ height: 2, background: isActive ? "linear-gradient(90deg,transparent,#22c55e,transparent)" : hairline }} />

                {/* Active badge */}
                {isActive && (
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                    style={{ background: "rgba(34,197,94,.12)", border: "1px solid rgba(34,197,94,.35)" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs font-bold text-green-400">Active</span>
                  </div>
                )}

                <div className="p-5 flex flex-col flex-1">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-4 pr-16">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: isActive ? "rgba(34,197,94,.1)" : "rgba(212,175,55,.1)", border: `1px solid ${isActive ? "rgba(34,197,94,.3)" : "rgba(212,175,55,.25)"}` }}>
                      <RiRobot2Fill size={22} style={{ color: isActive ? "#22c55e" : G }} />
                    </div>
                    <div>
                      <h3 className="text-base font-black" style={{ color: "#F0EAD8" }}>
                        {purchase.agentId?.name || "Unknown Agent"}
                      </h3>
                      <span className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          background: purchase.status === "Completed" ? "rgba(34,197,94,.1)" : "rgba(244,197,66,.1)",
                          border: `1px solid ${purchase.status === "Completed" ? "rgba(34,197,94,.3)" : "rgba(244,197,66,.3)"}`,
                          color: purchase.status === "Completed" ? "#22c55e" : GB,
                        }}>
                        {purchase.status}
                      </span>
                    </div>
                  </div>

                  {/* Info rows */}
                  <div className="space-y-2.5 mb-4">
                    {[
                      { icon: <DollarSign size={13} />, label: "Purchase Price", value: `$${purchase.amount?.toFixed(2) || "0.00"}`, color: "#22c55e" },
                      { icon: <TrendingUp size={13} />, label: "Monthly ROI", value: `${purchase.agentId?.monthlyReturnPercentMin || 0}% – ${purchase.agentId?.monthlyReturnPercentMax || 0}%`, color: C },
                      { icon: <Calendar size={13} />, label: "Purchased", value: purchase.purchasedAt ? new Date(purchase.purchasedAt).toLocaleDateString() : purchase.createdAt ? new Date(purchase.createdAt).toLocaleDateString() : "-", color: "rgba(240,234,216,.6)" },
                    ].map((row, i) => (
                      <div key={i} className="flex items-center justify-between py-2"
                        style={{ borderBottom: "1px solid rgba(212,175,55,.07)" }}>
                        <div className="flex items-center gap-2">
                          <span style={{ color: G }}>{row.icon}</span>
                          <span className="text-xs" style={{ color: "rgba(240,234,216,.45)" }}>{row.label}</span>
                        </div>
                        <span className="text-xs font-bold" style={{ color: row.color }}>{row.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Sponsor income */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <RiTeamFill size={12} style={{ color: C }} />
                      <span className="text-xs font-semibold" style={{ color: "rgba(0,191,255,.7)" }}>Sponsor Income</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[1, 2, 3, 4, 5].map((lvl) => (
                        <div key={lvl} className="text-center py-1.5 rounded-lg"
                          style={{ background: "rgba(0,191,255,.05)", border: "1px solid rgba(0,191,255,.15)" }}>
                          <p className="text-xs" style={{ color: "rgba(240,234,216,.35)" }}>L{lvl}</p>
                          <p className="text-xs font-black" style={{ color: C }}>
                            {purchase.agentId?.levelIncome?.[`level${lvl}`] || 0}%
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Upgrade options */}
                  {isActive && upgrades.length > 0 && (
                    <div className="mt-auto">
                      <div style={{ height: 1, background: "linear-gradient(90deg,transparent,rgba(212,175,55,.15),transparent)", marginBottom: 12 }} />
                      <p className="text-xs font-semibold mb-2" style={{ color: "rgba(212,175,55,.7)" }}>Available Upgrades:</p>
                      <div className="space-y-2">
                        {upgrades.map((agent) => (
                          <motion.button key={agent._id}
                            onClick={() => handleUpgrade(agent)}
                            disabled={isUpgrading && selectedUpgrade?._id === agent._id}
                            className="w-full py-2.5 px-3 rounded-lg font-bold text-xs flex items-center justify-between transition-all"
                            style={!(isUpgrading && selectedUpgrade?._id === agent._id)
                              ? { background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E" }
                              : { background: "rgba(240,234,216,.05)", color: "rgba(240,234,216,.3)", cursor: "not-allowed" }
                            }
                            whileHover={!(isUpgrading && selectedUpgrade?._id === agent._id) ? { scale: 1.02 } : {}}
                          >
                            <span>Upgrade → {agent.name} (${agent.price})</span>
                            {isUpgrading && selectedUpgrade?._id === agent._id
                              ? <div className="w-3.5 h-3.5 border-2 rounded-full animate-spin" style={{ borderColor: "#020B1E", borderTopColor: "transparent" }} />
                              : <RiArrowUpCircleFill size={14} />
                            }
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}

                  {isActive && upgrades.length === 0 && (
                    <div className="mt-auto pt-3" style={{ borderTop: "1px solid rgba(212,175,55,.1)" }}>
                      <p className="text-xs text-center" style={{ color: "rgba(240,234,216,.35)" }}>
                        ✓ You are on the highest tier
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* Empty state */
        <div className="text-center py-20 rounded-xl"
          style={{ background: card, border: "1px solid rgba(212,175,55,.15)" }}>
          <RiRobot2Fill size={52} style={{ color: "rgba(212,175,55,.2)", margin: "0 auto 14px" }} />
          <p className="text-base font-semibold mb-1" style={{ color: "rgba(212,175,55,.5)" }}>
            No Portfolio Activated Yet
          </p>
          <p className="text-sm mb-6" style={{ color: "rgba(240,234,216,.3)" }}>
            Activate your portfolio to start earning daily trading profits
          </p>
          <motion.button
            onClick={() => navigate(AuthenticatedUserRouters.BUY_AI_AGENT)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm"
            style={{ background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E", boxShadow: "0 4px 16px rgba(212,175,55,.25)" }}
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
          >
            <RiRobot2Fill size={16} /> Activate Portfolio <ArrowRight size={15} />
          </motion.button>
        </div>
      )}

      {/* ── Purchase history table ── */}
      {myAgents.length > 0 && (
        <DataTable
          title="Portfolio Activation History"
          columns={columns}
          data={myAgents}
          pageSize={10}
        />
      )}
    </div>
  );
};

export default MyAiAgents;
