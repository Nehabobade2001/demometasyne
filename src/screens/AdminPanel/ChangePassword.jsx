import { useState } from "react";
import { Eye, EyeOff, Lock, Shield, CheckCircle, AlertCircle, ArrowRight } from "lucide-react";
import Swal from "sweetalert2";
import { changeAdminPassword } from "../../api/admin.api";
import { useDispatch } from "react-redux";
import { setLoading } from "../../redux/slices/loadingSlice";
import { RiShieldKeyholeFill, RiLockPasswordFill } from "react-icons/ri";
import { motion, AnimatePresence } from "framer-motion";

/* ── Brand tokens ── */
const G = "#D4AF37", GB = "#F4C542", C = "#00BFFF";
const card = "linear-gradient(145deg,#0a1f3a 0%,#061325 55%,#020B1E 100%)";
const hairline = `linear-gradient(90deg,transparent,${G} 40%,${C} 60%,transparent)`;

/* ── Password strength ── */
const getStrength = (pw) => {
  if (!pw) return { score: 0, label: "", color: "transparent", width: "0%" };
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[!@#$%^&*(),.?":{}|<>]/.test(pw)) s++;
  const map = [
    { label: "", color: "transparent", width: "0%" },
    { label: "Weak", color: "#ef4444", width: "25%" },
    { label: "Fair", color: "#fb923c", width: "50%" },
    { label: "Good", color: GB, width: "75%" },
    { label: "Strong", color: "#22c55e", width: "100%" },
  ];
  return { score: s, ...map[s] };
};

/* ── Requirement check ── */
const Req = ({ met, text }) => (
  <div className="flex items-center gap-2 text-xs">
    <span style={{ color: met ? "#22c55e" : "rgba(240,234,216,.3)", flexShrink: 0 }}>
      {met ? <CheckCircle size={11} /> : <span style={{ display: "inline-block", width: 11, height: 11, borderRadius: "50%", border: "1px solid rgba(240,234,216,.2)" }} />}
    </span>
    <span style={{ color: met ? "rgba(240,234,216,.75)" : "rgba(240,234,216,.35)" }}>{text}</span>
  </div>
);

/* ── Password field ── */
const PwField = ({ label, name, value, onChange, show, onToggle, error, icon: Icon, focused, onFocus, onBlur }) => (
  <div>
    <label className="flex items-center gap-1.5 text-xs font-semibold mb-1.5 uppercase tracking-wider"
      style={{ color: "rgba(212,175,55,.75)" }}>
      <Icon size={11} /> {label}
    </label>
    <div className="relative">
      <input
        type={show ? "text" : "password"}
        name={name}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder={`Enter ${label.toLowerCase()}`}
        className="w-full px-4 py-3.5 pr-11 rounded-xl text-sm outline-none transition-all"
        style={{
          background: "rgba(212,175,55,.05)",
          border: `1px solid ${error ? "rgba(239,68,68,.5)" : focused ? "rgba(212,175,55,.55)" : "rgba(212,175,55,.2)"}`,
          color: "#F0EAD8",
        }}
      />
      <button type="button" onClick={onToggle}
        className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
        style={{ color: "rgba(212,175,55,.5)" }}>
        {show ? <EyeOff size={15} /> : <Eye size={15} />}
      </button>
    </div>
    <AnimatePresence>
      {error && (
        <motion.p className="flex items-center gap-1 mt-1.5 text-xs" style={{ color: "#ef4444" }}
          initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          <AlertCircle size={10} /> {error}
        </motion.p>
      )}
    </AnimatePresence>
  </div>
);

export default function ChangePassword() {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({ oldPassword: "", newPassword: "", confirmPassword: "" });
  const [show, setShow] = useState({ old: false, new: false, confirm: false });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [focused, setFocused] = useState(null);

  const strength = getStrength(formData.newPassword);

  const reqs = [
    { met: formData.newPassword.length >= 8, text: "At least 8 characters" },
    { met: /[A-Z]/.test(formData.newPassword), text: "One uppercase letter" },
    { met: /[a-z]/.test(formData.newPassword), text: "One lowercase letter" },
    { met: /[0-9]/.test(formData.newPassword), text: "One number" },
    { met: /[!@#$%^&*(),.?":{}|<>]/.test(formData.newPassword), text: "One special character" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.oldPassword) errs.oldPassword = "Current password is required";
    if (!formData.newPassword) {
      errs.newPassword = "New password is required";
    } else if (strength.score < 4) {
      errs.newPassword = "Password does not meet all requirements";
    } else if (formData.oldPassword === formData.newPassword) {
      errs.newPassword = "New password must be different from current password";
    }
    if (!formData.confirmPassword) {
      errs.confirmPassword = "Please confirm your password";
    } else if (formData.newPassword !== formData.confirmPassword) {
      errs.confirmPassword = "Passwords do not match";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    dispatch(setLoading(true));
    try {
      const res = await changeAdminPassword({ oldPassword: formData.oldPassword, newPassword: formData.newPassword });
      if (res?.success) {
        Swal.fire({ icon: "success", title: "Password Changed!", text: "Your password has been successfully updated.", confirmButtonColor: G, background: "#061325", color: "#F0EAD8" });
        setFormData({ oldPassword: "", newPassword: "", confirmPassword: "" });
        setErrors({});
      } else {
        Swal.fire({ icon: "error", title: "Error", text: res?.message || "Failed to change password.", confirmButtonColor: G, background: "#061325", color: "#F0EAD8" });
      }
    } catch {
      Swal.fire({ icon: "error", title: "Connection Error", text: "Unable to connect to the server.", confirmButtonColor: G, background: "#061325", color: "#F0EAD8" });
    } finally {
      setIsLoading(false);
      dispatch(setLoading(false));
    }
  };

  const passwordsMatch = formData.confirmPassword && formData.newPassword === formData.confirmPassword;

  return (
    <div className="max-w-lg mx-auto py-6">

      {/* Page header */}
      <div className="flex items-center gap-4 mb-6">
        <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <RiShieldKeyholeFill size={24} style={{ color: G }} />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" style={{ color: "#F0EAD8" }}>Change Password</h1>
          <p className="text-sm" style={{ color: "rgba(240,234,216,.5)" }}>Update your admin account security credentials</p>
        </div>
      </div>

      {/* Card */}
      <div className="rounded-xl overflow-hidden"
        style={{ background: card, border: `1px solid rgba(212,175,55,.25)`, boxShadow: "0 8px 40px rgba(0,8,20,.55)" }}>
        <div style={{ height: 3, background: hairline }} />

        <div className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Current password */}
            <PwField
              label="Current Password" name="oldPassword"
              value={formData.oldPassword} onChange={handleChange}
              show={show.old} onToggle={() => setShow((p) => ({ ...p, old: !p.old }))}
              error={errors.oldPassword} icon={Lock}
              focused={focused === "oldPassword"}
              onFocus={() => setFocused("oldPassword")} onBlur={() => setFocused(null)}
            />

            {/* New password */}
            <div>
              <PwField
                label="New Password" name="newPassword"
                value={formData.newPassword} onChange={handleChange}
                show={show.new} onToggle={() => setShow((p) => ({ ...p, new: !p.new }))}
                error={errors.newPassword} icon={RiLockPasswordFill}
                focused={focused === "newPassword"}
                onFocus={() => setFocused("newPassword")} onBlur={() => setFocused(null)}
              />

              {/* Strength bar */}
              {formData.newPassword && (
                <div className="mt-2.5">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs" style={{ color: "rgba(240,234,216,.4)" }}>Password Strength</span>
                    <span className="text-xs font-bold" style={{ color: strength.color }}>{strength.label}</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full" style={{ background: "rgba(255,255,255,.06)" }}>
                    <motion.div className="h-full rounded-full"
                      style={{ background: strength.color }}
                      initial={{ width: 0 }}
                      animate={{ width: strength.width }}
                      transition={{ duration: 0.4 }} />
                  </div>
                </div>
              )}
            </div>

            {/* Confirm password */}
            <div>
              <PwField
                label="Confirm New Password" name="confirmPassword"
                value={formData.confirmPassword} onChange={handleChange}
                show={show.confirm} onToggle={() => setShow((p) => ({ ...p, confirm: !p.confirm }))}
                error={errors.confirmPassword} icon={CheckCircle}
                focused={focused === "confirmPassword"}
                onFocus={() => setFocused("confirmPassword")} onBlur={() => setFocused(null)}
              />
              <AnimatePresence>
                {passwordsMatch && !errors.confirmPassword && (
                  <motion.p className="flex items-center gap-1 mt-1.5 text-xs" style={{ color: "#22c55e" }}
                    initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <CheckCircle size={10} /> Passwords match
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Requirements */}
            <div className="p-4 rounded-xl" style={{ background: "rgba(212,175,55,.04)", border: "1px solid rgba(212,175,55,.12)" }}>
              <p className="text-xs font-bold mb-2.5" style={{ color: "rgba(212,175,55,.7)" }}>
                Password Requirements:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {reqs.map((r, i) => <Req key={i} met={r.met} text={r.text} />)}
              </div>
            </div>

            {/* Submit */}
            <motion.button type="submit" disabled={isLoading}
              className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
              style={!isLoading
                ? { background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E", boxShadow: "0 4px 20px rgba(212,175,55,.3)" }
                : { background: "rgba(212,175,55,.1)", color: "rgba(240,234,216,.4)", cursor: "not-allowed" }
              }
              whileHover={!isLoading ? { scale: 1.02 } : {}}
              whileTap={!isLoading ? { scale: 0.98 } : {}}>
              {isLoading
                ? <><div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: "#020B1E", borderTopColor: "transparent" }} /><span>Updating Password...</span></>
                : <><RiShieldKeyholeFill size={15} /><span>Update Password</span><ArrowRight size={14} /></>
              }
            </motion.button>
          </form>
        </div>
      </div>

      {/* Security tip */}
      <div className="flex items-start gap-2.5 mt-4 p-3.5 rounded-xl"
        style={{ background: "rgba(0,191,255,.05)", border: "1px solid rgba(0,191,255,.15)" }}>
        <Shield size={14} style={{ color: C, flexShrink: 0, marginTop: 2 }} />
        <p className="text-xs" style={{ color: "rgba(240,234,216,.45)" }}>
          Use a strong, unique password that you don't use on other platforms. Never share your admin credentials with anyone.
        </p>
      </div>
    </div>
  );
}
