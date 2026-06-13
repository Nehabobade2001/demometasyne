import React, { useState } from "react";
import { Send, CheckCircle, AlertCircle, FileText, MessageSquare, ChevronDown } from "lucide-react";
import { useDispatch } from "react-redux";
import { setLoading } from "../../redux/slices/loadingSlice";
import { toast } from "react-toastify";
import { createTicket } from "../../api/user.api";
import { RiCustomerService2Fill, RiTimeFill, RiShieldCheckLine, RiCheckboxCircleFill } from "react-icons/ri";
import { motion } from "framer-motion";

const G = "#D4AF37", GB = "#F4C542", C = "#00BFFF";
const card = "linear-gradient(145deg,#0a1f3a 0%,#061325 55%,#020B1E 100%)";
const hairline = `linear-gradient(90deg,transparent,${G} 40%,${C} 60%,transparent)`;

const inputBase = {
  width: "100%", background: "rgba(212,175,55,.05)",
  border: "1px solid rgba(212,175,55,.22)", borderRadius: 10,
  color: "#F0EAD8", outline: "none", transition: "border-color .2s",
  padding: "13px 16px", fontSize: ".95rem",
};

const complaintOptions = [
  { value: "transaction", label: "Transaction Issue", emoji: "💳" },
  { value: "withdrawal", label: "Withdrawal Issue", emoji: "💰" },
  { value: "deposit", label: "Deposit Issue", emoji: "📈" },
  { value: "account", label: "Account Related", emoji: "👤" },
  { value: "technical", label: "Technical Issue", emoji: "🔧" },
  { value: "other", label: "Other", emoji: "❓" },
];

const RaiseTicket = () => {
  const [formData, setFormData] = useState({ subject: "", message: "", natureOfComplain: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [focused, setFocused] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.subject || !formData.message || !formData.natureOfComplain) {
      toast.error("Please fill all fields"); return;
    }
    try {
      setIsLoading(true); dispatch(setLoading(true));
      const res = await createTicket(formData);
      if (res?.success) {
        toast.success(res?.message || "Ticket raised successfully");
        setFormData({ subject: "", message: "", natureOfComplain: "" });
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
      } else toast.error(res?.message || "Error raising ticket");
    } catch (err) { console.error(err); toast.error("Something went wrong"); }
    finally { setIsLoading(false); dispatch(setLoading(false)); }
  };

  const isFormValid = formData.subject && formData.message && formData.natureOfComplain;
  const selectedCategory = complaintOptions.find((o) => o.value === formData.natureOfComplain);

  return (
    <div className="max-w-3xl mx-auto py-4 space-y-5">

      {/* Page header */}
      <div className="flex items-center gap-4">
        <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <RiCustomerService2Fill size={24} style={{ color: G }} />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" style={{ color: "#F0EAD8" }}>Raise a Support Ticket</h1>
          <p className="text-sm" style={{ color: "rgba(240,234,216,.5)" }}>Our team responds within 2–4 hours · 24/7 support available</p>
        </div>
      </div>

      {/* Support stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: <RiTimeFill size={18} />, label: "Response Time", value: "2–4 Hours", color: "#22c55e", bg: "rgba(34,197,94,.08)", border: "rgba(34,197,94,.2)" },
          { icon: <RiCustomerService2Fill size={18} />, label: "Support", value: "24/7 Live", color: C, bg: "rgba(0,191,255,.08)", border: "rgba(0,191,255,.2)" },
          { icon: <RiShieldCheckLine size={18} />, label: "Resolution Rate", value: "99.8%", color: G, bg: "rgba(212,175,55,.08)", border: "rgba(212,175,55,.2)" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl p-3 sm:p-4 flex items-center gap-3"
            style={{ background: s.bg, border: `1px solid ${s.border}` }}>
            <span style={{ color: s.color, flexShrink: 0 }}>{s.icon}</span>
            <div className="min-w-0">
              <p className="font-bold text-sm truncate" style={{ color: "#F0EAD8" }}>{s.value}</p>
              <p className="text-xs" style={{ color: "rgba(240,234,216,.45)" }}>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Success banner */}
      {submitted && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 rounded-xl"
          style={{ background: "rgba(34,197,94,.08)", border: "1px solid rgba(34,197,94,.3)" }}>
          <RiCheckboxCircleFill size={20} style={{ color: "#22c55e", flexShrink: 0 }} />
          <div>
            <p className="text-sm font-bold" style={{ color: "#22c55e" }}>Ticket Submitted Successfully!</p>
            <p className="text-xs" style={{ color: "rgba(34,197,94,.65)" }}>Our team will respond within 2–4 hours. Check Ticket History for updates.</p>
          </div>
        </motion.div>
      )}

      {/* Form card */}
      <div className="rounded-xl overflow-hidden"
        style={{ background: card, border: `1px solid rgba(212,175,55,.22)`, boxShadow: "0 4px 32px rgba(0,8,20,.5)" }}>
        <div style={{ height: 3, background: hairline }} />

        <div className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Subject + Category row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Subject */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold mb-2"
                  style={{ color: "rgba(212,175,55,.8)" }}>
                  <FileText size={13} style={{ color: G }} /> Ticket Subject
                </label>
                <input type="text" name="subject" value={formData.subject} onChange={handleChange}
                  placeholder="Enter a clear subject line"
                  style={{ ...inputBase, borderColor: focused === "subject" ? "rgba(212,175,55,.55)" : "rgba(212,175,55,.22)" }}
                  onFocus={() => setFocused("subject")} onBlur={() => setFocused(null)} />
              </div>

              {/* Category */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold mb-2"
                  style={{ color: "rgba(212,175,55,.8)" }}>
                  <AlertCircle size={13} style={{ color: G }} /> Issue Category
                </label>
                <div className="relative">
                  <select name="natureOfComplain" value={formData.natureOfComplain} onChange={handleChange}
                    style={{ ...inputBase, appearance: "none", cursor: "pointer", paddingRight: 36, borderColor: focused === "category" ? "rgba(212,175,55,.55)" : "rgba(212,175,55,.22)" }}
                    onFocus={() => setFocused("category")} onBlur={() => setFocused(null)}>
                    <option value="" disabled style={{ background: "#061325" }}>Select issue category</option>
                    {complaintOptions.map((o) => (
                      <option key={o.value} value={o.value} style={{ background: "#061325" }}>
                        {o.emoji} {o.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: "rgba(212,175,55,.5)" }} />
                </div>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold mb-2"
                style={{ color: "rgba(212,175,55,.8)" }}>
                <MessageSquare size={13} style={{ color: G }} /> Detailed Description
              </label>
              <textarea name="message" value={formData.message} onChange={handleChange}
                placeholder="Describe your issue in detail. Include transaction IDs, error messages, or steps you've already tried..."
                rows={6}
                style={{ ...inputBase, resize: "none", lineHeight: 1.6, borderColor: focused === "message" ? "rgba(212,175,55,.55)" : "rgba(212,175,55,.22)" }}
                onFocus={() => setFocused("message")} onBlur={() => setFocused(null)} />
              <div className="flex justify-between mt-1.5">
                <span className="text-xs" style={{ color: "rgba(240,234,216,.35)" }}>Be specific for faster resolution</span>
                <span className="text-xs" style={{ color: formData.message.length > 900 ? "#ef4444" : "rgba(240,234,216,.35)" }}>
                  {formData.message.length}/1000
                </span>
              </div>
            </div>

            {/* Summary */}
            {isFormValid && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                className="p-4 rounded-xl"
                style={{ background: "rgba(34,197,94,.06)", border: "1px solid rgba(34,197,94,.2)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle size={15} style={{ color: "#22c55e" }} />
                  <span className="text-sm font-bold" style={{ color: "#F0EAD8" }}>Ticket Summary</span>
                </div>
                <div className="space-y-2">
                  {[
                    { label: "Subject", value: formData.subject, color: "#F0EAD8" },
                    { label: "Category", value: `${selectedCategory?.emoji} ${selectedCategory?.label}`, color: C },
                  ].map((r) => (
                    <div key={r.label} className="flex items-start gap-3 text-sm">
                      <span className="min-w-[70px]" style={{ color: "rgba(240,234,216,.45)" }}>{r.label}:</span>
                      <span className="font-semibold" style={{ color: r.color }}>{r.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Submit */}
            <div className="flex justify-end pt-2">
              <motion.button type="submit" disabled={isLoading || !isFormValid}
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm"
                style={isFormValid && !isLoading
                  ? { background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E", boxShadow: "0 4px 20px rgba(212,175,55,.3)" }
                  : { background: "rgba(240,234,216,.05)", border: "1px solid rgba(240,234,216,.1)", color: "rgba(240,234,216,.3)", cursor: "not-allowed" }
                }
                whileHover={isFormValid && !isLoading ? { scale: 1.03 } : {}}
                whileTap={isFormValid && !isLoading ? { scale: 0.97 } : {}}>
                {isLoading
                  ? <><div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: "#020B1E", borderTopColor: "transparent" }} /><span>Submitting...</span></>
                  : <><Send size={15} /><span>Submit Support Ticket</span></>
                }
              </motion.button>
            </div>
          </form>
        </div>
      </div>

      {/* Help notice */}
      <div className="flex items-start gap-3 p-4 rounded-xl"
        style={{ background: "rgba(0,191,255,.05)", border: "1px solid rgba(0,191,255,.15)" }}>
        <AlertCircle size={15} style={{ color: C, flexShrink: 0, marginTop: 2 }} />
        <div>
          <p className="text-sm font-semibold mb-0.5" style={{ color: "#F0EAD8" }}>Need immediate help?</p>
          <p className="text-xs" style={{ color: "rgba(240,234,216,.45)" }}>
            All tickets are tracked and you'll receive updates on your request. Check <strong style={{ color: C }}>Ticket History</strong> to monitor status and admin replies.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RaiseTicket;
