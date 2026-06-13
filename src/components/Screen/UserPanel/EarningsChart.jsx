import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from "chart.js";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { getMoneySymbol } from "../../../utils/additionalFunc";
import { setLoading } from "../../../redux/slices/loadingSlice";
import { getIncomeWeakData } from "../../../api/user.api";
import { TrendingUp, Activity } from "lucide-react";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const EarningsChart = () => {
  const dispatch = useDispatch();
  const [chartData, setChartData] = useState({ labels: [], datasets: [] });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        dispatch(setLoading(true));
        setIsLoading(true);
        const response = await getIncomeWeakData();
        const rawData = response?.data || [];
        const labels = rawData.map((item) => item.date);
        const dataPoints = rawData.map((item) => parseFloat(item.count.toFixed(2)));
        setChartData({
          labels,
          datasets: [{
            label: `Earnings (${getMoneySymbol()})`,
            data: dataPoints,
            borderColor: "#D4AF37",
            backgroundColor: (context) => {
              const ctx = context.chart.ctx;
              const gradient = ctx.createLinearGradient(0, 0, 0, 300);
              gradient.addColorStop(0, "rgba(212,175,55,.35)");
              gradient.addColorStop(0.6, "rgba(212,175,55,.08)");
              gradient.addColorStop(1, "rgba(212,175,55,0)");
              return gradient;
            },
            tension: 0.4,
            fill: true,
            pointBackgroundColor: "#F4C542",
            pointBorderColor: "#020B1E",
            pointBorderWidth: 2,
            pointHoverRadius: 7,
            pointRadius: 4,
            borderWidth: 2.5,
          }],
        });
      } catch (err) {
        console.error(err);
      } finally {
        dispatch(setLoading(false));
        setIsLoading(false);
      }
    };
    fetch();
  }, [dispatch]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "rgba(6,19,37,.96)",
        titleColor: "#F4C542",
        bodyColor: "#f0ead8",
        borderColor: "rgba(212,175,55,.35)",
        borderWidth: 1,
        cornerRadius: 10,
        displayColors: false,
        callbacks: { label: (ctx) => `Earnings: ${getMoneySymbol()}${ctx.parsed.y}` },
      },
    },
    interaction: { intersect: false, mode: "index" },
    scales: {
      x: {
        grid: { color: "rgba(212,175,55,.07)", drawTicks: false },
        ticks: { color: "rgba(240,234,216,.45)", font: { size: 11 } },
        border: { color: "rgba(212,175,55,.15)" },
      },
      y: {
        grid: { color: "rgba(212,175,55,.07)", drawTicks: false },
        ticks: { color: "rgba(240,234,216,.45)", font: { size: 11 }, callback: (v) => getMoneySymbol() + v },
        border: { color: "rgba(212,175,55,.15)" },
      },
    },
  };

  return (
    <motion.div className="relative" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="rounded-xl overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(6,19,37,.97) 0%, rgba(2,11,30,1) 100%)",
          border: "1px solid rgba(212,175,55,.18)",
          boxShadow: "0 4px 24px rgba(0,8,20,.4)",
        }}>
        {/* Top hairline */}
        <span style={{ display: "block", height: "2px", background: "linear-gradient(90deg, transparent, #D4AF37 40%, #00BFFF 60%, transparent)" }} />

        {/* Header */}
        <div className="flex items-center justify-between p-5 sm:p-6"
          style={{ borderBottom: "1px solid rgba(212,175,55,.1)" }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.25)" }}>
              <TrendingUp className="w-5 h-5" style={{ color: "#D4AF37" }} />
            </div>
            <div>
              <h3 className="text-base font-bold" style={{ color: "#f0ead8" }}>Earnings Overview</h3>
              <p className="text-xs" style={{ color: "rgba(240,234,216,.45)" }}>Weekly profit trajectory</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{ background: "rgba(34,197,94,.08)", border: "1px solid rgba(34,197,94,.25)" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-semibold text-green-400 uppercase tracking-wide">Live</span>
          </div>
        </div>

        {/* Chart */}
        <div className="p-5 sm:p-6">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div key="loading" className="h-72 flex items-center justify-center"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="text-center">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>
                    <Activity className="w-10 h-10 mx-auto mb-3" style={{ color: "#D4AF37" }} />
                  </motion.div>
                  <p className="text-sm" style={{ color: "rgba(212,175,55,.5)", fontFamily: "monospace" }}>Loading data...</p>
                </div>
              </motion.div>
            ) : (
              <motion.div key="chart" className="h-72"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                <Line data={chartData} options={options} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="px-5 pb-4 flex justify-between items-center"
          style={{ borderTop: "1px solid rgba(212,175,55,.08)" }}>
          <span className="text-xs" style={{ color: "rgba(212,175,55,.35)", fontFamily: "monospace" }}>AI-POWERED ANALYTICS</span>
          <span className="text-xs" style={{ color: "rgba(0,191,255,.35)", fontFamily: "monospace" }}>METASYNEXA</span>
        </div>
      </div>
    </motion.div>
  );
};

export default EarningsChart;
