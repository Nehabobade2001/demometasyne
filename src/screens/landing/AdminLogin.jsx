import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Swal from "sweetalert2";
import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, ArrowRight, Shield } from "lucide-react";
import { AuthenticatedAdminRouters, LandingRouters } from "../../constants/routes";
import { loginUser } from "../../redux/slices/authSlice";
import { setLoading } from "../../redux/slices/loadingSlice";
import { toast } from "react-toastify";
import { adminLogin } from "../../api/admin.api";
import { persistor } from "../../redux/store";
import { RiAdminFill, RiShieldKeyholeFill } from "react-icons/ri";
import { motion } from "framer-motion";
import AuthSplitLogo from "../../components/UI/AuthSplitLogo";

const G = "#D4AF37", GB = "#F4C542", C = "#00BFFF";

const AdminLogin = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [payload, setPayload] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focused, setFocused] = useState(null);

  const handleSubmit = async () => {
    if (!payload.email || !payload.password) { toast.error("Please fill in all fields"); return; }
    setIsLoading(true); dispatch(setLoading(true));
    try {
      const res = await adminLogin(payload);
      if (res?.success) {
        await dispatch(loginUser({ token: res.token, userId: res.data?._id, role: res.data?.role || res.role, data: res.data }));
        localStorage.setItem("adminId", res.data?._id);
        await persistor.flush();
        Swal.fire({ icon: "success", title: "Login Successful", text: "Redirecting to admin panel...", timer: 1000, showConfirmButton: false, background: "#061325", color: "#F0EAD8" });
        setTimeout(() => { window.location.href = AuthenticatedAdminRouters.ADMIN_DASHBOARD; }, 1200);
      } else toast.error(res?.message || "Something went wrong");
    } catch (error) {
      Swal.fire({ icon: "error", title: "Login Failed", text: error?.response?.data?.message || error.message, background: "#061325", color: "#F0EAD8", confirmButtonColor: G });
    } finally { setIsLoading(false); dispatch(setLoading(false)); }
  };

  const inputStyle = (field) => ({
    width: "100%", padding: "13px 16px", borderRadius: 10, outline: "none",
    background: "rgba(212,175,55,.05)",
    border: `1px solid ${focused === field ? "rgba(212,175,55,.55)" : "rgba(212,175,55,.2)"}`,
    color: "#F0EAD8", fontSize: ".9rem", transition: "border-color .2s",
  });

  return (
    <div className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "linear-gradient(145deg,#000814 0%,#020B1E 50%,#061325 100%)" }}>

      {/* Grid bg */}
      <div className="fixed inset-0 pointer-events-none"
        style={{ backgroundImage: `linear-gradient(rgba(212,175,55,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,191,255,.02) 1px,transparent 1px)`, backgroundSize: "48px 48px" }} />

      {/* Gold orb */}
      <motion.div className="fixed top-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(212,175,55,.08),transparent 70%)" }}
        animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 8, repeat: Infinity }} />

      <motion.div className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>

        {/* Card */}
        <div className="rounded-2xl overflow-hidden"
          style={{ background: "linear-gradient(145deg,#0a1f3a,#061325,#020B1E)", border: "1px solid rgba(212,175,55,.28)", boxShadow: "0 24px 64px rgba(0,8,20,.7)" }}>
          <div style={{ height: 3, background: `linear-gradient(90deg,transparent,${G} 40%,${C} 60%,transparent)` }} />

          <div className="p-8">
            {/* Logo */}
            <div className="flex justify-center mb-7">
              <AuthSplitLogo iconSize={56} wordmarkHeight={100} tagline="ADMIN PANEL" />
            </div>

            {/* Admin badge */}
            <div className="flex items-center justify-center gap-2 mb-6 px-4 py-2.5 rounded-xl mx-auto w-fit"
              style={{ background: "rgba(212,175,55,.08)", border: "1px solid rgba(212,175,55,.25)" }}>
              <RiAdminFill size={16} style={{ color: G }} />
              <span className="text-sm font-bold" style={{ color: G }}>Administrator Access</span>
              <RiShieldKeyholeFill size={14} style={{ color: "rgba(212,175,55,.6)" }} />
            </div>

            {/* Header */}
            <div className="text-center mb-7">
              <h2 className="text-2xl font-black mb-1" style={{ color: "#F0EAD8" }}>Admin Login</h2>
              <p className="text-sm" style={{ color: "rgba(240,234,216,.45)" }}>Restricted access — authorized personnel only</p>
            </div>

            {/* Form */}
            <div className="space-y-4">
              {/* Email */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold mb-1.5 uppercase tracking-wider"
                  style={{ color: "rgba(212,175,55,.7)" }}>
                  <Mail size={11} /> Email Address
                </label>
                <input type="email" placeholder="Enter admin email"
                  style={inputStyle("email")} value={payload.email}
                  onChange={(e) => setPayload({ ...payload, email: e.target.value })}
                  onFocus={() => setFocused("email")} onBlur={() => setFocused(null)} />
              </div>

              {/* Password */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold mb-1.5 uppercase tracking-wider"
                  style={{ color: "rgba(212,175,55,.7)" }}>
                  <Lock size={11} /> Password
                </label>
                <div className="relative">
                  <input type={showPassword ? "text" : "password"} placeholder="Enter admin password"
                    style={{ ...inputStyle("password"), paddingRight: 44 }} value={payload.password}
                    onChange={(e) => setPayload({ ...payload, password: e.target.value })}
                    onFocus={() => setFocused("password")} onBlur={() => setFocused(null)} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                    style={{ color: "rgba(212,175,55,.5)" }}>
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <motion.button onClick={handleSubmit} disabled={isLoading}
                className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 mt-2"
                style={!isLoading
                  ? { background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E", boxShadow: "0 4px 20px rgba(212,175,55,.3)" }
                  : { background: "rgba(212,175,55,.1)", color: "rgba(240,234,216,.4)", cursor: "not-allowed" }
                }
                whileHover={!isLoading ? { scale: 1.02 } : {}} whileTap={!isLoading ? { scale: 0.98 } : {}}>
                {isLoading
                  ? <><div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: "#020B1E", borderTopColor: "transparent" }} /><span>Signing In...</span></>
                  : <><RiAdminFill size={15} /><span>Login to Admin Panel</span><ArrowRight size={14} /></>
                }
              </motion.button>
            </div>

            {/* Security notice */}
            <div className="mt-6 p-3.5 rounded-xl flex items-start gap-2.5"
              style={{ background: "rgba(239,68,68,.05)", border: "1px solid rgba(239,68,68,.15)" }}>
              <Shield size={13} style={{ color: "#ef4444", flexShrink: 0, marginTop: 2 }} />
              <p className="text-xs" style={{ color: "rgba(240,234,216,.45)" }}>
                This is a restricted area. Unauthorized access attempts are logged and monitored.
              </p>
            </div>

            {/* Back to site */}
            <div className="text-center mt-5 pt-4" style={{ borderTop: "1px solid rgba(212,175,55,.1)" }}>
              <Link to={LandingRouters.DASHBOARD}
                className="text-sm transition-colors"
                style={{ color: "rgba(240,234,216,.4)" }}
                onMouseEnter={e => e.target.style.color = G}
                onMouseLeave={e => e.target.style.color = "rgba(240,234,216,.4)"}>
                ← Back to Website
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
