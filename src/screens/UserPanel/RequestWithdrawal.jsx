import React, { useEffect, useState } from "react";
import { Wallet, DollarSign, ArrowDownLeft, AlertCircle, CheckCircle, Copy } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { getOptForWithdrawal, verifyWithdrawalDetails } from "../../api/user.api";
import { setLoading } from "../../redux/slices/loadingSlice";

const getMoneySymbol = () => "$";

const MS = {
  card: "linear-gradient(145deg, #061325 0%, #020B1E 100%)",
  border: "rgba(212,175,55,.2)",
  gold: "#D4AF37",
  cyan: "#00BFFF",
  text: "#F0EAD8",
  muted: "rgba(240,234,216,.5)",
};

const InputField = ({ label, icon: Icon, iconColor, children }) => (
  <div>
    <label className="flex items-center gap-2 text-sm font-semibold mb-2" style={{ color: MS.muted }}>
      <Icon size={15} style={{ color: iconColor || MS.gold }} />
      {label}
    </label>
    {children}
  </div>
);

const RequestWithdrawal = () => {
  const [amount, setAmount] = useState("");
  const [copied, setCopied] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [withdrawalAmount, setWithdrawalAmountState] = useState(0);
  const dispatch = useDispatch();

  const reduxWithdrawalAmount = useSelector((state) => state?.isLoggedUser?.data?.wallets?.mainWithdrawalWallet) || 0;
  const walletAddress = useSelector((state) => state?.isLoggedUser?.data?.account);

  useEffect(() => { setWithdrawalAmountState(reduxWithdrawalAmount); }, [reduxWithdrawalAmount]);

  const fmt = (n) => Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const gasFees = amount ? (Number(amount) * 5) / 100 : 0;
  const netAmount = amount ? Number(amount) - gasFees : 0;
  const remaining = Math.max(0, withdrawalAmount - Number(amount));
  const isValid = amount && Number(amount) >= 50 && Number(amount) <= withdrawalAmount;
  const isExceeds = amount && Number(amount) > withdrawalAmount;

  const handleWithdrawalRequest = async () => {
    if (Number(amount) < 50) { toast.error("Minimum withdrawal amount is $50."); return; }
    if (Number(amount) > withdrawalAmount) return;
    try {
      dispatch(setLoading(true));
      const res = await getOptForWithdrawal();
      if (res?.success) setShowOtpModal(true);
      else toast.error(res?.response?.data?.message || res?.message || "Something went wrong");
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || "Something went wrong");
    } finally { dispatch(setLoading(false)); }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const OtpModal = ({ show, onClose }) => {
    const [otp, setOtp] = useState("");
    const handleSubmit = async () => {
      try {
        dispatch(setLoading(true));
        const res = await verifyWithdrawalDetails({ amount: Number(amount), otp, walletAddress });
        if (res?.success) {
          setWithdrawalAmountState(withdrawalAmount - Number(amount));
          setShowOtpModal(false);
          toast.success(res?.message || "Withdrawal request submitted successfully");
          setAmount("");
        } else toast.error(res?.response?.data?.message || res?.message || "Something went wrong");
      } catch (error) {
        toast.error(error?.response?.data?.message || error?.message || "Something went wrong");
      } finally { dispatch(setLoading(false)); }
    };
    if (!show) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,8,20,.8)", backdropFilter: "blur(8px)" }}>
        <div className="w-full max-w-sm mx-4 rounded-xl overflow-hidden" style={{ background: MS.card, border: `1px solid ${MS.border}`, boxShadow: "0 20px 60px rgba(0,8,20,.8)" }}>
          <span style={{ display: "block", height: "2px", background: "linear-gradient(90deg, transparent, #D4AF37 40%, #00BFFF 60%, transparent)" }} />
          <div className="p-6">
            <h2 className="text-xl font-bold mb-1" style={{ color: MS.text }}>Enter OTP</h2>
            <p className="text-sm mb-5" style={{ color: MS.muted }}>An OTP has been sent to your registered email.</p>
            <input
              type="text" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit OTP"
              className="w-full px-4 py-3 rounded-lg text-base outline-none mb-5 tracking-widest text-center"
              style={{ background: "rgba(212,175,55,.06)", border: "1px solid rgba(212,175,55,.3)", color: MS.text }}
            />
            <div className="flex gap-3">
              <button onClick={onClose} className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all"
                style={{ background: "rgba(240,234,216,.06)", border: "1px solid rgba(240,234,216,.15)", color: MS.muted }}>
                Cancel
              </button>
              <button onClick={handleSubmit} className="flex-1 py-2.5 rounded-lg text-sm font-bold transition-all"
                style={{ background: "linear-gradient(135deg, #b78f1c, #D4AF37)", color: "#020B1E" }}>
                Verify OTP
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="max-w-2xl mx-auto py-4">
        <div className="rounded-xl overflow-hidden" style={{ background: MS.card, border: `1px solid ${MS.border}`, boxShadow: "0 4px 32px rgba(0,8,20,.5)" }}>
          <span style={{ display: "block", height: "2px", background: "linear-gradient(90deg, transparent, #D4AF37 40%, #00BFFF 60%, transparent)" }} />

          <div className="p-6 sm:p-8">
            {/* Header */}
            <div className="flex items-center gap-4 mb-7">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.3)" }}>
                <ArrowDownLeft size={22} style={{ color: MS.gold }} />
              </div>
              <div>
                <h2 className="text-2xl font-bold" style={{ color: MS.text }}>Withdrawal Request</h2>
                <p className="text-sm" style={{ color: MS.muted }}>Withdraw your funds securely to your wallet</p>
              </div>
            </div>

            {/* Min notice */}
            <div className="flex items-start gap-3 p-4 rounded-xl mb-6"
              style={{ background: "rgba(212,175,55,.06)", border: "1px solid rgba(212,175,55,.2)" }}>
              <AlertCircle size={16} style={{ color: MS.gold, flexShrink: 0, marginTop: 2 }} />
              <div>
                <p className="text-sm font-semibold" style={{ color: MS.gold }}>Minimum Withdrawal: $50</p>
                <p className="text-xs mt-0.5" style={{ color: MS.muted }}>Please ensure your withdrawal amount meets the minimum requirement</p>
              </div>
            </div>

            {/* Available balance */}
            <div className="flex justify-between items-center mb-5 px-1">
              <span className="text-sm" style={{ color: MS.muted }}>Available to withdraw:</span>
              <span className="text-base font-bold" style={{ color: "#22c55e" }}>${fmt(withdrawalAmount)}</span>
            </div>

            <div className="space-y-5">
              {/* Amount input */}
              <InputField label={`Withdrawal Amount (${getMoneySymbol()})`} icon={DollarSign}>
                <div className="relative">
                  <input
                    type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount (min $50)"
                    className="w-full px-4 py-3.5 rounded-xl text-base font-semibold outline-none transition-all"
                    style={{ background: "rgba(212,175,55,.05)", border: `1px solid ${isExceeds ? "rgba(239,68,68,.5)" : "rgba(212,175,55,.25)"}`, color: MS.text }}
                    onFocus={e => e.target.style.borderColor = "rgba(212,175,55,.6)"}
                    onBlur={e => e.target.style.borderColor = isExceeds ? "rgba(239,68,68,.5)" : "rgba(212,175,55,.25)"}
                  />
                </div>
                {amount && (
                  <div className="flex justify-between mt-2 px-1">
                    <span className="text-xs" style={{ color: MS.muted }}>Remaining:</span>
                    <span className="text-xs font-semibold" style={{ color: isExceeds ? "#ef4444" : "#F4C542" }}>${fmt(remaining)}</span>
                  </div>
                )}
              </InputField>

              {/* Wallet address */}
              <InputField label="Destination Wallet Address" icon={Wallet} iconColor={MS.cyan}>
                <div className="relative">
                  <input type="text" value={walletAddress || ""} disabled
                    className="w-full px-4 py-3.5 pr-12 rounded-xl text-sm font-mono outline-none"
                    style={{ background: "rgba(240,234,216,.03)", border: "1px solid rgba(240,234,216,.1)", color: "rgba(240,234,216,.6)", cursor: "not-allowed" }} />
                  <button onClick={copyToClipboard}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-all"
                    style={{ color: copied ? "#22c55e" : "rgba(212,175,55,.6)" }}>
                    {copied ? <CheckCircle size={16} /> : <Copy size={16} />}
                  </button>
                </div>
                <p className="text-xs mt-1.5 flex items-center gap-1" style={{ color: "rgba(240,234,216,.35)" }}>
                  <AlertCircle size={11} /> Funds will be sent to this wallet address
                </p>
              </InputField>
            </div>

            {/* Summary */}
            {amount && Number(amount) >= 10 && (
              <div className="mt-6 p-4 rounded-xl" style={{
                background: isExceeds ? "rgba(239,68,68,.06)" : "rgba(212,175,55,.05)",
                border: `1px solid ${isExceeds ? "rgba(239,68,68,.25)" : "rgba(212,175,55,.2)"}`,
              }}>
                <h3 className="text-sm font-bold mb-3 flex items-center gap-2" style={{ color: MS.text }}>
                  {isExceeds ? <AlertCircle size={15} style={{ color: "#ef4444" }} /> : <CheckCircle size={15} style={{ color: "#22c55e" }} />}
                  Withdrawal Summary
                </h3>
                <div className="space-y-2 text-sm">
                  {[
                    { label: "Withdrawal Amount", value: `$${fmt(amount)}`, color: MS.text },
                    { label: "Available Balance", value: `$${fmt(withdrawalAmount)}`, color: isExceeds ? "#ef4444" : "#22c55e" },
                    { label: "Gas Fees (5%)", value: `-$${fmt(gasFees)}`, color: "#ef4444" },
                  ].map(({ label, value, color }) => (
                    <div key={label} className="flex justify-between">
                      <span style={{ color: MS.muted }}>{label}:</span>
                      <span className="font-semibold" style={{ color }}>{value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between pt-2 mt-1" style={{ borderTop: "1px solid rgba(212,175,55,.15)" }}>
                    <span className="font-semibold" style={{ color: MS.text }}>You will receive:</span>
                    <span className="text-lg font-black" style={{ color: "#22c55e" }}>${fmt(netAmount)}</span>
                  </div>
                  {isExceeds && (
                    <div className="mt-2 p-2.5 rounded-lg flex items-center gap-2" style={{ background: "rgba(239,68,68,.08)", border: "1px solid rgba(239,68,68,.2)" }}>
                      <AlertCircle size={13} style={{ color: "#ef4444", flexShrink: 0 }} />
                      <p className="text-xs" style={{ color: "#ef4444" }}>
                        Insufficient balance. Need ${fmt(Number(amount) - withdrawalAmount)} more.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Submit button */}
            <button
              onClick={handleWithdrawalRequest}
              disabled={!isValid}
              className="w-full mt-6 py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all duration-300"
              style={isValid
                ? { background: "linear-gradient(135deg, #b78f1c, #D4AF37)", color: "#020B1E", boxShadow: "0 4px 20px rgba(212,175,55,.3)" }
                : { background: "rgba(240,234,216,.05)", border: "1px solid rgba(240,234,216,.1)", color: "rgba(240,234,216,.3)", cursor: "not-allowed" }
              }
            >
              <ArrowDownLeft size={18} />
              {!amount || Number(amount) < 50 ? "Enter Valid Amount (min $50)"
                : isExceeds ? "Amount Exceeds Balance"
                : `Confirm Withdrawal $${fmt(amount)}`}
            </button>

            {/* Security notice */}
            <div className="mt-5 p-3.5 rounded-xl flex items-start gap-2"
              style={{ background: "rgba(0,191,255,.04)", border: "1px solid rgba(0,191,255,.12)" }}>
              <AlertCircle size={14} style={{ color: MS.cyan, flexShrink: 0, marginTop: 2 }} />
              <p className="text-xs" style={{ color: "rgba(240,234,216,.45)" }}>
                Withdrawal requests are processed within 24–48 hours. Please ensure your wallet address is correct as transactions cannot be reversed.
              </p>
            </div>
          </div>
        </div>
      </div>

      <OtpModal show={showOtpModal} onClose={() => setShowOtpModal(false)} />
    </>
  );
};

export default RequestWithdrawal;
