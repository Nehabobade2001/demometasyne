import { useState } from "react";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { ethers } from "ethers";
import Swal from "sweetalert2";
import { getMoneySymbol } from "../../../utils/additionalFunc";
import { setLoading } from "../../../redux/slices/loadingSlice";
import { updateUserData } from "../../../redux/slices/authSlice";
import { sendPaymentDetail } from "../../../api/user.api";
import { Axios } from "../../../constants/mainContent";
import { Wallet, ArrowRight, AlertCircle, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { PAYMENT_ADDRESS } from "../../../constants/paymentAddress";
import { RiCoinsFill, RiShieldCheckLine, RiWallet3Fill } from "react-icons/ri";

const MINIMUM_AMOUNT = 500;
const USDT_ADDRESS = "0x55d398326f99059fF775485246999027B3197955";
const USDT_ABI = [
  "function transfer(address to, uint256 amount) returns (bool)",
  "function balanceOf(address account) view returns (uint256)",
  "function decimals() view returns (uint8)",
];

const DirectInvestmentCard = () => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state) => state?.isLoggedUser?.data);
  const [amount, setAmount] = useState("");

  const handleChange = (e) => {
    const v = e.target.value;
    if (v === "" || (!isNaN(v) && parseFloat(v) >= 0)) setAmount(v);
  };

  const handleInvest = async () => {
    const num = Number(amount);
    if (!amount || isNaN(num) || num <= 0) { toast.error("Please enter a valid amount"); return; }
    if (num < MINIMUM_AMOUNT) { toast.error(`Minimum investment is ${getMoneySymbol()}${MINIMUM_AMOUNT}`); return; }

    try {
      dispatch(setLoading(true));
      if (!window.ethereum) {
        Swal.fire({ icon: "error", title: "Wallet Not Found", text: "Please install MetaMask, Trust Wallet, SafePal, or Bitget.", background: "#061325", color: "#f0ead8" });
        return;
      }

      await window.ethereum.request({ method: "eth_requestAccounts" });
      try {
        await window.ethereum.request({ method: "wallet_switchEthereumChain", params: [{ chainId: "0x38" }] });
      } catch (se) {
        if (se.code === 4902) {
          await window.ethereum.request({ method: "wallet_addEthereumChain", params: [{ chainId: "0x38", chainName: "Binance Smart Chain", nativeCurrency: { name: "BNB", symbol: "BNB", decimals: 18 }, rpcUrls: ["https://bsc-dataseed1.binance.org/"], blockExplorerUrls: ["https://bscscan.com/"] }] });
        } else throw se;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const userAddress = await signer.getAddress();

      if (userAddress.toLowerCase() !== userInfo?.account?.toLowerCase())
        throw new Error("Please connect to the registered wallet.");
      if (!PAYMENT_ADDRESS) { toast.error("Payment address not configured"); return; }

      const chainId = await window.ethereum.request({ method: "eth_chainId" });
      if (chainId !== "0x38") throw new Error("Please connect to BSC network first");

      const usdtContract = new ethers.Contract(USDT_ADDRESS, USDT_ABI, signer);
      const decimals = await usdtContract.decimals();
      const balance = await usdtContract.balanceOf(userAddress);
      const amountInUSDT = ethers.parseUnits(num.toString(), decimals);
      if (balance < amountInUSDT) throw new Error("Insufficient USDT balance");

      toast.info("Please confirm the transaction in your wallet...");
      const tx = await usdtContract.transfer(PAYMENT_ADDRESS, amountInUSDT);
      toast.info("Transaction submitted! Waiting for confirmation...");
      const receipt = await tx.wait();
      if (!receipt || receipt.status !== 1) throw new Error("Transaction failed on blockchain");

      const response = await sendPaymentDetail({ txnHash: tx.hash, amount: num, toWalletAddress: PAYMENT_ADDRESS, fromWalletAddress: userAddress });
      if (response?.success === false) throw new Error(response.message || "Investment processing failed");

      try {
        const ur = await Axios.get("/api/user/get-user");
        if (ur?.data?.success && ur?.data?.data) dispatch(updateUserData(ur.data.data));
      } catch {}

      Swal.fire({ icon: "success", title: "Investment Successful!", text: `Your investment of ${getMoneySymbol()}${num} has been processed.`, timer: 3000, background: "#061325", color: "#f0ead8", confirmButtonColor: "#D4AF37" });
      setAmount("");
    } catch (error) {
      Swal.fire({ icon: "error", title: "Investment Failed", text: error.message || "Failed to complete investment.", background: "#061325", color: "#f0ead8" });
    } finally {
      dispatch(setLoading(false));
    }
  };

  const num = Number(amount) || 0;
  const isValid = amount && !isNaN(num) && num >= MINIMUM_AMOUNT;
  const isBelowMin = amount && num > 0 && num < MINIMUM_AMOUNT;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative rounded-xl overflow-hidden"
      style={{
        background: "linear-gradient(145deg, #0a1f3a 0%, #061325 50%, #020B1E 100%)",
        border: "1px solid rgba(212,175,55,.28)",
        boxShadow: "0 4px 32px rgba(0,8,20,.5)",
      }}
    >
      {/* Gold top accent */}
      <div style={{ height: 3, background: "linear-gradient(90deg, transparent, #D4AF37 40%, #F4C542 60%, transparent)" }} />

      <div className="p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-7">
          <div className="w-13 h-13 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ width: 52, height: 52, background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.3)" }}>
            <RiCoinsFill size={26} style={{ color: "#D4AF37" }} />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold" style={{ color: "#F0EAD8" }}>
              Direct Investment
            </h2>
            <p className="text-sm mt-0.5" style={{ color: "rgba(240,234,216,.5)" }}>
              Invest directly using your wallet via USDT on BSC
            </p>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(212,175,55,.2), transparent)", marginBottom: 24 }} />

        <div className="space-y-5">
          {/* Amount input */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold mb-2"
              style={{ color: "rgba(212,175,55,.8)" }}>
              <RiWallet3Fill size={15} />
              Investment Amount ({getMoneySymbol()})
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold"
                style={{ color: "rgba(212,175,55,.5)" }}>$</span>
              <input
                type="number"
                value={amount}
                onChange={handleChange}
                min={MINIMUM_AMOUNT}
                placeholder={`Minimum ${getMoneySymbol()}${MINIMUM_AMOUNT}`}
                className="w-full pl-9 pr-4 py-4 rounded-xl text-lg font-semibold outline-none transition-all"
                style={{
                  background: "rgba(212,175,55,.05)",
                  border: `1px solid ${isBelowMin ? "rgba(239,68,68,.5)" : isValid ? "rgba(34,197,94,.4)" : "rgba(212,175,55,.25)"}`,
                  color: "#F0EAD8",
                }}
                onFocus={e => e.target.style.borderColor = "rgba(212,175,55,.6)"}
                onBlur={e => e.target.style.borderColor = isBelowMin ? "rgba(239,68,68,.5)" : isValid ? "rgba(34,197,94,.4)" : "rgba(212,175,55,.25)"}
              />
              {isValid && (
                <CheckCircle size={16} className="absolute right-4 top-1/2 -translate-y-1/2"
                  style={{ color: "#22c55e" }} />
              )}
            </div>
            {isBelowMin && (
              <p className="flex items-center gap-1.5 mt-2 text-xs" style={{ color: "#ef4444" }}>
                <AlertCircle size={12} />
                Minimum investment is {getMoneySymbol()}{MINIMUM_AMOUNT}
              </p>
            )}
          </div>

          {/* Info box */}
          <div className="p-4 rounded-xl space-y-2"
            style={{ background: "rgba(212,175,55,.04)", border: "1px solid rgba(212,175,55,.15)" }}>
            <p className="flex items-center gap-2 text-sm font-semibold mb-3"
              style={{ color: "#F0EAD8" }}>
              <RiShieldCheckLine size={16} style={{ color: "#22c55e" }} />
              Secure Investment Details
            </p>
            {[
              `Minimum investment: ${getMoneySymbol()}${MINIMUM_AMOUNT}`,
              "Payment via USDT on BSC (BEP-20) network",
              "Connect to your registered wallet address",
              "Transaction confirmed on blockchain before processing",
            ].map((item, i) => (
              <p key={i} className="flex items-start gap-2 text-xs"
                style={{ color: "rgba(240,234,216,.55)" }}>
                <span style={{ color: "#D4AF37", flexShrink: 0, marginTop: 1 }}>•</span>
                {item}
              </p>
            ))}
          </div>

          {/* Summary row */}
          {isValid && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="flex items-center justify-between px-4 py-3 rounded-xl"
              style={{ background: "rgba(34,197,94,.06)", border: "1px solid rgba(34,197,94,.2)" }}
            >
              <span className="text-sm" style={{ color: "rgba(240,234,216,.6)" }}>You are investing:</span>
              <span className="text-lg font-black" style={{ color: "#22c55e" }}>
                {getMoneySymbol()}{Number(amount).toLocaleString()} USDT
              </span>
            </motion.div>
          )}

          {/* Invest button */}
          <motion.button
            onClick={handleInvest}
            disabled={!isValid}
            className="w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-3 transition-all duration-300"
            style={isValid
              ? { background: "linear-gradient(135deg, #b78f1c, #D4AF37)", color: "#020B1E", boxShadow: "0 4px 20px rgba(212,175,55,.3)" }
              : { background: "rgba(240,234,216,.05)", border: "1px solid rgba(240,234,216,.1)", color: "rgba(240,234,216,.3)", cursor: "not-allowed" }
            }
            whileHover={isValid ? { scale: 1.02 } : {}}
            whileTap={isValid ? { scale: 0.98 } : {}}
          >
            <Wallet size={18} />
            {!isValid
              ? `Enter Amount (min ${getMoneySymbol()}${MINIMUM_AMOUNT})`
              : `Invest ${getMoneySymbol()}${Number(amount).toLocaleString()} Now`}
            {isValid && <ArrowRight size={18} />}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default DirectInvestmentCard;
