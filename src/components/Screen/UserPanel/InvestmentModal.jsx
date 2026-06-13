/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { ethers } from "ethers";
import Swal from "sweetalert2";
import { getMoneySymbol } from "../../../utils/additionalFunc";
import { setLoading } from "../../../redux/slices/loadingSlice";
import { updateUserData } from "../../../redux/slices/authSlice";
import { sendPaymentDetail } from "../../../api/user.api";
import { MainContent, Axios } from "../../../constants/mainContent";
import { getPaymentAddress, PAYMENT_ADDRESS } from "../../../constants/paymentAddress";

const InvestmentModal = ({ plan, onClose }) => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state) => state?.isLoggedUser?.data);
  console.log(userInfo)
  const [amount, setAmount] = useState(0);
  const MINIMUM_AMOUNT = 0.5;

  useEffect(() => {
    // Use plan min if it's higher than global minimum, otherwise use global minimum
    const initialAmount = plan?.min && plan.min > MINIMUM_AMOUNT ? plan.min : MINIMUM_AMOUNT;
    setAmount(initialAmount);
  }, [plan]);

  const USDT_ADDRESS = "0x55d398326f99059fF775485246999027B3197955";
  const USDT_ABI = [
    "function allowance(address owner, address spender) view returns (uint256)",
    "function approve(address spender, uint256 amount) returns (bool)",
    "function transfer(address to, uint256 amount) returns (bool)",
    "function balanceOf(address account) view returns (uint256)",
    "function decimals() view returns (uint8)",
  ];

  const handleChange = (e) => {
    const value = e.target.value;
    // Only update if value is empty or a valid number
    // Allow empty string, numbers, and decimal numbers
    if (value === '' || (!isNaN(value) && !isNaN(parseFloat(value)) && parseFloat(value) >= 0)) {
      setAmount(value);
    }
  };

  const handleConnectAndPayment = async () => {
    // Handle empty string or invalid input
    if (!amount || amount === '' || amount === 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    
    const numberAmount = Number(amount);
    
    if (isNaN(numberAmount) || numberAmount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    
    // Determine the actual minimum (plan min or global minimum, whichever is higher)
    const actualMinimum = plan?.min && plan.min > MINIMUM_AMOUNT ? plan.min : MINIMUM_AMOUNT;
    
    if (numberAmount < actualMinimum) {
      toast.error(`Minimum investment amount is ${getMoneySymbol()}${actualMinimum}`);
      return;
    }
    
    // Check if amount exceeds plan max (if plan has max)
    if (plan?.max && plan.max !== Infinity && numberAmount > plan.max) {
      toast.error(`Maximum investment amount for this plan is ${getMoneySymbol()}${plan.max}`);
      return;
    }
    try {
      dispatch(setLoading(true));

      if (window.ethereum) {
        const walletType = sessionStorage.getItem("walletType");
        if (walletType === "safepal") {
          const isSafePal =
            window.ethereum.isSafePal ||
            navigator.userAgent.toLowerCase().includes("safepal");
          if (!isSafePal) {
            throw new Error("Please use SafePal wallet.");
          }
        }
        if (walletType === "metamask") {
          const isMetaMask = window.ethereum.isMetaMask;
          if (!isMetaMask) {
            throw new Error("Please use MetaMask wallet.");
          }
        }
        if (walletType === "trustwallet") {
          const isTrustWallet = window.ethereum.isTrust;
          if (!isTrustWallet) {
            throw new Error("Please use Trust Wallet.");
          }
        }
        if (walletType === "bitget") {
          const isBitget = window.ethereum.isBitKeep || window.bitkeep || window.ethereum.isBitget;
          if (!isBitget) {
            throw new Error("Please use Bitget wallet.");
          }
        }
        await window.ethereum.request({ method: "eth_requestAccounts" });

        try {
          await window.ethereum.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: "0x38" }],
          });
        } catch (switchError) {
          if (switchError.code === 4902) {
            try {
              await window.ethereum.request({
                method: "wallet_addEthereumChain",
                params: [
                  {
                    chainId: "0x38",
                    chainName: "Binance Smart Chain",
                    nativeCurrency: {
                      name: "BNB",
                      symbol: "BNB",
                      decimals: 18,
                    },
                    rpcUrls: ["https://bsc-dataseed1.binance.org/"],
                    blockExplorerUrls: ["https://bscscan.com/"],
                  },
                ],
              });
            } catch (addError) {
              console.error("Error adding BSC network:", addError);
              throw new Error("Failed to add BSC network");
            }
          } else {
            throw switchError;
          }
        }

        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const userAddress = await signer.getAddress();
        console.log("Connected wallet address:", userAddress);
        if (userAddress != userInfo?.account) {
          throw new Error("Please connect to the registered wallet.");
        }
        // Use PAYMENT_ADDRESS constant directly to ensure consistency
        const recipientAddress = PAYMENT_ADDRESS;
        if (!recipientAddress) {
          toast.error("Payment address not configured");
          return;
        }
        
        console.log("✅ Using payment address:", recipientAddress);

        const chainId = await window.ethereum.request({
          method: "eth_chainId",
        });
        if (chainId !== "0x38") {
          throw new Error("Please connect to BSC network first");
        }

        const usdtContract = new ethers.Contract(
          USDT_ADDRESS,
          USDT_ABI,
          signer
        );

        // Get USDT decimals from contract
        let decimals = 18; // Default to 18
        try {
          decimals = await usdtContract.decimals();
          console.log(`Token decimals: ${decimals}`);
        } catch (error) {
          console.error("Error fetching USDT decimals, using default 18:", error);
          // Continue with default 18 decimals
        }

        const balance = await usdtContract.balanceOf(userAddress);
        // Ensure amount is converted to number and then to string for parseUnits
        const amountToInvest = Number(amount);
        if (isNaN(amountToInvest) || amountToInvest <= 0) {
          throw new Error("Invalid investment amount");
        }
        const amountInUSDT = ethers.parseUnits(amountToInvest.toString(), decimals);

        if (balance < amountInUSDT) {
          throw new Error("Insufficient USDT balance");
        }

        const tx = await usdtContract.transfer(recipientAddress, amountInUSDT);
        console.log("⏳ Waiting for transaction confirmation...");
        const receipt = await tx.wait();
        
        if (!receipt || receipt.status !== 1) {
          throw new Error("Transaction failed on blockchain");
        }
        
        console.log("✅ Transaction confirmed:", {
          hash: tx.hash,
          blockNumber: receipt.blockNumber,
          status: receipt.status
        });
        console.log("💰 Transaction amount sent:", amountToInvest);
        console.log("💰 Transaction amount in USDT units:", amountInUSDT.toString());

        await onSuccess({
        //   packageId: plan._id,
          txnHash: tx.hash,
          amount: amountToInvest, // Send as number, not string
          toWalletAddress: recipientAddress,
          fromWalletAddress: userAddress,
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Connection Failed",
          text: "Wallet is not installed.",
        });
        throw new Error("Wallet is not installed.");
      }
    } catch (error) {
      console.error("❌ Error during wallet connection or payment:", error);
      let errorMessage = "Failed to connect wallet or complete payment. Please try again.";
      
      if (error.message) {
        errorMessage = error.message;
      } else if (error?.reason) {
        errorMessage = error.reason;
      } else if (error?.data?.message) {
        errorMessage = error.data.message;
      }
      
      Swal.fire({
        icon: "error",
        title: "Operation Failed",
        text: errorMessage,
      });
    } finally {
      dispatch(setLoading(false));
    }
  };

  const onSuccess = async (data) => {
    try {
      dispatch(setLoading(true));
      // Ensure amount is a number before sending
      const investmentData = {
        ...data,
        amount: Number(data.amount) // Explicitly convert to number
      };
      console.log("📤 Sending investment data:", investmentData);
      console.log("📤 Investment amount (number):", investmentData.amount);
      console.log("📤 Investment amount (type):", typeof investmentData.amount);
      console.log("📤 Transaction hash:", investmentData.txnHash);
      
      const response = await sendPaymentDetail(investmentData);
      console.log("✅ Investment response:", response);
      
      // Check if response indicates success
      if (response?.success === false) {
        // Transaction was sent on blockchain but backend failed
        // Show warning to user and provide transaction hash
        Swal.fire({
          icon: "warning",
          title: "Payment Sent but Processing Failed",
          html: `
            <p>Your payment of ${getMoneySymbol()}${investmentData.amount} was sent successfully.</p>
            <p>However, there was an issue processing your investment.</p>
            <p><strong>Transaction Hash:</strong></p>
            <p style="font-family: monospace; font-size: 12px; word-break: break-all;">${investmentData.txnHash}</p>
            <p>Please contact support with this transaction hash.</p>
          `,
          confirmButtonText: "OK"
        });
        return;
      }

      // Refresh user data from API to get updated investment amount
      try {
        const userResponse = await Axios.get("/api/user/get-user");
        if (userResponse?.data?.success && userResponse?.data?.data) {
          // Update Redux store with fresh user data
          dispatch(updateUserData(userResponse.data.data));
          console.log("✅ User data refreshed after investment:", userResponse.data.data.investment);
        }
      } catch (refreshError) {
        console.warn("⚠️ Failed to refresh user data:", refreshError);
        // If we got investment amount in the response, use that
        if (response?.data?.investment !== undefined) {
          dispatch(updateUserData({ investment: response.data.investment }));
        }
      }

      // Close modal and show success
      onClose();
      
      if (response?.success !== false) {
        toast.success(`Investment of ${getMoneySymbol()}${investmentData.amount} successful!`);
      } else {
        toast.error(response?.message || "Investment failed. Please try again.");
      }
    } catch (error) {
      console.error("❌ Error during investment processing:", error);
      // If we have transaction hash, show it to user
      if (data?.txnHash) {
        Swal.fire({
          icon: "warning",
          title: "Payment Sent but Processing Failed",
          html: `
            <p>Your payment was sent successfully.</p>
            <p>However, there was an issue processing your investment.</p>
            <p><strong>Transaction Hash:</strong></p>
            <p style="font-family: monospace; font-size: 12px; word-break: break-all;">${data.txnHash}</p>
            <p>Please contact support with this transaction hash.</p>
          `,
          confirmButtonText: "OK"
        });
      } else {
        toast.error(error?.message || "Failed to process investment. Please try again.");
      }
    } finally {
      dispatch(setLoading(false));
    }
  };

  if (!plan) return null;

  // Calculate the actual minimum (plan min or global minimum, whichever is higher)
  const actualMinimum = plan?.min && plan.min > MINIMUM_AMOUNT ? plan.min : MINIMUM_AMOUNT;
  const numberAmount = Number(amount) || 0;
  const isAmountValid = amount && !isNaN(numberAmount) && numberAmount >= actualMinimum && (!plan?.max || plan.max === Infinity || numberAmount <= plan.max);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-slate-800 border border-slate-700/50 rounded-2xl p-8 w-full max-w-md m-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-white">
            Invest in {MainContent.appName}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-xl"
          >
            <i className="fa-solid fa-times"></i>
          </button>
        </div>

        <div className="space-y-4">
          <div className="text-sm text-slate-400">
            <span className="font-semibold text-white">
              Minimum Investment: {getMoneySymbol()}{actualMinimum}
            </span>
          </div>

          <div>
            <label className="text-sm text-slate-400 mb-2 block">
              Investment Amount ({getMoneySymbol()})
            </label>
            <input
              type="number"
              value={amount}
              onChange={handleChange}
              min={actualMinimum}
              placeholder={`Enter amount (minimum ${getMoneySymbol()}${actualMinimum})`}
              className="w-full bg-slate-900/50 border border-slate-700 rounded-lg py-3 px-4 text-white text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
            />
            {amount && numberAmount < actualMinimum && (
              <p className="text-red-400 text-xs mt-1">
                Minimum investment amount is {getMoneySymbol()}{actualMinimum}
              </p>
            )}
          </div>

          <div className="text-xs text-slate-500 p-3 bg-slate-900/50 rounded-lg">
            You are investing **{amount}
            {getMoneySymbol()}** in the **{plan.title}** plan. Returns are
            calculated based on the plan's APY.
          </div>

          <button
            onClick={handleConnectAndPayment}
            disabled={!isAmountValid}
            className={`w-full p-3 rounded-xl font-semibold text-lg transition-colors shadow-lg ${
              !isAmountValid
                ? "bg-slate-700 text-slate-400 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-500 shadow-blue-600/30"
            }`}
          >
            {!isAmountValid
              ? `Minimum ${getMoneySymbol()}${actualMinimum} Required`
              : `Confirm ${getMoneySymbol()}${amount}`
            }
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvestmentModal;
