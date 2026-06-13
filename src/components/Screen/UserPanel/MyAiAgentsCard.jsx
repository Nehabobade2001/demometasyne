import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setLoading } from "../../../redux/slices/loadingSlice";
import { getMyAiAgents } from "../../../api/user.api";
import { useNavigate } from "react-router-dom";
import { AuthenticatedUserRouters } from "../../../constants/routes";
import { Bot, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const MyAiAgentsCard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [myAgents, setMyAgents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => { fetchMyAgents(); }, []);

  const fetchMyAgents = async () => {
    try {
      setIsLoading(true);
      const response = await getMyAiAgents();
      setMyAgents(response?.success ? (response?.data || []) : []);
    } catch { setMyAgents([]); }
    finally { setIsLoading(false); }
  };

  const totalPurchased = myAgents.reduce((sum, a) => sum + Number(a?.purchaseAmount || a?.amount || 0), 0);
  const fmt = (n) => Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-xl overflow-hidden"
      style={{
        background: "linear-gradient(135deg, rgba(6,19,37,.97) 0%, rgba(2,11,30,1) 100%)",
        border: "1px solid rgba(212,175,55,.18)",
        boxShadow: "0 4px 24px rgba(0,8,20,.4)",
      }}
    >
      <span style={{ display: "block", height: "2px", background: "linear-gradient(90deg, transparent, #D4AF37 40%, #00BFFF 60%, transparent)" }} />

      <div className="p-4 sm:p-5">
        {isLoading ? (
          <div className="flex items-center justify-center py-4">
            <div className="w-5 h-5 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: "rgba(212,175,55,.5)", borderTopColor: "transparent" }} />
            <span className="ml-2 text-sm" style={{ color: "rgba(240,234,216,.4)" }}>Loading...</span>
          </div>
        ) : myAgents.length > 0 ? (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Left */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.25)" }}>
                <Bot className="w-5 h-5" style={{ color: "#D4AF37" }} />
              </div>
              <div>
                <p className="text-base font-bold" style={{ color: "#f0ead8" }}>Portfolio Activation</p>
                <p className="text-xs" style={{ color: "rgba(0,191,255,.65)" }}>
                  {myAgents.length} Agent{myAgents.length > 1 ? "s" : ""} Active
                </p>
              </div>
            </div>

            {/* Center */}
            <div className="text-center sm:text-left">
              <p className="text-xs mb-0.5" style={{ color: "rgba(240,234,216,.4)", fontFamily: "monospace", letterSpacing: ".08em" }}>
                TOTAL PURCHASED
              </p>
              <p className="text-xl font-black" style={{ color: "#f0ead8" }}>${fmt(totalPurchased)}</p>
            </div>

            {/* Right */}
            <motion.button
              onClick={() => navigate(AuthenticatedUserRouters.MY_AI_AGENTS)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              style={{ background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.28)", color: "#D4AF37" }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(212,175,55,.18)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(212,175,55,.1)"; }}
            >
              View All <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(240,234,216,.04)", border: "1px solid rgba(240,234,216,.08)" }}>
                <Bot className="w-5 h-5" style={{ color: "rgba(240,234,216,.3)" }} />
              </div>
              <div>
                <p className="text-base font-bold" style={{ color: "#f0ead8" }}>Portfolio Activation</p>
                <p className="text-xs" style={{ color: "rgba(240,234,216,.4)" }}>No portfolio activated yet</p>
              </div>
            </div>
            <motion.button
              onClick={() => navigate(AuthenticatedUserRouters.BUY_AI_AGENT)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold"
              style={{ background: "linear-gradient(135deg, #b78f1c, #D4AF37)", color: "#020B1E" }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Activate Portfolio <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default MyAiAgentsCard;
