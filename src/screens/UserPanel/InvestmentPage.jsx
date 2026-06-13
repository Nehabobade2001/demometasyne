import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setLoading } from "../../redux/slices/loadingSlice";
import InvestmentModal from "../../components/Screen/UserPanel/InvestmentModal";
import PlanCard from "../../components/Screen/UserPanel/PlanCard";
import DirectInvestmentCard from "../../components/Screen/UserPanel/DirectInvestmentCard";
import { getPackageInfo } from "../../api/user.api";
import { getMoneySymbol } from "../../utils/additionalFunc";
import { RiCoinsFill } from "react-icons/ri";

const InvestmentPage = () => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [plans, setPlans] = useState([]);

  const handleSelectPlan = (plan) => { setSelectedPlan(plan); setIsModalOpen(true); };
  const handleCloseModal = () => { setIsModalOpen(false); setSelectedPlan(null); };

  const fetchPackageInfo = async () => {
    try {
      dispatch(setLoading(true));
      const response = await getPackageInfo();
      const rawPlans = response?.data || response?.packages || response;
      if (!rawPlans || !Array.isArray(rawPlans)) { setPlans([]); return; }
      const transformed = rawPlans
        .filter((p) => p.status !== false)
        .map((p) => ({
          _id: p._id, id: p.id || p._id,
          title: p.title || "Plan",
          min: p.minAmount || p.min || 0,
          max: p.maxAmount === Infinity ? Infinity : p.maxAmount || p.max || Infinity,
          profitPercentage: p.percentage || p.profitPercentage || 0,
          perDayRoi: p.perDayRoi || 0,
          limit: "Up to 3X",
          recommended: p.title?.toLowerCase() === "standard" || p.recommended || false,
          status: p.status !== false,
          features: [
            `${p.percentage || p.profitPercentage || 0}% return on investment`,
            `Investment range: ${getMoneySymbol()}${p.minAmount || p.min || 0} – ${p.maxAmount === Infinity || p.max === Infinity ? "∞" : `${getMoneySymbol()}${p.maxAmount || p.max || 0}`}`,
            p.tags?.length ? `Tags: ${p.tags.join(", ")}` : "",
            `Per day ROI: ${getMoneySymbol()}${p.perDayRoi || 0}`,
            p.status ? "Active plan" : "Inactive plan",
          ].filter(Boolean),
        }));
      setPlans(transformed);
    } catch { setPlans([]); }
    finally { dispatch(setLoading(false)); }
  };

  useEffect(() => { fetchPackageInfo(); }, []);

  return (
    <div className="space-y-6 py-4">
      {/* Page header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.3)" }}>
          <RiCoinsFill size={22} style={{ color: "#D4AF37" }} />
        </div>
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "#F0EAD8" }}>Investment Plans</h1>
          <p className="text-sm" style={{ color: "rgba(240,234,216,.5)" }}>Choose a plan that fits your strategy and start earning.</p>
        </div>
      </div>

      {/* Direct Investment */}
      <div className="max-w-2xl w-full">
        <DirectInvestmentCard />
      </div>

      {/* Plans grid */}
      {plans.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} onSelect={handleSelectPlan} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 rounded-xl"
          style={{ background: "linear-gradient(145deg, #061325, #020B1E)", border: "1px solid rgba(212,175,55,.15)" }}>
          <RiCoinsFill size={48} style={{ color: "rgba(212,175,55,.25)", margin: "0 auto 12px" }} />
          <p className="text-base font-semibold" style={{ color: "rgba(212,175,55,.5)" }}>No investment plans available</p>
          <p className="text-sm mt-1" style={{ color: "rgba(240,234,216,.3)" }}>Please contact admin to set up plans</p>
        </div>
      )}

      {isModalOpen && <InvestmentModal plan={selectedPlan} onClose={handleCloseModal} />}
    </div>
  );
};

export default InvestmentPage;
