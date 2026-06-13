import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useEffect, useState, useRef } from "react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";
import { getWalletAddress } from "../../utils/additionalFunc";
import { emailValidator, nameValidator, phoneValidator, validateWalletAddress } from "../../utils/inputValidator";
import WalletOptionModal from "../../components/Screen/Landing/WalletOptionModal";
import { createUserApi, validateReferralCode } from "../../api/auth.api";
import { loginUser } from "../../redux/slices/authSlice";
import { setLoading } from "../../redux/slices/loadingSlice";
import { AuthenticatedUserRouters, LandingRouters } from "../../constants/routes";
import { Wallet, Mail, Lock, User, Phone, Globe, Eye, EyeOff, ArrowRight, Shield, CheckCircle, AlertCircle, Zap } from "lucide-react";
import { RiRobot2Fill, RiStockFill, RiTeamFill, RiShieldCheckLine, RiUserAddFill } from "react-icons/ri";
import AuthSplitLogo from "../../components/UI/AuthSplitLogo";

const G = "#D4AF37", GB = "#F4C542", C = "#00BFFF";

const inputCls = "w-full px-4 py-3 rounded-xl text-sm outline-none transition-all";
const inputStyle = (focused, hasError) => ({
  background: "rgba(212,175,55,.05)",
  border: `1px solid ${hasError ? "rgba(239,68,68,.5)" : focused ? "rgba(212,175,55,.55)" : "rgba(212,175,55,.2)"}`,
  color: "#F0EAD8",
});

/* ── Left brand panel ── */
const BrandPanel = () => {
  const features = [
    { icon: <RiRobot2Fill size={18} />, label: "AI-Powered Trading Bots", color: G },
    { icon: <RiStockFill size={18} />, label: "Daily Trading Profits", color: "#22c55e" },
    { icon: <RiTeamFill size={18} />, label: "5-Level Sponsor Income", color: C },
    { icon: <RiShieldCheckLine size={18} />, label: "BSC Blockchain Security", color: "#a78bfa" },
  ];
  return (
    <div className="hidden lg:flex lg:w-5/12 flex-col justify-between p-10 relative overflow-hidden"
      style={{ background: "linear-gradient(145deg,#000814 0%,#020B1E 40%,#061325 70%,#020B1E 100%)" }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: `linear-gradient(rgba(212,175,55,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,191,255,.03) 1px,transparent 1px)`, backgroundSize: "48px 48px" }} />
      <motion.div className="absolute top-16 right-16 w-56 h-56 rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(212,175,55,.12),transparent 70%)" }}
        animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 6, repeat: Infinity }} />
      <motion.div className="relative z-10" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <AuthSplitLogo iconSize={54} wordmarkHeight={100} tagline="CAPITAL · INTELLIGENCE" />
      </motion.div>
      <motion.div className="relative z-10 space-y-5" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
        <div>
          <h2 className="text-4xl font-black leading-tight mb-3" style={{ color: "#F0EAD8" }}>
            JOIN THE<br />
            <span style={{ background: `linear-gradient(135deg,${G},${GB},${C})`, WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              REVOLUTION
            </span>
          </h2>
          <p className="text-sm" style={{ color: "rgba(240,234,216,.55)" }}>
            Start your journey to financial freedom with AI-powered trading.
          </p>
        </div>
        <div className="space-y-2.5">
          {features.map((f, i) => (
            <motion.div key={i} className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
              style={{ background: "rgba(212,175,55,.04)", border: "1px solid rgba(212,175,55,.1)" }}
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.1 }}
              whileHover={{ borderColor: "rgba(212,175,55,.3)", background: "rgba(212,175,55,.08)" }}>
              <span style={{ color: f.color }}>{f.icon}</span>
              <span className="text-xs font-medium" style={{ color: "rgba(240,234,216,.75)" }}>{f.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
      <motion.p className="relative z-10 text-xs" style={{ color: "rgba(212,175,55,.4)", fontFamily: "monospace", letterSpacing: ".1em" }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
        metasynexa.com · CAPITAL · INTELLIGENCE
      </motion.p>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════ */
const RegisterPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { search } = useLocation();
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sponsorUsername, setSponsorUsername] = useState("");
  const [isValidatingReferral, setIsValidatingReferral] = useState(false);
  const [referralValidationError, setReferralValidationError] = useState("");
  const referralTimerRef = useRef(null);
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState(null);
  const [formData, setFormData] = useState({ username: "", email: "", mobile: "", password: "", referral: "", walletAddress: "", countryCode: "", country: "" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (search) {
      const code = search?.split("=")?.[1] || "";
      setFormData((p) => ({ ...p, referral: code }));
      if (code) validateReferralDebounced(code);
    }
    return () => { if (referralTimerRef.current) clearTimeout(referralTimerRef.current); };
  }, [search]);

  const validateReferralDebounced = (code) => {
    if (referralTimerRef.current) clearTimeout(referralTimerRef.current);
    setSponsorUsername(""); setReferralValidationError("");
    if (!code?.trim()) return;
    referralTimerRef.current = setTimeout(async () => {
      setIsValidatingReferral(true);
      try {
        const res = await validateReferralCode(code.trim());
        if (res?.success) { setSponsorUsername(res?.data?.username || ""); setReferralValidationError(""); }
        else { setSponsorUsername(""); setReferralValidationError(res?.message || "Invalid referral code"); }
      } catch { setSponsorUsername(""); setReferralValidationError("Failed to validate"); }
      finally { setIsValidatingReferral(false); }
    }, 500);
  };

  const handleChange = (e, field) => {
    const { value } = e.target;
    setFormData((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: "" }));
    if (field === "referral") validateReferralDebounced(value);
  };

  const validate = () => {
    const errs = {};
    const nameErr = nameValidator(formData.username);
    const emailErr = emailValidator(formData.email);
    const mobileErr = phoneValidator(formData.mobile, false);
    const walletErr = validateWalletAddress(formData.walletAddress) || "";
    if (nameErr) errs.username = nameErr;
    if (emailErr) errs.email = emailErr;
    if (mobileErr) errs.mobile = mobileErr;
    if (walletErr) errs.walletAddress = walletErr;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleRegister = async (walletAddress) => {
    try {
      setIsLoading(true); dispatch(setLoading(true));
      const res = await createUserApi({ ...formData, walletAddress: walletAddress || formData.walletAddress });
      if (res?.success) {
        await dispatch(loginUser({ token: res.token, userId: res.data?._id, role: res.data?.role, data: res.data }));
        Swal.fire({ icon: "success", title: "Registration Successful!", text: "Welcome to MetaSynexa!", timer: 2000, showConfirmButton: false, background: "#061325", color: "#F0EAD8" })
          .then(() => navigate(AuthenticatedUserRouters.DASHBOARD));
      } else toast.error(res?.response?.data?.message || "Something went wrong");
    } catch (error) {
      Swal.fire({ icon: "error", title: "Registration Failed", text: error?.response?.data?.message || error.message, background: "#061325", color: "#F0EAD8", confirmButtonColor: G });
    } finally { setIsLoading(false); dispatch(setLoading(false)); }
  };

  const handleSubmit = () => { if (validate()) handleRegister(); else toast.error("Please fill all required fields."); };

  const getWalletAddressConnect = async (type) => {
    try {
      dispatch(setLoading(true));
      const res = await getWalletAddress(type);
      setFormData((p) => ({ ...p, walletAddress: res }));
      sessionStorage.setItem("walletType", type);
    } catch (error) {
      Swal.fire({ icon: "error", title: "Wallet Connect Failed", text: error?.response?.data?.message || error.message, background: "#061325", color: "#F0EAD8", confirmButtonColor: G });
    } finally { dispatch(setLoading(false)); }
  };

  const fields = [
    { field: "username", label: "Full Name", icon: <User size={12} />, type: "text", placeholder: "Enter your full name" },
    { field: "email", label: "Email Address", icon: <Mail size={12} />, type: "email", placeholder: "Enter your email" },
    { field: "countryCode", label: "Country Code", icon: <Globe size={12} />, type: "text", placeholder: "e.g. +91" },
    { field: "mobile", label: "Phone Number", icon: <Phone size={12} />, type: "tel", placeholder: "Enter phone number" },
    { field: "country", label: "Country", icon: <Globe size={12} />, type: "text", placeholder: "Enter country name" },
  ];

  return (
    <>
      <WalletOptionModal hide={() => setShowWalletModal(false)} connectWallet={getWalletAddressConnect} show={showWalletModal} />

      <div className="min-h-screen flex" style={{ background: "#020B1E" }}>
        <BrandPanel />

        {/* Right: Form */}
        <div className="w-full lg:w-7/12 flex items-center justify-center p-5 sm:p-8 overflow-y-auto"
          style={{ background: "linear-gradient(145deg,#020B1E 0%,#061325 100%)" }}>
          <motion.div className="w-full max-w-xl py-4"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>

            {/* Mobile logo */}
            <div className="lg:hidden flex justify-center mb-6">
              <AuthSplitLogo iconSize={48} wordmarkHeight={84} tagline="CAPITAL · INTELLIGENCE" />
            </div>

            {/* Card */}
            <div className="rounded-2xl overflow-hidden"
              style={{ background: "linear-gradient(145deg,#0a1f3a,#061325,#020B1E)", border: "1px solid rgba(212,175,55,.25)", boxShadow: "0 20px 60px rgba(0,8,20,.6)" }}>
              <div style={{ height: 3, background: `linear-gradient(90deg,transparent,${G} 40%,${C} 60%,transparent)` }} />

              <div className="p-6 sm:p-8">
                {/* Header */}
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-black mb-1" style={{ color: "#F0EAD8" }}>Create Your Account</h2>
                  <p className="text-sm" style={{ color: "rgba(240,234,216,.5)" }}>Join MetaSynexa and start your journey to financial freedom</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Regular fields */}
                  {fields.map(({ field, label, icon, type, placeholder }) => (
                    <div key={field}>
                      <label className="flex items-center gap-1.5 text-xs font-semibold mb-1.5 uppercase tracking-wider"
                        style={{ color: "rgba(212,175,55,.7)" }}>
                        {icon} {label}
                      </label>
                      <input type={type} placeholder={placeholder}
                        className={inputCls} style={inputStyle(focused === field, !!errors[field])}
                        value={formData[field]} onChange={(e) => handleChange(e, field)}
                        onFocus={() => setFocused(field)} onBlur={() => setFocused(null)} />
                      <AnimatePresence>
                        {errors[field] && (
                          <motion.p className="text-xs mt-1 flex items-center gap-1" style={{ color: "#ef4444" }}
                            initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                            <AlertCircle size={10} /> {errors[field]}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}

                  {/* Referral code */}
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold mb-1.5 uppercase tracking-wider"
                      style={{ color: "rgba(212,175,55,.7)" }}>
                      <RiUserAddFill size={12} /> Referral Code
                    </label>
                    <div className="relative">
                      <input type="text" placeholder="Enter referral code (optional)"
                        readOnly={!!sponsorUsername}
                        className={inputCls}
                        style={{ ...inputStyle(focused === "referral", !!referralValidationError), paddingRight: sponsorUsername ? 100 : 16, cursor: sponsorUsername ? "not-allowed" : "text" }}
                        value={formData.referral} onChange={(e) => handleChange(e, "referral")}
                        onFocus={() => setFocused("referral")} onBlur={() => setFocused(null)} />
                      {sponsorUsername && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs font-bold"
                          style={{ color: "#22c55e" }}>
                          <CheckCircle size={12} /> {sponsorUsername}
                        </div>
                      )}
                      {isValidatingReferral && !sponsorUsername && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 border-2 rounded-full animate-spin"
                          style={{ borderColor: "rgba(212,175,55,.4)", borderTopColor: G }} />
                      )}
                    </div>
                    <AnimatePresence>
                      {referralValidationError && (
                        <motion.p className="text-xs mt-1" style={{ color: "#ef4444" }}
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          {referralValidationError}
                        </motion.p>
                      )}
                      {sponsorUsername && (
                        <motion.p className="text-xs mt-1" style={{ color: "#22c55e" }}
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                          ✓ Sponsor: {sponsorUsername}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold mb-1.5 uppercase tracking-wider"
                      style={{ color: "rgba(212,175,55,.7)" }}>
                      <Lock size={12} /> Password
                    </label>
                    <div className="relative">
                      <input type={showPassword ? "text" : "password"} placeholder="Enter password"
                        className={inputCls} style={{ ...inputStyle(focused === "password", false), paddingRight: 44 }}
                        value={formData.password} onChange={(e) => handleChange(e, "password")}
                        onFocus={() => setFocused("password")} onBlur={() => setFocused(null)} />
                      <button type="button" onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                        style={{ color: "rgba(212,175,55,.5)" }}>
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>

                  {/* Wallet address — full width */}
                  <div className="sm:col-span-2">
                    <label className="flex items-center gap-1.5 text-xs font-semibold mb-1.5 uppercase tracking-wider"
                      style={{ color: "rgba(212,175,55,.7)" }}>
                      <Wallet size={12} /> Wallet Address (BSC)
                    </label>
                    <div className="relative">
                      <input type="text" placeholder="Connect your wallet to fill this" readOnly
                        className={inputCls}
                        style={{ ...inputStyle(false, !!errors.walletAddress), paddingRight: 140, cursor: "not-allowed", fontFamily: "monospace", fontSize: ".78rem" }}
                        value={formData.walletAddress} />
                      <motion.button type="button" onClick={() => setShowWalletModal(true)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg text-xs font-bold"
                        style={{ background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E" }}
                        whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                        Connect Wallet
                      </motion.button>
                    </div>
                    <AnimatePresence>
                      {errors.walletAddress && (
                        <motion.p className="text-xs mt-1 flex items-center gap-1" style={{ color: "#ef4444" }}
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <AlertCircle size={10} /> {errors.walletAddress}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Submit — full width */}
                  <div className="sm:col-span-2">
                    <motion.button onClick={handleSubmit} disabled={isLoading}
                      className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
                      style={!isLoading
                        ? { background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E", boxShadow: "0 4px 20px rgba(212,175,55,.3)" }
                        : { background: "rgba(212,175,55,.1)", color: "rgba(240,234,216,.4)", cursor: "not-allowed" }
                      }
                      whileHover={!isLoading ? { scale: 1.02 } : {}} whileTap={!isLoading ? { scale: 0.98 } : {}}>
                      {isLoading
                        ? <><div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: "#020B1E", borderTopColor: "transparent" }} /><span>Creating Account...</span></>
                        : <><Zap size={15} /><span>Create Account</span><ArrowRight size={14} /></>
                      }
                    </motion.button>
                  </div>
                </div>

                {/* Footer */}
                <div className="text-center mt-5 pt-4" style={{ borderTop: "1px solid rgba(212,175,55,.1)" }}>
                  <p className="text-sm" style={{ color: "rgba(240,234,216,.45)" }}>
                    Already have an account?{" "}
                    <Link to={LandingRouters.USER_LOGIN} className="font-bold transition-colors" style={{ color: G }}
                      onMouseEnter={e => e.target.style.color = GB} onMouseLeave={e => e.target.style.color = G}>
                      Sign In →
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default RegisterPage;
