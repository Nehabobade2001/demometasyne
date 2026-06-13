import React, { useEffect, useState, useMemo } from "react";
import { fetchCoinMarkets } from "../../../api/extra.api";
import { setLoading } from "../../../redux/slices/loadingSlice";
import { getAllTradingIncomeHistory, tradeInAi } from "../../../api/user.api";
import { useDispatch, useSelector } from "react-redux";
import LiveMarketChart from "./LiveMarketChart";
import CoinListItem from "./CoinListItem";
import DataTable from "./DataTable";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { Search, TrendingUp, Clock, CheckCircle, Activity } from "lucide-react";
import { RiRobot2Fill, RiStockFill } from "react-icons/ri";
import { motion } from "framer-motion";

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

const Card = ({ children, style = {}, className = "" }) => (
  <div className={className} style={{ background: MS.card, border: `1px solid ${MS.border}`, borderRadius: 14, overflow: "hidden", boxShadow: "0 4px 28px rgba(0,8,20,.5)", ...style }}>
    <div style={{ height: 2, background: MS.hairline }} />
    {children}
  </div>
);

const AiTrade = () => {
  const [countdownTime, setCountdownTime] = useState(0);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const [allCoins, setAllCoins] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [timeframe, setTimeframe] = useState("30");
  const dispatch = useDispatch();
  const todayRoiCollected = useSelector((state) => state?.isLoggedUser?.data?.todayRoiCollected);
  const [allTradingIncomeHistory, setAllTradingIncomeHistory] = useState([]);
  const location = useLocation();
  const data = location?.state;

  const fetchAllTradingIncomeHistory = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getAllTradingIncomeHistory();
      if (response?.success) setAllTradingIncomeHistory(response?.data?.history);
      else { setAllTradingIncomeHistory([]); toast.error(response?.message || "Something went wrong"); }
    } catch (err) { console.log(err); }
    finally { dispatch(setLoading(false)); }
  };

  useEffect(() => { fetchAllTradingIncomeHistory(); }, []);

  const filteredIncomeHistory = data === "today"
    ? allTradingIncomeHistory.filter((item) => {
        const d = new Date(item.createdAt);
        const now = new Date();
        return d.getDate() === now.getDate() && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      })
    : allTradingIncomeHistory;

  const columns = [
    { header: "S/N", accessor: "_id", cell: (_, i) => <span style={{ color: MS.text }}>{i + 1}</span> },
    { header: "User ID", accessor: "id", cell: (row) => <span style={{ color: MS.text }}>{row?.user?.username || "N/A"}</span>, searchValue: (row) => row?.user?.username },
    { header: "Package", accessor: "package.title", cell: (row) => <span style={{ color: MS.text }}>{row?.package?.title || "N/A"}</span>, searchValue: (row) => row?.package?.title },
    { header: "Amount", accessor: "amount", cell: (row) => <span style={{ color: MS.text }}>$ {row?.amount}</span> },
    { header: "Income", accessor: "income", cell: (row) => <span style={{ color: "#22c55e", fontWeight: 700 }}>$ {row?.income?.toFixed(2)}</span> },
    { header: "Percentage", accessor: "percentage", cell: (row) => <span style={{ color: MS.goldBr }}>{row?.percentage?.toFixed(2)}%</span> },
    { header: "Reward Paid", accessor: "rewardPaid", cell: (row) => <span style={{ color: MS.text }}>{row?.rewardPaid}</span> },
    {
      header: "Status", accessor: "status",
      cell: (row) => (
        <span style={{
          color: row?.status === "Completed" ? "#22c55e" : "#F4C542",
          fontWeight: 600,
          padding: "2px 10px", borderRadius: 999,
          background: row?.status === "Completed" ? "rgba(34,197,94,.1)" : "rgba(244,197,66,.1)",
          border: `1px solid ${row?.status === "Completed" ? "rgba(34,197,94,.3)" : "rgba(244,197,66,.3)"}`,
          fontSize: ".75rem",
        }}>{row?.status}</span>
      ),
    },
    { header: "Date", accessor: "createdAt", cell: (row) => <span style={{ color: MS.muted, fontSize: ".78rem" }}>{new Date(row?.createdAt).toLocaleString()}</span> },
  ];

  const getTimeUntil530AMIST = () => {
    const now = new Date();
    const utcNow = now.getTime();
    const utcYear = now.getUTCFullYear(), utcMonth = now.getUTCMonth(), utcDate = now.getUTCDate();
    const todayMidnightUTC = new Date(Date.UTC(utcYear, utcMonth, utcDate, 0, 0, 0, 0));
    const nextMidnightUTC = utcNow >= todayMidnightUTC.getTime()
      ? new Date(Date.UTC(utcYear, utcMonth, utcDate + 1, 0, 0, 0, 0))
      : todayMidnightUTC;
    return Math.max(0, Math.min(Math.floor((nextMidnightUTC.getTime() - utcNow) / 1000), 86400));
  };

  useEffect(() => { setCountdownTime(getTimeUntil530AMIST()); }, []);
  useEffect(() => {
    const interval = setInterval(() => {
      setCountdownTime((prev) => prev > 1 ? prev - 1 : getTimeUntil530AMIST());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeframeOptions = [
    { label: "24H", value: "1" }, { label: "7D", value: "7" },
    { label: "1M", value: "30" }, { label: "3M", value: "90" },
  ];

  const fetchAllCoins = async () => {
    dispatch(setLoading(true));
    try {
      const d = await fetchCoinMarkets();
      setAllCoins(d);
      setSelectedCoin(d?.[0]);
    } catch (err) { console.log(err); }
    finally { dispatch(setLoading(false)); }
  };

  useEffect(() => {
    fetchAllCoins();
    const interval = setInterval(fetchAllCoins, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setIsButtonDisabled(todayRoiCollected === true);
  }, [todayRoiCollected]);

  const handleAiTradeClick = async () => {
    dispatch(setLoading(true));
    try {
      const res = await tradeInAi();
      if (res?.success) { toast.success(res?.message || "Trade executed!"); setIsButtonDisabled(true); }
      else toast.error(res?.message || "Something went wrong");
    } catch (error) { console.error(error); }
    finally { dispatch(setLoading(false)); }
  };

  const formatCountdown = (s) => {
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const filteredCoins = useMemo(() =>
    allCoins?.filter((c) =>
      c?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c?.symbol?.toLowerCase().includes(searchTerm.toLowerCase())
    ), [allCoins, searchTerm]);

  const activeLabel = timeframeOptions.find((o) => o.value === timeframe)?.label || `${timeframe}D`;

  return (
    <div className="space-y-5 py-4">

      {/* Page header */}
      <div className="flex items-center gap-4">
        <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <RiRobot2Fill size={24} style={{ color: MS.gold }} />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" style={{ color: MS.text }}>AI Trading Platform</h1>
          <p className="text-sm" style={{ color: MS.muted }}>Live market data · Automated AI trading · Daily profit collection</p>
        </div>
        {/* Live badge */}
        <div className="ml-auto hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{ background: "rgba(34,197,94,.08)", border: "1px solid rgba(34,197,94,.25)" }}>
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs font-semibold text-green-400 uppercase tracking-wide">Live</span>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">

        {/* Left — chart + trade button */}
        <div className="lg:col-span-2 space-y-4">

          {/* Chart card */}
          <Card>
            <div className="p-4 sm:p-5">
              {/* Chart header */}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-4">
                {selectedCoin && (
                  <div className="flex items-center gap-3">
                    <img src={selectedCoin.image} alt={selectedCoin.name} className="w-9 h-9 rounded-full" style={{ border: "1px solid rgba(212,175,55,.3)" }} />
                    <div>
                      <p className="font-bold text-base" style={{ color: MS.text }}>
                        {selectedCoin.name}
                        <span className="ml-2 text-sm font-medium" style={{ color: MS.muted }}>
                          ({selectedCoin.symbol?.toUpperCase()})
                        </span>
                      </p>
                      <p className="text-xs" style={{ color: "rgba(212,175,55,.55)" }}>Last {activeLabel}</p>
                    </div>
                    {/* Price */}
                    <div className="ml-2">
                      <p className="text-lg font-black" style={{ color: MS.goldBr }}>
                        ${selectedCoin.current_price?.toLocaleString()}
                      </p>
                      <p className={`text-xs font-semibold ${selectedCoin.price_change_percentage_24h >= 0 ? "text-green-400" : "text-red-400"}`}>
                        {selectedCoin.price_change_percentage_24h >= 0 ? "▲" : "▼"} {Math.abs(selectedCoin.price_change_percentage_24h)?.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                )}

                {/* Timeframe buttons */}
                <div className="flex items-center gap-1 p-1 rounded-lg" style={{ background: "rgba(212,175,55,.06)", border: "1px solid rgba(212,175,55,.15)" }}>
                  {timeframeOptions.map((opt) => (
                    <button key={opt.value} onClick={() => setTimeframe(opt.value)}
                      className="px-3 py-1.5 text-xs font-bold rounded-md transition-all"
                      style={timeframe === opt.value
                        ? { background: "linear-gradient(135deg,#b78f1c,#D4AF37)", color: "#020B1E" }
                        : { color: MS.muted, background: "transparent" }
                      }
                      onMouseEnter={e => { if (timeframe !== opt.value) e.currentTarget.style.color = MS.gold; }}
                      onMouseLeave={e => { if (timeframe !== opt.value) e.currentTarget.style.color = MS.muted; }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <LiveMarketChart coinId={selectedCoin?.id} days={timeframe} />
            </div>
          </Card>

          {/* AI Trade button card */}
          <Card>
            <div className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <Activity size={18} style={{ color: MS.gold }} />
                <p className="font-semibold text-sm" style={{ color: MS.text }}>Daily AI Trade Execution</p>
                <span className="ml-auto text-xs px-2.5 py-1 rounded-full"
                  style={{ background: isButtonDisabled ? "rgba(34,197,94,.1)" : "rgba(212,175,55,.1)", border: `1px solid ${isButtonDisabled ? "rgba(34,197,94,.3)" : "rgba(212,175,55,.3)"}`, color: isButtonDisabled ? "#22c55e" : MS.gold }}>
                  {isButtonDisabled ? "✓ Collected Today" : "Available"}
                </span>
              </div>

              <motion.button
                onClick={handleAiTradeClick}
                disabled={isButtonDisabled}
                className="w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-3 transition-all"
                style={isButtonDisabled
                  ? { background: "rgba(34,197,94,.08)", border: "1px solid rgba(34,197,94,.25)", color: "#22c55e", cursor: "not-allowed" }
                  : { background: "linear-gradient(135deg,#b78f1c,#D4AF37)", color: "#020B1E", boxShadow: "0 4px 20px rgba(212,175,55,.3)", cursor: "pointer" }
                }
                whileHover={!isButtonDisabled ? { scale: 1.02 } : {}}
                whileTap={!isButtonDisabled ? { scale: 0.98 } : {}}
              >
                {isButtonDisabled
                  ? <><CheckCircle size={20} /><span>Today's Profit Collected</span></>
                  : <><TrendingUp size={20} /><span>Collect Today's Profit</span></>
                }
                {/* Countdown */}
                <span className="ml-auto flex items-center gap-1.5 px-3 py-1 rounded-lg text-sm font-mono"
                  style={{ background: isButtonDisabled ? "rgba(34,197,94,.15)" : "rgba(0,0,0,.2)", color: isButtonDisabled ? "#22c55e" : "#020B1E" }}>
                  <Clock size={13} />
                  {formatCountdown(countdownTime)}
                </span>
              </motion.button>

              <p className="text-xs mt-3 text-center" style={{ color: MS.muted }}>
                Next reset at 5:30 AM IST · Profit credited to Trading Profit Wallet
              </p>
            </div>
          </Card>
        </div>

        {/* Right — coin list */}
        <div className="lg:col-span-1">
          <Card style={{ height: 620 }}>
            <div className="p-4 flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center gap-2 mb-3">
                <RiStockFill size={16} style={{ color: MS.gold }} />
                <p className="text-sm font-semibold" style={{ color: MS.text }}>Live Markets</p>
                <span className="ml-auto text-xs" style={{ color: MS.muted }}>{filteredCoins?.length} coins</span>
              </div>

              {/* Search */}
              <div className="relative mb-3">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "rgba(212,175,55,.5)" }} />
                <input
                  type="text"
                  placeholder="Search coin..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg text-sm outline-none"
                  style={{ background: "rgba(212,175,55,.05)", border: "1px solid rgba(212,175,55,.2)", color: MS.text }}
                  onFocus={e => e.target.style.borderColor = "rgba(212,175,55,.5)"}
                  onBlur={e => e.target.style.borderColor = "rgba(212,175,55,.2)"}
                />
              </div>

              {/* Coin list */}
              <div className="flex-1 overflow-y-auto space-y-0.5 hide-scrollbar">
                {filteredCoins?.map((coin, i) => (
                  <CoinListItem key={i} coin={coin} onSelect={setSelectedCoin} isSelected={selectedCoin?.id === coin.id} />
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Trading history table */}
      <DataTable
        title="Trading Profit Income History"
        columns={columns}
        data={filteredIncomeHistory}
        pageSize={10}
      />
    </div>
  );
};

export default AiTrade;
