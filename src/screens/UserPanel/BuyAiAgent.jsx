import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ethers } from "ethers";
import Swal from "sweetalert2";
import { setLoading } from "../../redux/slices/loadingSlice";
import { getAllAiAgents, purchaseAiAgent, upgradeAiAgent, getAvailableAiAgentsForUser } from "../../api/user.api";
import { AuthenticatedUserRouters } from "../../constants/routes";
import { PAYMENT_ADDRESS } from "../../constants/paymentAddress";
import { ArrowRight, CheckCircle, TrendingUp, ShieldCheck, Zap } from "lucide-react";
import { RiRobot2Fill, RiTeamFill, RiCoinsFill, RiArrowUpCircleFill } from "react-icons/ri";
import { motion } from "framer-motion";

/* ── Brand tokens ── */
const G = "#D4AF37", GB = "#F4C542", C = "#00BFFF";
const card = "linear-gradient(145deg,#0a1f3a 0%,#061325 55%,#020B1E 100%)";
const hairline = `linear-gradient(90deg,transparent,${G} 40%,${C} 60%,transparent)`;

/* ── ROI range helper ── */
const getRoi = (agent) => {
  if (agent.monthlyReturnPercentMin && agent.monthlyReturnPercentMax)
    return `${agent.monthlyReturnPercentMin}% – ${agent.monthlyReturnPercentMax}%`;
  if (agent.price <= 25) return "3% – 4%";
  if (agent.price <= 50) return "5% – 6%";
  if (agent.price <= 100) return "5% – 13%";
  return "5% – 15%";
};

/* ── Tier color ── */
const getTier = (price) => {
  if (price <= 25) return { label: "Starter", color: "#94a3b8", glow: "rgba(148,163,184,.15)" };
  if (price <= 50) return { label: "Silver", color: "#e2e8f0", glow: "rgba(226,232,240,.12)" };
  if (price <= 100) return { label: "Gold", color: G, glow: "rgba(212,175,55,.15)" };
  return { label: "Platinum", color: C, glow: "rgba(0,191,255,.15)" };
};

const BuyAiAgent = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userInfo = useSelector((s) => s?.isLoggedUser?.data);
  const [agents, setAgents] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [activeAgent, setActiveAgent] = useState(null);
  const [hasActiveAgent, setHasActiveAgent] = useState(false);

  useEffect(() => { fetchAgents(); }, []);

  const fetchAgents = async () => {
    try {
      dispatch(setLoading(true));
      const res = await getAvailableAiAgentsForUser();
      if (res?.success) {
        setAgents(res.data?.availableAgents || []);
        setHasActiveAgent(res.data?.hasActiveAgent || false);
        setActiveAgent(res.data?.currentAgent ? { agentId: res.data.currentAgent } : null);
      } else {
        const fb = await getAllAiAgents();
        setAgents(fb?.success ? fb.data || [] : []);
      }
    } catch {
      try { const fb = await getAllAiAgents(); setAgents(fb?.success ? fb.data || [] : []); } catch { setAgents([]); }
    } finally { dispatch(setLoading(false)); }
  };

  const walletFlow = async (agent, isUpgrade = false) => {
    setSelectedAgent(agent); setIsPurchasing(true);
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
      const payload = { txnHash: tx.hash, fromWalletAddress: userAddress, toWalletAddress: PAYMENT_ADDRESS, amount: agent.price };
      const res = isUpgrade ? await upgradeAiAgent(agent.id, payload) : await purchaseAiAgent(agent.id, payload);
      if (res?.success) {
        Swal.fire({ icon: "success", title: `${isUpgrade ? "Upgraded" : "Purchased"}!`, text: `${agent.name} ${isUpgrade ? "upgraded" : "purchased"} successfully!`, background: "#061325", color: "#F0EAD8", confirmButtonColor: G });
        await fetchAgents(); setSelectedAgent(null);
      } else toast.error(res?.message || "Transaction failed");
    } catch (err) {
      Swal.fire({ icon: "error", title: "Failed", text: err.message || "Please try again.", background: "#061325", color: "#F0EAD8", confirmButtonColor: G });
    } finally { dispatch(setLoading(false)); setIsPurchasing(false); }
  };

  return (
    <div className="space-y-6 py-4">

      {/* ── Page header ── */}
      <div className="rounded-xl overflow-hidden" style={{ background: card, border: `1px solid rgba(212,175,55,.25)`, boxShadow: "0 4px 28px rgba(0,8,20,.5)" }}>
        <div style={{ height: 3, background: hairline }} />
        <div className="p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {/* Icon */}
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.35)", boxShadow: `0 0 24px rgba(212,175,55,.12)` }}>
              <RiRobot2Fill size={32} style={{ color: G }} />
            </div>

            {/* Text */}
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-black mb-1" style={{ color: "#F0EAD8" }}>
                {hasActiveAgent ? "Upgrade Portfolio" : "Portfolio Activation"}
              </h1>
              <p className="text-sm" style={{ color: "rgba(240,234,216,.55)" }}>
                {hasActiveAgent
                  ? "Upgrade to a higher tier for better trading profit percentages"
                  : "Activate your portfolio with an AI Agent to earn daily trading profits & unlock 5-level sponsor income"}
              </p>
              {hasActiveAgent && activeAgent && (
                <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg"
                  style={{ background: "rgba(212,175,55,.08)", border: "1px solid rgba(212,175,55,.25)" }}>
                  <CheckCircle size={13} style={{ color: "#22c55e" }} />
                  <span className="text-xs" style={{ color: "rgba(240,234,216,.6)" }}>
                    Active Bot: <strong style={{ color: GB }}>{activeAgent.agentId?.name || "N/A"}</strong>
                  </span>
                </div>
              )}
            </div>

            {/* Payment badge */}
            <div className="flex-shrink-0 p-4 rounded-xl text-center"
              style={{ background: "rgba(212,175,55,.06)", border: "1px solid rgba(212,175,55,.18)", minWidth: 130 }}>
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                <span className="text-xs font-bold" style={{ color: GB }}>BSC Network</span>
              </div>
              <p className="text-sm font-black" style={{ color: "#F0EAD8" }}>USDT Only</p>
              <p className="text-xs mt-0.5" style={{ color: "rgba(240,234,216,.35)" }}>BEP-20 Token</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Agents grid ── */}
      {agents.length === 0 ? (
        <div className="text-center py-20 rounded-xl"
          style={{ background: card, border: `1px solid rgba(212,175,55,.15)` }}>
          <RiRobot2Fill size={52} style={{ color: "rgba(212,175,55,.2)", margin: "0 auto 14px" }} />
          <p className="text-base font-semibold" style={{ color: "rgba(212,175,55,.45)" }}>No AI Agents available</p>
          <p className="text-sm mt-1" style={{ color: "rgba(240,234,216,.3)" }}>Contact admin to initialize AI Agents</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {agents.map((agent) => {
            const isSelected = selectedAgent?._id === agent._id && isPurchasing;
            const canUpgrade = hasActiveAgent && activeAgent?.agentId?.price && agent.price > activeAgent.agentId.price;
            const isLower = hasActiveAgent && agent.price <= (activeAgent?.agentId?.price || 0);
            const tier = getTier(agent.price);

            return (
              <motion.div
                key={agent._id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative flex flex-col rounded-xl overflow-hidden"
                style={{
                  background: card,
                  border: `1px solid ${isSelected ? "rgba(212,175,55,.6)" : "rgba(212,175,55,.2)"}`,
                  boxShadow: isSelected ? `0 0 28px rgba(212,175,55,.18)` : "0 4px 20px rgba(0,8,20,.45)",
                  transition: "all .3s ease",
                }}
                whileHover={{ y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(212,175,55,.5)"; e.currentTarget.style.boxShadow = `0 12px 36px rgba(0,8,20,.6), 0 0 20px ${tier.glow}`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = isSelected ? "rgba(212,175,55,.6)" : "rgba(212,175,55,.2)"; e.currentTarget.style.boxShadow = isSelected ? "0 0 28px rgba(212,175,55,.18)" : "0 4px 20px rgba(0,8,20,.45)"; }}
              >
                {/* Top accent */}
                <div style={{ height: 3, background: `linear-gradient(90deg,transparent,${tier.color},transparent)` }} />

                {/* Tier + price badges */}
                <div className="absolute top-4 right-4 flex flex-col items-end gap-1.5">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                    style={{ background: `${tier.glow}`, border: `1px solid ${tier.color}40`, color: tier.color }}>
                    {tier.label}
                  </span>
                  <span className="text-sm font-black px-3 py-1 rounded-full"
                    style={{ background: "rgba(212,175,55,.12)", border: "1px solid rgba(212,175,55,.35)", color: GB }}>
                    ${agent.price}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  {/* Agent icon + name */}
                  <div className="flex items-center gap-3 mb-5 pr-20">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${tier.glow}`, border: `1px solid ${tier.color}35` }}>
                      <RiRobot2Fill size={24} style={{ color: tier.color }} />
                    </div>
                    <div>
                      <h3 className="text-lg font-black" style={{ color: "#F0EAD8" }}>{agent.name}</h3>
                      {/* <p className="text-xs" style={{ color: "rgba(240,234,216,.4)" }}>AI Trading Bot</p> */}
                    </div>
                  </div>

                  {/* ROI card */}
                  {/* <div className="p-4 rounded-xl mb-4"
                    style={{ background: "rgba(34,197,94,.06)", border: "1px solid rgba(34,197,94,.2)" }}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp size={14} style={{ color: "#22c55e" }} />
                        <span className="text-xs font-semibold" style={{ color: "rgba(34,197,94,.8)" }}>Monthly Trading Profit</span>
                      </div>
                      <span className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: "rgba(34,197,94,.1)", border: "1px solid rgba(34,197,94,.25)", color: "#22c55e" }}>
                        Monthly
                      </span>
                    </div>
                    <p className="text-2xl font-black mt-2" style={{ color: "#22c55e" }}>{getRoi(agent)}</p>
                  </div> */}

                  {/* Plan details based on agent index/price */}
                  {(() => {
                    const planDetails = [
                      {
                        label: "A",
                        fee: "$25 (One-Time)",
                        range: "$500 – $2,000",
                        performance: "3% – 4% Monthly",
                        suitable: "Entry-level capital participants",
                        accentColor: "#22c55e",
                        accentBg: "rgba(34,197,94,.06)",
                        accentBorder: "rgba(34,197,94,.2)",
                      },
                      {
                        label: "B",
                        fee: "$50 (One-Time)",
                        range: "$2,500 – $5,000",
                        performance: "5% – 6% Monthly",
                        suitable: "Growth-oriented capital participants",
                        accentColor: G,
                        accentBg: "rgba(212,175,55,.06)",
                        accentBorder: "rgba(212,175,55,.2)",
                      },
                    ];
                    // Match plan by price
                    const plan = agent.price <= 25 ? planDetails[0] : agent.price <= 50 ? planDetails[1] : null;
                    if (!plan) return null;
                    return (
                      <div className="mb-5 rounded-xl overflow-hidden"
                        style={{ background: plan.accentBg, border: `1px solid ${plan.accentBorder}` }}>
                        {/* Plan label header */}
                        <div className="flex items-center gap-2 px-4 py-2.5"
                          style={{ borderBottom: `1px solid ${plan.accentBorder}`, background: `${plan.accentBg}` }}>
                          <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0"
                            style={{ background: plan.accentColor, color: "#020B1E" }}>{plan.label}</span>
                          <span className="text-xs font-bold uppercase tracking-wider" style={{ color: plan.accentColor }}>Plan Details</span>
                        </div>
                        <div className="px-4 py-3 space-y-2">
                          {[
                            { label: "Activation Fee", value: plan.fee },
                            { label: "Capital Range", value: plan.range },
                            { label: "Target Performance", value: plan.performance },
                            { label: "Suitable For", value: plan.suitable },
                          ].map((row) => (
                            <div key={row.label} className="flex items-start justify-between gap-3">
                              <span className="text-xs flex-shrink-0" style={{ color: "rgba(240,234,216,.45)" }}>{row.label}:</span>
                              <span className="text-xs font-semibold text-right" style={{ color: "#F0EAD8" }}>{row.value}</span>
                            </div>
                          ))}
                          <p className="text-xs pt-1" style={{ color: "rgba(240,234,216,.3)", fontStyle: "italic" }}>
                            Market-linked, non-guaranteed
                          </p>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Features */}
                  <div className="space-y-2 mb-5 flex-1">
                    {[
                      { icon: <RiCoinsFill size={13} />, text: "Daily Trading Profit to Wallet", color: G },
                      { icon: <Zap size={13} />, text: "Instant Portfolio Activation on BSC", color: "#22c55e" },
                      { icon: <TrendingUp size={13} />, text: "Market-linked performance returns", color: C },
                    ].map((f, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-sm"
                        style={{ color: "rgba(240,234,216,.65)" }}>
                        <span style={{ color: f.color, flexShrink: 0 }}>{f.icon}</span>
                        {f.text}
                      </div>
                    ))}
                  </div>

                  {/* Divider */}
                  <div style={{ height: 1, background: "linear-gradient(90deg,transparent,rgba(212,175,55,.15),transparent)", marginBottom: 16 }} />

                  {/* Action button — SAME design for all states */}
                  {(() => {
                    const isProcessing = isPurchasing && isSelected;

                    // State 1: Loading
                    if (isProcessing) {
                      return (
                        <div className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
                          style={{ background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.2)", color: "rgba(240,234,216,.5)" }}>
                          <div className="w-4 h-4 border-2 rounded-full animate-spin"
                            style={{ borderColor: "rgba(212,175,55,.4)", borderTopColor: G }} />
                          <span>Processing...</span>
                        </div>
                      );
                    }

                    // State 2: Has active agent — cannot downgrade or already at tier
                    if (hasActiveAgent && isLower) {
                      return (
                        <div className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
                          style={{ background: "rgba(240,234,216,.04)", border: "1px solid rgba(240,234,216,.12)", color: "rgba(240,234,216,.3)", cursor: "not-allowed" }}>
                          <span>✓ Already Activated or Higher</span>
                        </div>
                      );
                    }

                    // State 3: Upgrade button
                    if (hasActiveAgent && canUpgrade) {
                      return (
                        <motion.button
                          onClick={() => walletFlow(agent, true)}
                          disabled={isPurchasing}
                          className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
                          style={{ background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E", boxShadow: `0 4px 18px rgba(212,175,55,.28)` }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}>
                          <RiArrowUpCircleFill size={16} />
                          <span>Upgrade Portfolio</span>
                          <ArrowRight size={15} />
                        </motion.button>
                      );
                    }

                    // State 4: Purchase button (default)
                    return (
                      <motion.button
                        onClick={() => walletFlow(agent, false)}
                        disabled={isPurchasing}
                        className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
                        style={{ background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E", boxShadow: `0 4px 18px rgba(212,175,55,.28)` }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}>
                        <RiRobot2Fill size={16} />
                        <span>Activate Portfolio</span>
                        <ArrowRight size={15} />
                      </motion.button>
                    );
                  })()}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* ── Info footer ── */}
      <div className="rounded-xl p-4 sm:p-5"
        style={{ background: "rgba(212,175,55,.04)", border: "1px solid rgba(212,175,55,.15)" }}>
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck size={15} style={{ color: "#22c55e" }} />
          <span className="text-sm font-semibold" style={{ color: "#F0EAD8" }}>How it works</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { step: "01", title: "Connect Wallet", desc: "Connect your BSC-compatible wallet (MetaMask, Trust, SafePal)" },
            { step: "02", title: "Pay in USDT", desc: "Send USDT on BSC network to complete the purchase" },
            { step: "03", title: "Start Earning", desc: "Target Performance Range profits credited to your Target Performance Range Wallet" },
          ].map((s) => (
            <div key={s.step} className="flex items-start gap-3">
              <span className="text-2xl font-black flex-shrink-0" style={{ color: "rgba(212,175,55,.25)", lineHeight: 1 }}>{s.step}</span>
              <div>
                <p className="text-sm font-semibold" style={{ color: "#F0EAD8" }}>{s.title}</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(240,234,216,.45)" }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BuyAiAgent;
