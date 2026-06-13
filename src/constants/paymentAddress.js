/**
 * Payment Address Constants
 * This is the wallet address for receiving:
 * - User investments
 * - AI Agent purchase payments
 */

// Main payment address for receiving investments and AI agent purchases
export const PAYMENT_ADDRESS = "0xB15BF62F7F9C7d64E7EbFA9F37f031EFfa6ad838";
// export const PAYMENT_ADDRESS = "0x50c0EDDb46fa8F89BeadEb7989131A96E5e58B94";

// USDT Contract Address on BSC
export const USDT_CONTRACT_ADDRESS = "0x55d398326f99059fF775485246999027B3197955";

/**
 * Get payment address - always returns the constant PAYMENT_ADDRESS
 * This ensures single source of truth for payment address
 * @returns {string} Payment address
 */
export const getPaymentAddress = () => {
  // Always return the constant to ensure consistency
  // Environment variable is checked but not used if it doesn't match
  const envAddress = import.meta.env.VITE_PAYMENT_ADDRESS;
  
  if (envAddress && envAddress.toLowerCase() === PAYMENT_ADDRESS.toLowerCase()) {
    return PAYMENT_ADDRESS;
  }
  
  if (envAddress && envAddress.toLowerCase() !== PAYMENT_ADDRESS.toLowerCase()) {
    console.warn("⚠️ Environment payment address does not match expected address, using constant:", {
      envAddress,
      usingAddress: PAYMENT_ADDRESS
    });
  }
  
  return PAYMENT_ADDRESS;
};

/**
 * Validate payment address
 * @param {string} address - Address to validate
 * @returns {boolean} True if address is valid
 */
export const isValidPaymentAddress = (address) => {
  if (!address) return false;
  return address.toLowerCase() === PAYMENT_ADDRESS.toLowerCase();
};

