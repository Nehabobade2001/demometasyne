import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Briefcase, Info, Calendar } from "lucide-react";
import { RiWallet3Fill, RiBankFill } from "react-icons/ri";
import { motion } from "framer-motion";

const G = "#D4AF37", C = "#00BFFF";
const card = "linear-gradient(145deg,#0a1f3a 0%,#061325 55%,#020B1E 100%)";
const hairline = `linear-gradient(90deg,transparent,${G} 40%,${C} 60%,transparent)`;
const fmt = (n) => Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const SalaryWallet = () => {
  const walletBalance = useSelector((s) => s?.isLoggedUser?.data?.wallets?.salaryIncomeWallet) || 0;

  const nextTransfer = () => {
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    return next.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
  };

  return (
    <div className="max-w-2xl mx-auto py-4 space-y-4">

      <div className="rounded-xl overflow-hidden"
        style={{ background: card, border: `1px solid rgba(212,175,55,.25)`, boxShadow: "0 4px 32px rgba(0,8,20,.5)" }}>
        <div style={{ height: 3, background: hairline }} />

        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-7">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.35)", boxShadow: "0 0 20px rgba(212,175,55,.1)" }}>
              <RiBankFill size={26} style={{ color: G }} />
            </div>
            <div>
              <h2 className="text-2xl font-black" style={{ color: "#F0EAD8" }}>Salary Income Wallet</h2>
              <p className="text-sm mt-0.5" style={{ color: "rgba(240,234,216,.5)" }}>Monthly salary income is credited here</p>
            </div>
          </div>

          {/* Balance */}
          <div className="rounded-xl p-6 mb-5"
            style={{ background: "rgba(212,175,55,.06)", border: "1px solid rgba(212,175,55,.2)" }}>
            <p className="text-xs font-semibold uppercase tracking-widest mb-2"
              style={{ color: "rgba(212,175,55,.6)", fontFamily: "monospace" }}>Available Balance</p>
            <div className="flex items-end gap-2">
              <p className="text-4xl sm:text-5xl font-black" style={{ color: "#F0EAD8" }}>
                ${fmt(walletBalance)}
              </p>
              <span className="text-sm mb-1.5 font-semibold" style={{ color: "rgba(212,175,55,.6)" }}>USDT</span>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <span className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: walletBalance > 0 ? "#22c55e" : "rgba(240,234,216,.3)" }} />
              <span className="text-xs" style={{ color: walletBalance > 0 ? "#22c55e" : "rgba(240,234,216,.35)" }}>
                {walletBalance > 0 ? "Balance available" : "No balance yet"}
              </span>
            </div>
          </div>

          {/* Info rows */}
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-4 rounded-xl"
              style={{ background: "rgba(0,191,255,.05)", border: "1px solid rgba(0,191,255,.15)" }}>
              <Info size={15} style={{ color: C, flexShrink: 0, marginTop: 2 }} />
              <div>
                <p className="text-sm font-semibold mb-0.5" style={{ color: "#F0EAD8" }}>Automatic Monthly Transfer</p>
                <p className="text-xs" style={{ color: "rgba(240,234,216,.45)" }}>
                  Balance automatically transfers to your Main Withdrawal Wallet on the 1st of every month.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl"
              style={{ background: "rgba(34,197,94,.05)", border: "1px solid rgba(34,197,94,.15)" }}>
              <Calendar size={15} style={{ color: "#22c55e", flexShrink: 0, marginTop: 2 }} />
              <div>
                <p className="text-sm font-semibold mb-0.5" style={{ color: "#F0EAD8" }}>Next Transfer Date</p>
                <p className="text-xs" style={{ color: "rgba(240,234,216,.45)" }}>
                  Funds will be transferred on <strong style={{ color: "#22c55e" }}>{nextTransfer()}</strong>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl"
              style={{ background: "rgba(212,175,55,.04)", border: "1px solid rgba(212,175,55,.12)" }}>
              <RiWallet3Fill size={15} style={{ color: G, flexShrink: 0, marginTop: 2 }} />
              <div>
                <p className="text-sm font-semibold mb-0.5" style={{ color: "#F0EAD8" }}>How to Withdraw</p>
                <p className="text-xs" style={{ color: "rgba(240,234,216,.45)" }}>
                  After transfer to Main Wallet, go to <strong style={{ color: G }}>Withdraw</strong> page to request withdrawal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalaryWallet;
