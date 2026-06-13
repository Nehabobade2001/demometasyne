/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import ReactApexChart from "react-apexcharts";
import { fetchCoinChartData } from "../../../api/extra.api";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";

const LiveMarketChart = ({ coinId, days = 30 }) => {
  const [series, setSeries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!coinId) return;
    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchCoinChartData(coinId, days);
        setSeries([{
          data: data.map((d) => ({ x: d[0], y: [d[1], d[2], d[3], d[4]] })),
        }]);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [coinId, days]);

  const options = {
    chart: {
      type: "candlestick",
      height: 340,
      background: "transparent",
      toolbar: {
        show: true,
        tools: { download: false, selection: true, zoom: true, zoomin: true, zoomout: true, pan: true },
      },
      animations: { enabled: true, speed: 400 },
    },
    theme: { mode: "dark" },
    xaxis: {
      type: "datetime",
      labels: { style: { colors: "rgba(240,234,216,.4)", fontSize: "11px" } },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      tooltip: { enabled: true },
      labels: {
        style: { colors: "rgba(240,234,216,.4)", fontSize: "11px" },
        formatter: (v) => `$${Number(v).toLocaleString()}`,
      },
    },
    grid: {
      borderColor: "rgba(212,175,55,.07)",
      strokeDashArray: 4,
    },
    plotOptions: {
      candlestick: {
        colors: { upward: "#22c55e", downward: "#ef4444" },
        wick: { useFillColor: true },
      },
    },
    tooltip: {
      theme: "dark",
      style: { fontSize: "12px" },
    },
  };

  if (isLoading) return (
    <div className="h-[340px] flex flex-col items-center justify-center gap-3">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>
        <Activity size={32} style={{ color: "#D4AF37" }} />
      </motion.div>
      <p className="text-sm font-medium" style={{ color: "rgba(212,175,55,.55)", fontFamily: "monospace" }}>
        Loading chart data...
      </p>
    </div>
  );

  if (error) return (
    <div className="h-[340px] flex flex-col items-center justify-center gap-2">
      <p className="text-sm" style={{ color: "#ef4444" }}>Failed to load chart</p>
      <p className="text-xs" style={{ color: "rgba(240,234,216,.35)" }}>{error}</p>
    </div>
  );

  return <ReactApexChart options={options} series={series} type="candlestick" height={340} />;
};

export default LiveMarketChart;
