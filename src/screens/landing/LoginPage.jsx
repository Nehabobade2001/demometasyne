import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Swal from "sweetalert2";
import { useState } from "react";
import { motion } from "framer-motion";
import { AuthenticatedUserRouters, LandingRouters } from "../../constants/routes";
import { loginUser } from "../../redux/slices/authSlice";
import { getWalletAddress } from "../../utils/additionalFunc";
import { setLoading } from "../../redux/slices/loadingSlice";
import { loginUserApi } from "../../api/auth.api";
import WalletOptionModal from "../../components/Screen/Landing/WalletOptionModal";
import { toast } from "react-toastify";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Wallet, Shield, TrendingUp, Users, Zap } from "lucide-react";
import { RiRobot2Fill, RiStockFill, RiTeamFill, RiShieldCheckLine } from "react-icons/ri";
import AuthSplitLogo from "../../components/UI/AuthSplitLogo";

/* ── Brand tokens ── */
const G = "#D4AF37", GB = "#F4C542", C = "#00BFFF";

/* ── Shared input style ── */
const inputCls = "w-full px-4 py-3.5 rounded-xl text-sm outline-none transition-all";
const inputStyle = (focused) => ({
  background: "rgba(212,175,55,.05)",
  border: `1px solid ${focused ? "rgba(212,175,55,.55)" : "rgba(212,175,55,.2)"}`,
  color: "#F0EAD8",
});

/* ── Left brand panel ── */
const BrandPanel = ({ title, subtitle }) => {
  const features = [
    { icon: <RiRobot2Fill size={18} />, label: "AI-Powered Trading Bots", color: G },
    { icon: <RiStockFill size={18} />, label: "Daily Trading Profits", color: "#22c55e" },
    { icon: <RiTeamFill size={18} />, label: "5-Level Sponsor Income", color: C },
    { icon: <RiShieldCheckLine size={18} />, label: "BSC Blockchain Security", color: "#a78bfa" },
  ];

  return (
    <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
      style={{ background: "linear-gradient(145deg,#000814 0%,#020B1E 40%,#061325 70%,#020B1E 100%)" }}>

      {/* Grid bg */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: `linear-gradient(rgba(212,175,55,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,191,255,.03) 1px,transparent 1px)`, backgroundSize: "48px 48px" }} />

      {/* Gold orb */}
      <motion.div className="absolute top-20 right-20 w-64 h-64 rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(212,175,55,.12),transparent 70%)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="absolute bottom-32 left-10 w-48 h-48 rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(0,191,255,.1),transparent 70%)" }}
        animate={{ scale: [1.1, 1, 1.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />

      {/* Top: Logo */}
      <motion.div className="relative z-10" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <AuthSplitLogo iconSize={56} wordmarkHeight={100} tagline="CAPITAL · INTELLIGENCE" />
      </motion.div>

      {/* Center: Headline */}
      <motion.div className="relative z-10 space-y-6"
        initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
        <div>
          <h2 className="text-5xl font-black leading-tight mb-3" style={{ color: "#F0EAD8" }}>
            {title}<br />
            <span style={{
              background: `linear-gradient(135deg,${G} 0%,${GB} 50%,${C} 100%)`,
              WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent"
            }}>
              {subtitle}
            </span>
          </h2>
          <p className="text-base" style={{ color: "rgba(240,234,216,.55)" }}>
            AI-powered capital intelligence platform for the next generation of investors.
          </p>
        </div>

        {/* Features */}
        <div className="space-y-3">
          {features.map((f, i) => (
            <motion.div key={i}
              className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{ background: "rgba(212,175,55,.04)", border: "1px solid rgba(212,175,55,.1)" }}
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              whileHover={{ borderColor: "rgba(212,175,55,.3)", background: "rgba(212,175,55,.08)" }}>
              <span style={{ color: f.color }}>{f.icon}</span>
              <span className="text-sm font-medium" style={{ color: "rgba(240,234,216,.75)" }}>{f.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bottom: tagline */}
      <motion.p className="relative z-10 text-sm" style={{ color: "rgba(212,175,55,.45)", fontFamily: "monospace", letterSpacing: ".1em" }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
        metasynexa.com · CAPITAL · INTELLIGENCE
      </motion.p>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════ */
const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [payload, setPayload] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState(null);

  const getWalletAddressConnect = async (type) => {
    try {
      dispatch(setLoading(true));
      const response = await getWalletAddress(type);
      handleLogin(response);
    } catch (error) {
      Swal.fire({ icon: "error", title: "Wallet Connect Failed", text: error?.response?.data?.message || error.message, background: "#061325", color: "#F0EAD8", confirmButtonColor: G });
      dispatch(setLoading(false));
    }
  };

  const handleLogin = async (walletAddress) => {
    try {
      setIsLoading(true); dispatch(setLoading(true));
      const res = await loginUserApi({ walletAddress });
      if (res?.success) {
        await dispatch(loginUser({ token: res.token, userId: res.data?._id, role: res.data?.role, data: res.data }));
        Swal.fire({ icon: "success", title: "Login Successful", text: "Welcome back!", timer: 2000, showConfirmButton: false, background: "#061325", color: "#F0EAD8" })
          .then(() => navigate(AuthenticatedUserRouters.DASHBOARD));
      } else toast.error(res?.message || "Something went wrong");
    } catch (error) {
      Swal.fire({ icon: "error", title: "Login Failed", text: error?.response?.data?.message || error.message, background: "#061325", color: "#F0EAD8", confirmButtonColor: G });
    } finally { setIsLoading(false); dispatch(setLoading(false)); }
  };

  const handleSubmit = async () => {
    if (!payload.email || !payload.password) { toast.error("Please fill in all fields"); return; }
    setIsLoading(true); dispatch(setLoading(true));
    try {
      const res = await loginUserApi(payload);
      if (res?.success) {
        await dispatch(loginUser({ token: res.token, userId: res.data?._id, role: res.data?.role, data: res.data }));
        Swal.fire({ icon: "success", title: "Login Successful", text: "Welcome back!", timer: 2000, showConfirmButton: false, background: "#061325", color: "#F0EAD8" })
          .then(() => navigate(AuthenticatedUserRouters.DASHBOARD));
      } else toast.error(res?.message || "Something went wrong");
    } catch (error) {
      Swal.fire({ icon: "error", title: "Login Failed", text: error?.response?.data?.message || error.message, background: "#061325", color: "#F0EAD8", confirmButtonColor: G });
    } finally { setIsLoading(false); dispatch(setLoading(false)); }
  };

  return (
    <>
      <WalletOptionModal hide={() => setShowWalletModal(false)} connectWallet={getWalletAddressConnect} show={showWalletModal} />

      <div className="min-h-screen flex" style={{ background: "#020B1E" }}>
        <BrandPanel title="BORN TO CREATE" subtitle="MILLIONAIRES" />

        {/* Right: Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-8"
          style={{ background: "linear-gradient(145deg,#020B1E 0%,#061325 100%)" }}>
          <motion.div className="w-full max-w-md"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>

            {/* Mobile logo */}
            <div className="lg:hidden flex justify-center mb-8">
              <AuthSplitLogo iconSize={50} wordmarkHeight={86} tagline="CAPITAL · INTELLIGENCE" />
            </div>

            {/* Card */}
            <div className="rounded-2xl overflow-hidden"
              style={{ background: "linear-gradient(145deg,#0a1f3a,#061325,#020B1E)", border: "1px solid rgba(212,175,55,.25)", boxShadow: "0 20px 60px rgba(0,8,20,.6)" }}>
              <div style={{ height: 3, background: `linear-gradient(90deg,transparent,${G} 40%,${C} 60%,transparent)` }} />

              <div className="p-7 sm:p-8">
                {/* Header */}
                <div className="text-center mb-7">
                  <h2 className="text-2xl font-black mb-1" style={{ color: "#F0EAD8" }}>Welcome Back</h2>
                  <p className="text-sm" style={{ color: "rgba(240,234,216,.5)" }}>Sign in to your MetaSynexa account</p>
                </div>

                {/* Form */}
                <div className="space-y-4">
                  {/* Email */}
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold mb-1.5 uppercase tracking-wider"
                      style={{ color: "rgba(212,175,55,.7)" }}>
                      <Mail size={12} /> Email Address
                    </label>
                    <input type="email" placeholder="Enter your email"
                      className={inputCls} style={inputStyle(focused === "email")}
                      value={payload.email} onChange={(e) => setPayload({ ...payload, email: e.target.value })}
                      onFocus={() => setFocused("email")} onBlur={() => setFocused(null)} />
                  </div>

                  {/* Password */}
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold mb-1.5 uppercase tracking-wider"
                      style={{ color: "rgba(212,175,55,.7)" }}>
                      <Lock size={12} /> Password
                    </label>
                    <div className="relative">
                      <input type={showPassword ? "text" : "password"} placeholder="Enter your password"
                        className={inputCls} style={{ ...inputStyle(focused === "password"), paddingRight: 44 }}
                        value={payload.password} onChange={(e) => setPayload({ ...payload, password: e.target.value })}
                        onFocus={() => setFocused("password")} onBlur={() => setFocused(null)} />
                      <button type="button" onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                        style={{ color: "rgba(212,175,55,.5)" }}>
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* Login button */}
                  <motion.button onClick={handleSubmit} disabled={isLoading}
                    className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 mt-2"
                    style={!isLoading
                      ? { background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E", boxShadow: "0 4px 20px rgba(212,175,55,.3)" }
                      : { background: "rgba(212,175,55,.1)", color: "rgba(240,234,216,.4)", cursor: "not-allowed" }
                    }
                    whileHover={!isLoading ? { scale: 1.02 } : {}} whileTap={!isLoading ? { scale: 0.98 } : {}}>
                    {isLoading
                      ? <><div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: "#020B1E", borderTopColor: "transparent" }} /><span>Signing In...</span></>
                      : <><Zap size={15} /><span>Login to Account</span><ArrowRight size={14} /></>
                    }
                  </motion.button>

                  {/* Divider */}
                  <div className="flex items-center gap-3 py-1">
                    <div className="flex-1 h-px" style={{ background: "rgba(212,175,55,.15)" }} />
                    <span className="text-xs" style={{ color: "rgba(240,234,216,.35)" }}>OR</span>
                    <div className="flex-1 h-px" style={{ background: "rgba(212,175,55,.15)" }} />
                  </div>

                  {/* Wallet connect */}
                  <motion.button onClick={() => setShowWalletModal(true)}
                    className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
                    style={{ background: "rgba(0,191,255,.06)", border: "1px solid rgba(0,191,255,.25)", color: C }}
                    whileHover={{ scale: 1.02, background: "rgba(0,191,255,.12)" }} whileTap={{ scale: 0.98 }}>
                    <Wallet size={15} /> Connect Wallet
                  </motion.button>
                </div>

                {/* Footer */}
                <div className="text-center mt-6 pt-5" style={{ borderTop: "1px solid rgba(212,175,55,.1)" }}>
                  <p className="text-sm" style={{ color: "rgba(240,234,216,.45)" }}>
                    New to MetaSynexa?{" "}
                    <Link to={LandingRouters.USER_REGISTER}
                      className="font-bold transition-colors"
                      style={{ color: G }}
                      onMouseEnter={e => e.target.style.color = GB}
                      onMouseLeave={e => e.target.style.color = G}>
                      Create an account →
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            {/* Security note */}
            <p className="text-center text-xs mt-4 flex items-center justify-center gap-1.5"
              style={{ color: "rgba(240,234,216,.3)" }}>
              <Shield size={12} style={{ color: "rgba(212,175,55,.4)" }} />
              Your data is securely encrypted and protected
            </p>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
