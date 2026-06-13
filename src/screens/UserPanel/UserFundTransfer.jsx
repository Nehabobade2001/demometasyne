import React, { useState } from "react";
import { ArrowRightLeft, User, DollarSign, Send, Shield, CheckCircle, AlertCircle, UserCheck, X, Copy, Wallet } from "lucide-react";
import { sendOtp, transferFunds, verifyOtp, verifyPayment, verifyUser } from "../../api/user.api";
import { toast } from "react-toastify";
import debounce from "lodash/debounce";
import { useSelector } from "react-redux";
import { sendUSDTToken } from "../../utils/helper";
import { RiExchangeDollarFill } from "react-icons/ri";
import { motion } from "framer-motion";

const G = "#D4AF37", GB = "#F4C542", C = "#00BFFF";
const card = "linear-gradient(145deg,#0a1f3a 0%,#061325 55%,#020B1E 100%)";
const hairline = `linear-gradient(90deg,transparent,${G} 40%,${C} 60%,transparent)`;

const InputField = ({ label, icon: Icon, iconColor = G, children }) => (
  <div>
    <label className="flex items-center gap-2 text-sm font-semibold mb-2" style={{ color: "rgba(212,175,55,.75)" }}>
      <Icon size={14} style={{ color: iconColor }} /> {label}
    </label>
    {children}
  </div>
);

const inputStyle = (focused) => ({
  width: "100%", padding: "14px 16px", borderRadius: 10, outline: "none",
  background: "rgba(212,175,55,.05)", color: "#F0EAD8", fontSize: "1rem",
  border: `1px solid ${focused ? "rgba(212,175,55,.55)" : "rgba(212,175,55,.2)"}`,
  transition: "border-color .2s",
});

const UserFundTransfer = () => {
  const [formData, setFormData] = useState({ username: "", amount: "" });
  const [loading, setLoading] = useState(false);
  const [userVerified, setUserVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [userError, setUserError] = useState(null);
  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [copied, setCopied] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const walletAddress = useSelector((s) => s?.isLoggedUser?.data?.account);
  const [verifyPaymentDetails, setVerifyPaymentDetails] = useState(null);

  /* OTP Modal */
  const OtpModal = ({ isOpen, onClose, onVerify, loading }) => {
    const [otp, setOtp] = useState("");
    if (!isOpen) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4"
        style={{ background: "rgba(0,8,20,.8)", backdropFilter: "blur(8px)" }}>
        <div className="w-full max-w-sm rounded-xl overflow-hidden"
          style={{ background: card, border: `1px solid rgba(212,175,55,.3)`, boxShadow: "0 20px 60px rgba(0,8,20,.8)" }}>
          <div style={{ height: 2, background: hairline }} />
          <div className="p-6">
            <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-lg"
              style={{ color: "rgba(240,234,216,.5)", background: "rgba(240,234,216,.06)" }}>
              <X size={14} />
            </button>
            <div className="text-center mb-5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
                style={{ background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.3)" }}>
                <Shield size={22} style={{ color: G }} />
              </div>
              <h3 className="text-lg font-bold" style={{ color: "#F0EAD8" }}>OTP Verification</h3>
              <p className="text-xs mt-1" style={{ color: "rgba(240,234,216,.5)" }}>Enter the 6-digit code sent to your registered device.</p>
            </div>
            <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)}
              placeholder="• • • • • •" maxLength={6}
              className="w-full text-center text-2xl tracking-widest mb-4 outline-none"
              style={{ ...inputStyle(true), letterSpacing: "0.5em" }} />
            <motion.button onClick={() => onVerify(otp)} disabled={loading || otp.length !== 6}
              className="w-full py-3 rounded-xl font-bold text-sm"
              style={otp.length === 6 && !loading
                ? { background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E" }
                : { background: "rgba(240,234,216,.05)", color: "rgba(240,234,216,.3)", cursor: "not-allowed" }
              }
              whileHover={otp.length === 6 && !loading ? { scale: 1.02 } : {}}>
              {loading ? "Verifying..." : "Verify OTP"}
            </motion.button>
          </div>
        </div>
      </div>
    );
  };

  const debouncedVerifyUser = React.useCallback(
    debounce(async (username) => {
      setVerifying(true);
      try {
        const res = await verifyUser({ username: username.trim() });
        if (res?.success) { setUserInfo(res?.data); setUserVerified(true); setUserError(null); }
        else { setUserInfo(null); setUserVerified(false); setUserError("User not found"); }
      } catch { setUserInfo(null); setUserVerified(false); setUserError("Verification error"); }
      finally { setVerifying(false); }
    }, 500), []
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (name === "username") {
      setUserVerified(false); setUserInfo(null); setUserError(null);
      if (value.length >= 8 && value.length <= 12) debouncedVerifyUser(value);
      else debouncedVerifyUser.cancel();
    }
  };

  const handleFundTransfer = async () => {
    if (!formData.username.trim()) { toast.error("Please enter a username"); return; }
    if (!formData.amount || Number(formData.amount) <= 0) { toast.error("Please enter a valid amount"); return; }
    try {
      const res = await verifyPayment({ receiverAccount: userInfo?.account, amount: formData.amount });
      if (res?.success) { toast.success(res?.message || "OTP sent"); setVerifyPaymentDetails(res?.data); setOtpModalOpen(true); }
      else toast.error(res?.message || "Something went wrong");
    } catch { toast.error("Error sending OTP. Please try again."); }
  };

  const handleVerifyOtp = async (otp) => {
    setVerifyingOtp(true);
    try {
      const otpRes = await verifyOtp({ localTxId: verifyPaymentDetails?.localTxId, otp });
      if (!otpRes?.success) { toast.error(otpRes?.message || "Invalid OTP"); return; }
      toast.info("Initiating USDT transfer...");
      const tx = await sendUSDTToken(userInfo?.account, formData.amount);
      toast.success("Transaction sent! Waiting for confirmation...");
      await tx.wait();
      const transferRes = await transferFunds({ localTxId: verifyPaymentDetails?.localTxId, txHash: tx.hash });
      if (transferRes?.success) {
        toast.success("Fund transfer successful!");
        setFormData({ username: "", amount: "" }); setUserVerified(false); setUserInfo(null); setOtpModalOpen(false);
      } else toast.error(transferRes?.message || "Transfer verification failed");
    } catch (err) { toast.error(err?.message || "Something went wrong"); }
    finally { setVerifyingOtp(false); setLoading(false); }
  };

  const quickAmounts = [50, 100, 500, 1000];
  const isFormValid = formData.username.trim() && formData.amount && Number(formData.amount) > 0;

  return (
    <>
      <div className="max-w-2xl mx-auto py-4">
        <div className="rounded-xl overflow-hidden"
          style={{ background: card, border: `1px solid rgba(212,175,55,.25)`, boxShadow: "0 4px 32px rgba(0,8,20,.5)" }}>
          <div style={{ height: 3, background: hairline }} />

          <div className="p-6 sm:p-8">
            {/* Header */}
            <div className="flex items-center gap-4 mb-7">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.35)" }}>
                <RiExchangeDollarFill size={28} style={{ color: G }} />
              </div>
              <div>
                <h2 className="text-2xl font-black" style={{ color: "#F0EAD8" }}>Fund Transfer</h2>
                <p className="text-sm mt-0.5" style={{ color: "rgba(240,234,216,.5)" }}>Send funds to another user instantly</p>
              </div>
            </div>

            {/* Security notice */}
            <div className="flex items-start gap-3 p-4 rounded-xl mb-6"
              style={{ background: "rgba(212,175,55,.05)", border: "1px solid rgba(212,175,55,.18)" }}>
              <Shield size={15} style={{ color: G, flexShrink: 0, marginTop: 2 }} />
              <div>
                <p className="text-sm font-semibold" style={{ color: G }}>Secure Transfer</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(240,234,216,.45)" }}>
                  All transfers are instant and cannot be reversed. Verify recipient carefully.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {/* Origin wallet */}
              <InputField label="Your Wallet Address" icon={Wallet} iconColor={C}>
                <div className="relative">
                  <input type="text" value={walletAddress || ""} disabled
                    style={{ ...inputStyle(false), cursor: "not-allowed", color: "rgba(240,234,216,.5)", fontFamily: "monospace", fontSize: ".82rem", paddingRight: 44 }} />
                  <button onClick={() => { navigator.clipboard.writeText(walletAddress); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-all"
                    style={{ color: copied ? "#22c55e" : "rgba(212,175,55,.5)" }}>
                    {copied ? <CheckCircle size={15} /> : <Copy size={15} />}
                  </button>
                </div>
              </InputField>

              {/* Recipient username */}
              <InputField label="Recipient Username" icon={User} iconColor={C}>
                <input type="text" name="username" value={formData.username} onChange={handleChange}
                  placeholder="Enter recipient's username"
                  style={inputStyle(focusedField === "username")}
                  onFocus={() => setFocusedField("username")} onBlur={() => setFocusedField(null)} />
                {verifying && <p className="text-xs mt-1.5" style={{ color: C }}>Verifying username...</p>}
                {userVerified && userInfo?.username && (
                  <div className="flex items-center gap-2 mt-1.5 text-xs" style={{ color: "#22c55e" }}>
                    <UserCheck size={13} />
                    Verified: <strong style={{ color: "#F0EAD8" }}>{userInfo.username}</strong>
                  </div>
                )}
                {userError && <p className="text-xs mt-1.5" style={{ color: "#ef4444" }}>{userError}</p>}
              </InputField>

              {/* Destination wallet */}
              <InputField label="Destination Wallet Address" icon={Wallet} iconColor={C}>
                <input type="text" value={userInfo?.account || ""} disabled
                  style={{ ...inputStyle(false), cursor: "not-allowed", color: "rgba(240,234,216,.5)", fontFamily: "monospace", fontSize: ".82rem" }} />
              </InputField>

              {/* Quick amounts */}
              <div>
                <label className="text-sm font-semibold mb-2 block" style={{ color: "rgba(212,175,55,.75)" }}>Quick Select Amount</label>
                <div className="grid grid-cols-4 gap-2">
                  {quickAmounts.map((v) => (
                    <button key={v} onClick={() => setFormData((p) => ({ ...p, amount: v.toString() }))}
                      className="py-2.5 rounded-lg text-sm font-bold transition-all"
                      style={formData.amount === v.toString()
                        ? { background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E" }
                        : { background: "rgba(212,175,55,.07)", border: "1px solid rgba(212,175,55,.2)", color: "rgba(240,234,216,.7)" }
                      }>
                      ${v.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount input */}
              <InputField label="Transfer Amount ($)" icon={DollarSign} iconColor="#22c55e">
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold"
                    style={{ color: "rgba(212,175,55,.4)" }}>$</span>
                  <input type="number" name="amount" value={formData.amount} onChange={handleChange}
                    placeholder="0.00"
                    style={{ ...inputStyle(focusedField === "amount"), paddingLeft: 36, fontSize: "1.4rem", fontWeight: 800 }}
                    onFocus={() => setFocusedField("amount")} onBlur={() => setFocusedField(null)} />
                </div>
              </InputField>

              {/* Summary */}
              {isFormValid && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                  className="p-4 rounded-xl"
                  style={{ background: "rgba(34,197,94,.06)", border: "1px solid rgba(34,197,94,.2)" }}>
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle size={15} style={{ color: "#22c55e" }} />
                    <span className="text-sm font-bold" style={{ color: "#F0EAD8" }}>Transfer Summary</span>
                  </div>
                  {[
                    { label: "To", value: `@${formData.username}`, color: C },
                    { label: "Amount", value: `$${Number(formData.amount).toLocaleString()}`, color: "#22c55e" },
                    { label: "Transfer Fee", value: "$0.00", color: "#22c55e" },
                  ].map((r) => (
                    <div key={r.label} className="flex justify-between items-center py-1.5"
                      style={{ borderBottom: "1px solid rgba(34,197,94,.1)" }}>
                      <span className="text-sm" style={{ color: "rgba(240,234,216,.5)" }}>{r.label}:</span>
                      <span className="text-sm font-bold" style={{ color: r.color }}>{r.value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-2 mt-1">
                    <span className="text-sm font-semibold" style={{ color: "#F0EAD8" }}>Total Debit:</span>
                    <span className="text-xl font-black" style={{ color: G }}>${Number(formData.amount).toLocaleString()}</span>
                  </div>
                </motion.div>
              )}

              {/* Submit */}
              <motion.button onClick={handleFundTransfer} disabled={loading || !isFormValid}
                className="w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2"
                style={isFormValid && !loading
                  ? { background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E", boxShadow: "0 4px 20px rgba(212,175,55,.3)" }
                  : { background: "rgba(240,234,216,.05)", border: "1px solid rgba(240,234,216,.1)", color: "rgba(240,234,216,.3)", cursor: "not-allowed" }
                }
                whileHover={isFormValid && !loading ? { scale: 1.02 } : {}}
                whileTap={isFormValid && !loading ? { scale: 0.98 } : {}}>
                {loading
                  ? <><div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: "#020B1E", borderTopColor: "transparent" }} /><span>Processing...</span></>
                  : <><Send size={17} /><span>{!isFormValid ? "Complete All Fields" : `Send $${Number(formData.amount || 0).toLocaleString()} to @${formData.username}`}</span></>
                }
              </motion.button>

              {/* Warning */}
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl"
                style={{ background: "rgba(239,68,68,.05)", border: "1px solid rgba(239,68,68,.15)" }}>
                <AlertCircle size={14} style={{ color: "#ef4444", flexShrink: 0, marginTop: 2 }} />
                <p className="text-xs" style={{ color: "rgba(240,234,216,.45)" }}>
                  Fund transfers are <strong style={{ color: "#ef4444" }}>instant and irreversible</strong>. Please verify the recipient username carefully before proceeding.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <OtpModal isOpen={otpModalOpen} onClose={() => setOtpModalOpen(false)} onVerify={handleVerifyOtp} loading={verifyingOtp} />
    </>
  );
};

export default UserFundTransfer;
