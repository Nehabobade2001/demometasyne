import React from "react";
import { useSelector } from "react-redux";
import { Wallet, TrendingUp, Briefcase, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { AuthenticatedUserRouters } from "../../../constants/routes";

const WalletCards = () => {
  const userInfo = useSelector((state) => state?.isLoggedUser?.data);
  const navigate = useNavigate();

  const tradingProfitWallet = userInfo?.wallets?.tradingProfitWallet || 0;
  const salaryIncomeWallet = userInfo?.wallets?.salaryIncomeWallet || 0;
  const mainWithdrawalWallet = userInfo?.wallets?.mainWithdrawalWallet || 0;

  const fmt = (n) => Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const wallets = [
    {
      name: "Target Performance Range Wallet",
      balance: tradingProfitWallet,
      icon: TrendingUp,
      accent: "#00BFFF",
      accentRgb: "0,191,255",
      description: "Daily target performance range is added here",
      note: "Transfers to Main Wallet on 1st of every month",
      route: AuthenticatedUserRouters.TRADING_PROFIT_WALLET,
      label: "View Details",
    },
    {
      name: "Salary Income Wallet",
      balance: salaryIncomeWallet,
      icon: Briefcase,
      accent: "#D4AF37",
      accentRgb: "212,175,55",
      description: "Monthly salary income is added here",
      note: "Transfers to Main Wallet on 1st of every month",
      route: AuthenticatedUserRouters.SALARY_WALLET,
      label: "View Details",
    },
    {
      name: "Main Withdrawal Wallet",
      balance: mainWithdrawalWallet,
      icon: Wallet,
      accent: "#22c55e",
      accentRgb: "34,197,94",
      description: "Available for withdrawal",
      note: "Funds from Target Performance Range & Salary Income wallets",
      route: AuthenticatedUserRouters.WITHDRAW,
      label: "Withdraw Now",
      isWithdrawable: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
      {wallets.map((wallet, index) => {
        const Icon = wallet.icon;
        return (
          <motion.div
            key={wallet.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => navigate(wallet.route)}
            className="relative rounded-xl overflow-hidden cursor-pointer group"
            style={{
              background: "linear-gradient(135deg, rgba(6,19,37,.97) 0%, rgba(2,11,30,1) 100%)",
              border: `1px solid rgba(${wallet.accentRgb},.2)`,
              boxShadow: `0 4px 24px rgba(0,8,20,.45)`,
              transition: "border-color .3s, box-shadow .3s, transform .3s",
            }}
            whileHover={{
              y: -4,
              transition: { type: "spring", stiffness: 300, damping: 20 },
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = `rgba(${wallet.accentRgb},.45)`;
              e.currentTarget.style.boxShadow = `0 8px 32px rgba(0,8,20,.5), 0 0 24px rgba(${wallet.accentRgb},.1)`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = `rgba(${wallet.accentRgb},.2)`;
              e.currentTarget.style.boxShadow = `0 4px 24px rgba(0,8,20,.45)`;
            }}
          >
            {/* Top accent line */}
            <span style={{ display: "block", height: "2px", background: `linear-gradient(90deg, transparent, ${wallet.accent}, transparent)` }} />

            {/* Subtle corner glow */}
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: `radial-gradient(circle, rgba(${wallet.accentRgb},.12), transparent 70%)` }} />

            <div className="p-5 sm:p-6 relative z-10">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{ background: `rgba(${wallet.accentRgb},.1)`, border: `1px solid rgba(${wallet.accentRgb},.25)` }}>
                  <Icon className="w-5 h-5" style={{ color: wallet.accent }} />
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold"
                  style={{ color: wallet.isWithdrawable ? "#22c55e" : "rgba(212,175,55,.6)" }}>
                  <span>{wallet.label}</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>

              {/* Name */}
              <p className="text-sm font-semibold mb-3" style={{ color: "rgba(240,234,216,.7)" }}>
                {wallet.name}
              </p>

              {/* Balance */}
              <div className="mb-4">
                <p className="text-xs mb-1" style={{ color: "rgba(240,234,216,.4)", fontFamily: "monospace", letterSpacing: ".08em" }}>
                  AVAILABLE BALANCE
                </p>
                <p className="text-3xl font-black" style={{ color: "#f0ead8" }}>
                  ${fmt(wallet.balance)}
                </p>
              </div>

              {/* Description */}
              <p className="text-xs mb-3" style={{ color: "rgba(240,234,216,.4)" }}>{wallet.description}</p>

              {/* Note box */}
              <div className="p-3 rounded-lg text-xs" style={{
                background: `rgba(${wallet.accentRgb},.06)`,
                border: `1px solid rgba(${wallet.accentRgb},.18)`,
                color: "rgba(240,234,216,.55)",
              }}>
                {wallet.note}
              </div>
            </div>

            {/* Bottom bar */}
            <motion.span
              className="absolute bottom-0 left-0 right-0 h-0.5"
              style={{ background: `linear-gradient(90deg, transparent, ${wallet.accent}, transparent)` }}
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.35 }}
            />
          </motion.div>
        );
      })}
    </div>
  );
};

export default WalletCards;
