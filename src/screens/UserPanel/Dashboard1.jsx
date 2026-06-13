import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Transactions from "./Transactions";
import StatCard from "../../components/Screen/UserPanel/StatCard";
import EarningsChart from "../../components/Screen/UserPanel/EarningsChart";
import ProfileCard from "../../components/Screen/UserPanel/ProfileCard";
import { getIncomeTotal, getTransactionHistory } from "../../api/auth.api";
import { setLoading } from "../../redux/slices/loadingSlice";
import { motion } from "framer-motion";
import { getIncomeTotalForAdmin, getTransactionHistoryForAdmin } from "../../api/admin.api";
import { AuthenticatedAdminRouters, AuthenticatedUserRouters } from "../../constants/routes";
import aiTradeBg from "../../assets/Landing/ai-trade.jpg";
import UserActivityProgress from "../../components/Screen/UserPanel/UserActivityProgress";
import MyAiAgentsCard from "../../components/Screen/UserPanel/MyAiAgentsCard";
import WalletCards from "../../components/Screen/UserPanel/WalletCards";
import { TrendingUp, ArrowRight } from "lucide-react";
import { RiRobot2Fill, RiTeamFill, RiUserFollowFill, RiUserUnfollowFill, RiStockFill, RiMoneyDollarCircleFill, RiArrowUpCircleFill, RiCoinsFill, RiGroupFill, RiBarChartFill, RiTrophyFill, RiExchangeDollarFill, RiBankFill, RiUserHeartFill, RiUserAddFill } from "react-icons/ri";

/* ── Brand tokens ── */
const G = "#D4AF37", GB = "#F4C542", C = "#00BFFF";
const card = "linear-gradient(145deg,#0a1f3a 0%,#061325 55%,#020B1E 100%)";
const hairline = `linear-gradient(90deg,transparent,${G} 40%,${C} 60%,transparent)`;

/* ── Section header ── */
const SectionTitle = ({ title, subtitle }) => (
  <div className="flex items-center gap-3 mb-4">
    <span style={{ width: 3, height: 22, borderRadius: 2, background: `linear-gradient(180deg,${G},${C})`, display: "block", flexShrink: 0 }} />
    <div>
      <h2 className="text-base font-bold" style={{ color: "#F0EAD8" }}>{title}</h2>
      {subtitle && <p className="text-xs" style={{ color: "rgba(240,234,216,.45)" }}>{subtitle}</p>}
    </div>
  </div>
);

const Dashboard1 = () => {
  const [transactionHistory, setTransactionHistory] = useState(null);
  const [totalIncome, setTotalIncome] = useState(null);
  const role = useSelector((s) => s?.isLoggedUser?.role);
  const user = useSelector((s) => s?.isLoggedUser?.data);
  const isAdmin = role && ["ADMIN", "SUPER-ADMIN", "MANAGER", "STAFF"].includes(role);
  const access = localStorage.getItem("authTokens");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchTx = async () => {
      try {
        dispatch(setLoading(true));
        const res = isAdmin ? await getTransactionHistoryForAdmin() : await getTransactionHistory();
        setTransactionHistory(res?.data);
      } catch (err) { console.log(err); }
      finally { dispatch(setLoading(false)); }
    };
    fetchTx();
  }, [role]);

  useEffect(() => {
    const fetchIncome = async () => {
      try {
        dispatch(setLoading(true));
        if (!isAdmin) {
          const res = await getIncomeTotal();
          if (res?.success && res?.data) setTotalIncome(res.data);
        } else {
          const res = await getIncomeTotalForAdmin();
          if (res?.success !== false && res) setTotalIncome(res);
          else setTotalIncome({});
        }
      } catch (err) { console.log(err); }
      finally { dispatch(setLoading(false)); }
    };
    fetchIncome();
  }, [dispatch, access, role]);

  /* ── User stat cards ── */
  const revenueOverview = useMemo(() => [
    { title: "Total Partners", value: `${Number(totalIncome?.partners ?? 0)}`, path: AuthenticatedUserRouters.MY_REFERRALS },
    { title: "Active Partners", value: `${Number(totalIncome?.totalActivePartnersWithBoth ?? 0)}`, path: AuthenticatedUserRouters.MY_REFERRALS, data: "active" },
    { title: "Inactive Partners", value: `${Number(totalIncome?.partnerInactive ?? 0)}`, path: AuthenticatedUserRouters.MY_REFERRALS, data: "inactive" },
    { title: "AI Agent Purchased Partners Total", value: `${Number(totalIncome?.partnersWithAiAgentOnly ?? 0)}`, path: AuthenticatedUserRouters.MY_REFERRALS },
    { title: "Total Downline Users", value: `${Number(totalIncome?.totalDownlineUsers ?? 0)}`, path: AuthenticatedUserRouters.MY_TEAM },
    { title: "Total Target Performance Range", value: `$ ${Number(totalIncome?.totalTrading ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.TRADING_INCOME_HISTORY },
    { title: "Today Target Performance Range", value: `$ ${Number(totalIncome?.todayTrading ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.TRADING_INCOME_HISTORY, data: "today" },
    { title: "Total Portfolio Performance Revenue Share", value: `$ ${Number(totalIncome?.totalLevel ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.LEVEL_INCOME_HISTORY },
    { title: "Today Portfolio Performance Revenue Share", value: `$ ${Number(totalIncome?.todayLevel ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.LEVEL_INCOME_HISTORY, data: "today" },
    { title: "Total Team Bonus", value: `$ ${Number(totalIncome?.totalTeamBonus ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.TEAM_BONUS_HISTORY },
    { title: "Today Team Bonus", value: `$ ${Number(totalIncome?.todayTeamBonus ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.TEAM_BONUS_HISTORY, data: "today" },
    { title: "Total Partner Acquisition Incentive", value: `$ ${Number(totalIncome?.totalReferral ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.REFERRAL_INCOME_HISTORY },
    { title: "Today Partner Acquisition Incentive", value: `$ ${Number(totalIncome?.todayReferral ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.REFERRAL_INCOME_HISTORY, data: "today" },
    { title: "Total Self Investment", value: `$ ${Number(totalIncome?.totalTransaction ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.INVESTMENT_HISTORY },
    { title: "Today Self Investment", value: `$ ${Number(totalIncome?.todayTransaction ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.INVESTMENT_HISTORY, data: "today" },
    { title: "Total AI Purchased Amount", value: `$ ${Number(totalIncome?.totalAiAgentPurchase ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.MY_AI_AGENTS },
    { title: "Total Team Transaction", value: `$ ${Number(totalIncome?.totalTeamTransaction ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.TRANSACTIONS },
    { title: "Today Team Transaction", value: `$ ${Number(totalIncome?.todayTeamTransaction ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.TRANSACTIONS, data: "today" },
    { title: "Total Withdrawals", value: `$ ${Number(totalIncome?.totalWithdraw ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.WITHDRAWAL_HISTORY },
    { title: "Today Withdrawals", value: `$ ${Number(totalIncome?.todayWithdraw ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.WITHDRAWAL_HISTORY, data: "today" },
    { title: "Total Income", value: `$ ${Number(totalIncome?.totalIncome ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.INCOME_HISTORY },
    { title: "Today Income", value: `$ ${Number(totalIncome?.todayIncome ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.INCOME_HISTORY, data: "today" },
    { title: "Rank Reward History", value: `$ ${Number(totalIncome?.totalRankReward ?? 0).toFixed(2)}`, path: AuthenticatedUserRouters.RANK_REWARD_HISTORY },
  ], [totalIncome]);

  /* ── Admin stat cards ── */
  const cardData = [
    { title: "All Users", value: `${Number(totalIncome?.users ?? 0)}`, path: AuthenticatedAdminRouters.ALL_USERS },
    { title: "Active Users", value: `${Number(totalIncome?.userActive ?? 0)}`, path: AuthenticatedAdminRouters.ALL_USERS, data: "active" },
    { title: "Inactive Users", value: `${Number(totalIncome?.userInactive ?? 0)}`, path: AuthenticatedAdminRouters.ALL_USERS, data: "inactive" },
    { title: "Today Income", value: `$ ${Number(totalIncome?.todayIncome ?? 0).toFixed(2)}`, path: AuthenticatedAdminRouters.INCOME_HISTORY, data: "today" },
    { title: "Total Income", value: `$ ${Number(totalIncome?.totalIncome ?? 0).toFixed(2)}`, path: AuthenticatedAdminRouters.INCOME_HISTORY },
    { title: "Today Partner Acquisition Incentive", value: `$ ${Number(totalIncome?.todayReferral ?? 0).toFixed(2)}`, path: AuthenticatedAdminRouters.REFERRAL_INCOME_HISTORY, data: "today" },
    { title: "Total Partner Acquisition Incentive", value: `$ ${Number(totalIncome?.totalReferral ?? 0).toFixed(2)}`, path: AuthenticatedAdminRouters.REFERRAL_INCOME_HISTORY },
    { title: "Today Withdraw", value: `$ ${Number(totalIncome?.todayWithdraw ?? 0).toFixed(2)}`, path: AuthenticatedAdminRouters.APPROVED_WITHDRAWAL_REQUEST, data: "today" },
    { title: "Total Withdraw", value: `$ ${Number(totalIncome?.totalWithdraw ?? 0).toFixed(2)}`, path: AuthenticatedAdminRouters.APPROVED_WITHDRAWAL_REQUEST },
    { title: "Today Team Bonus", value: `$ ${Number(totalIncome?.todayLevel ?? 0).toFixed(2)}`, path: AuthenticatedAdminRouters.LEVEL_INCOME_HISTORY, data: "today" },
    { title: "Total Team Bonus", value: `$ ${Number(totalIncome?.totalLevel ?? 0).toFixed(2)}`, path: AuthenticatedAdminRouters.LEVEL_INCOME_HISTORY },
    { title: "Total Portfolio Performance Revenue Share", value: `$ ${Number(totalIncome?.totalAiAgentSponsor ?? 0).toFixed(2)}`, path: AuthenticatedAdminRouters.LEVEL_INCOME_HISTORY },
    { title: "Today Transaction", value: `$ ${Number(totalIncome?.todayTransaction ?? 0).toFixed(2)}`, path: AuthenticatedAdminRouters.TOTAL_TRANSACTIONS, data: "today" },
    { title: "Total Transaction", value: `$ ${Number(totalIncome?.totalTransaction ?? 0).toFixed(2)}`, path: AuthenticatedAdminRouters.TOTAL_TRANSACTIONS },
  ];

  return (
    <div className="space-y-6 py-4">

      {/* ── Welcome banner (user only) ── */}
      {!isAdmin && (
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg,#0a1424 0%,#040914 100%)",
            border: "1px solid rgba(30,41,59,.6)",
            boxShadow: "0 0 15px rgba(30,58,138,.20)",
          }}
        >
          {/* top gold hairline */}
          <span
            aria-hidden
            className="absolute top-0 left-0 right-0 h-px pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(212,175,55,.55) 40%, rgba(244,213,124,.7) 50%, rgba(212,175,55,.55) 60%, transparent 100%)",
            }}
          />
          {/* bottom cyan hairline */}
          <span
            aria-hidden
            className="absolute bottom-0 left-0 right-0 h-px pointer-events-none opacity-60"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(0,191,255,.45) 50%, transparent 100%)",
            }}
          />
          {/* soft inner blue radial glow */}
          <span
            aria-hidden
            className="absolute -top-16 -right-12 w-48 h-48 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(30,58,138,.32) 0%, rgba(30,58,138,0) 65%)",
              filter: "blur(6px)",
            }}
          />
          <span
            aria-hidden
            className="absolute -bottom-20 -left-12 w-52 h-52 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(0,191,255,.10) 0%, rgba(0,191,255,0) 65%)",
              filter: "blur(8px)",
            }}
          />
          {/* faint constellation lines */}
          <svg
            aria-hidden
            className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.08]"
            viewBox="0 0 200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M10 30 L60 50 L120 25 L180 55 M40 90 L100 70 L150 95"
              stroke="#C4A46A"
              strokeWidth=".35"
              fill="none"
            />
            {[[10,30],[60,50],[120,25],[180,55],[40,90],[100,70],[150,95]].map(([x,y],i)=>(
              <circle key={i} cx={x} cy={y} r="1.1" fill="#F4C542" />
            ))}
          </svg>

          <div className="relative p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-1"
                style={{ color: "rgba(212,175,55,.6)", fontFamily: "monospace" }}>Welcome back</p>
              <h1 className="text-2xl sm:text-3xl font-black capitalize" style={{ color: "#F0EAD8" }}>
                {user?.username || "User"} 👋
              </h1>
              <p className="text-sm mt-1" style={{ color: "rgba(240,234,216,.5)" }}>
                ID: <span style={{ color: C, fontFamily: "monospace" }}>{user?.id || "-"}</span>
                &nbsp;·&nbsp;
                <span style={{ color: totalIncome?.totalIncome > 0 ? "#22c55e" : "rgba(240,234,216,.4)" }}>
                  Total Earned: ${Number(totalIncome?.totalIncome ?? 0).toFixed(2)}
                </span>
              </p>
            </div>
            <motion.button
              onClick={() => navigate(AuthenticatedUserRouters.BUY_AI_AGENT)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm flex-shrink-0"
              style={{ background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E", boxShadow: "0 4px 16px rgba(212,175,55,.25)" }}
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <RiRobot2Fill size={16} /> Portfolio Activation <ArrowRight size={14} />
            </motion.button>
          </div>
        </div>
      )}

      {/* ── AI Agents card ── */}
      {!isAdmin && <MyAiAgentsCard />}

      {/* ── Wallet cards ── */}
      {/* {!isAdmin && (
        <div>
          <SectionTitle title="My Wallets" subtitle="Your active wallet balances" />
          <WalletCards />
        </div>
      )} */}

      {/* ── Stats grid (user) ── */}
      {!isAdmin && totalIncome && (
        <div>
          <SectionTitle title="Overview" subtitle="Your complete earnings & team summary" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {revenueOverview.map((item, index) => {
              const cardKey = ["Active Partners", "AI Agent Purchased Partners Total", "Total Active Partners"].includes(item.title)
                ? `${item.title}-${totalIncome?.totalActivePartnersWithBoth ?? 0}-${index}`
                : `${item.title}-${index}`;
              return (
                <StatCard key={cardKey} title={item.title} value={item.value}
                  path={item.path} data={item.data} />
              );
            })}
          </div>
        </div>
      )}

      {/* ── AI Trade banner ── */}
      {!isAdmin && (
        <motion.div
          className="relative rounded-xl overflow-hidden cursor-pointer group"
          style={{ height: 260, backgroundImage: `url(${aiTradeBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
          onClick={() => navigate(AuthenticatedUserRouters.AI_TRADE)}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {/* top gold hairline */}
          <span
            aria-hidden
            className="absolute top-0 left-0 right-0 h-px pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(212,175,55,.55) 40%, rgba(244,213,124,.7) 50%, rgba(212,175,55,.55) 60%, transparent 100%)",
            }}
          />
          {/* bottom cyan hairline */}
          <span
            aria-hidden
            className="absolute bottom-0 left-0 right-0 h-px pointer-events-none opacity-60"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(0,191,255,.45) 50%, transparent 100%)",
            }}
          />
          {/* soft inner blue radial glow */}
          <span
            aria-hidden
            className="absolute -top-16 -right-12 w-64 h-64 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(30,58,138,.32) 0%, rgba(30,58,138,0) 65%)",
              filter: "blur(6px)",
            }}
          />
          <span
            aria-hidden
            className="absolute -bottom-20 -left-12 w-72 h-72 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(0,191,255,.10) 0%, rgba(0,191,255,0) 65%)",
              filter: "blur(8px)",
            }}
          />
          {/* faint constellation lines */}
          <svg
            aria-hidden
            className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.10]"
            viewBox="0 0 200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M10 30 L60 50 L120 25 L180 55 M40 90 L100 70 L150 95"
              stroke="#C4A46A"
              strokeWidth=".35"
              fill="none"
            />
            {[[10,30],[60,50],[120,25],[180,55],[40,90],[100,70],[150,95]].map(([x,y],i)=>(
              <circle key={i} cx={x} cy={y} r="1.1" fill="#F4C542" />
            ))}
          </svg>

          {/* hover gold sweep */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: "linear-gradient(90deg,rgba(212,175,55,.06),transparent)" }} />

          {/* Content */}
          <div className="relative z-10 h-full flex items-center px-6 sm:px-10">
            <div className="max-w-lg">
              {/* Live badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4"
                style={{ background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.3)" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: G }}>AI Trading Active</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black mb-2" style={{ color: "#F0EAD8" }}>
                AI Trading{" "}
                <span style={{ background: `linear-gradient(135deg,${G},${C})`, WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Platform
                </span>
              </h3>
              <p className="text-sm mb-5" style={{ color: "rgba(240,234,216,.55)" }}>
                Advanced AI algorithms for automated trading and maximum daily returns.
              </p>

              <motion.div
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-xl font-bold text-sm"
                style={{ background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E" }}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <RiRobot2Fill size={16} />
                Launch AI Trade Bot
                <ArrowRight size={14} />
              </motion.div>
            </div>

            {/* Right floating icon — admin coin style */}
            <div className="hidden lg:flex ml-auto">
              <motion.div
                className="relative w-28 h-28 rounded-full flex items-center justify-center"
                style={{
                  background:
                    "radial-gradient(circle at 30% 25%, #FFE9A8 0%, #E9C56C 22%, #C9A24C 48%, #8B6914 78%, #4A370E 100%)",
                  boxShadow:
                    "inset 0 -8px 14px rgba(0,0,0,.45), inset 0 8px 14px rgba(255,255,255,.18), inset 0 0 0 1px rgba(0,0,0,.25), 0 4px 14px rgba(0,0,0,.32)",
                  color: "#FFF6D2",
                }}
                animate={{ y: [0, -8, 0], rotate: [0, 2, 0] }}
                transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}>
                {/* top wet shine */}
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 50% at 50% 18%, rgba(255,243,200,.55) 0%, rgba(255,243,200,0) 65%)",
                    mixBlendMode: "screen",
                  }}
                />
                <RiRobot2Fill size={52} className="drop-shadow-[0_1px_1px_rgba(0,0,0,.55)]" style={{ color: "#FFF6D2", position: "relative", zIndex: 1 }} />
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}

      {/* ── Investment progress ── */}
      {!isAdmin && (
        <div>
          <SectionTitle title="Investment Progress" subtitle="Track your 2.5x trading goal & 4x income limit" />
          <UserActivityProgress
            totalInvestment={Number(totalIncome?.totalInvestment ?? totalIncome?.totalTransaction ?? 0)}
            totalIncome={totalIncome}
          />
        </div>
      )}

      {/* ── Admin stats grid ── */}
      {isAdmin && (
        <div>
          <SectionTitle title="Admin Overview" subtitle="Platform-wide statistics" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {cardData.map((item) => (
              <StatCard key={item.title} title={item.title} value={item.value}
                path={item.path} data={item.data} />
            ))}
          </div>
        </div>
      )}

      {/* ── Chart + Profile (user only) ── */}
      {!isAdmin && (
        <div>
          <SectionTitle title="Earnings & Profile" subtitle="Weekly earnings chart and your profile summary" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
            <div className="lg:col-span-2">
              <EarningsChart />
            </div>
            <div className="lg:col-span-1">
              <ProfileCard />
            </div>
          </div>
        </div>
      )}

      {/* ── Recent transactions ── */}
      <div>
        <SectionTitle title="Recent Transactions" subtitle="Latest activity on your account" />
        <Transactions history={transactionHistory} />
      </div>
    </div>
  );
};

export default Dashboard1;
