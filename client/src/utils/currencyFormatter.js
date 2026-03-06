/**
 * Currency Utility for EchoGrid
 * Handles all currency formatting and conversions for Indian Rupees (INR)
 */

// Removed USD_TO_INR conversion as prices are now directly in INR

/**
 * Formats amount as INR with currency symbol
 * @param {number} inrAmount - Amount in INR
 * @returns {string} Formatted string in INR (e.g., "₹415.00")
 */
export const formatINR = (inrAmount) => {
    // Handle string inputs by parsing to number
    const numAmount = typeof inrAmount === 'string' ? parseFloat(inrAmount) : inrAmount;
    if (!numAmount || isNaN(numAmount)) return '₹0.00';
    return `₹${numAmount.toFixed(2)}`;
};

/**
 * Formats amount as INR without currency symbol
 * @param {number} inrAmount - Amount in INR
 * @returns {string} Formatted number (e.g., "415.00")
 */
export const formatINRValue = (inrAmount) => {
    if (!inrAmount || isNaN(inrAmount)) return '0.00';
    return inrAmount.toFixed(2);
};

/**
 * Formats amount as INR with text label
 * @param {number} inrAmount - Amount in INR
 * @param {string} label - Label text (e.g., "/kWh")
 * @returns {string} Formatted string with label (e.g., "₹415.00/kWh")
 */
export const formatINRWithLabel = (inrAmount, label = '') => {
    if (!inrAmount || isNaN(inrAmount)) return `₹0.00${label ? label : ''}`;
    return `₹${inrAmount.toFixed(2)}${label ? label : ''}`;
};

/**
 * Formats compact currency for display (e.g., "₹1.2K" or "₹5.4L")
 * @param {number} inrAmount - Amount in INR
 * @returns {string} Compact formatted string
 */
export const formatINRCompact = (inrAmount) => {
    if (!inrAmount || isNaN(inrAmount)) return '₹0';
    if (inrAmount >= 1e7) return `₹${(inrAmount / 1e7).toFixed(1)}Cr`;
    if (inrAmount >= 1e5) return `₹${(inrAmount / 1e5).toFixed(1)}L`;
    if (inrAmount >= 1e3) return `₹${(inrAmount / 1e3).toFixed(1)}K`;
    return `₹${inrAmount.toFixed(2)}`;
};

/**
 * Validates if amount is valid for formatting
 * @param {number} amount - Amount to validate
 * @returns {boolean} True if valid number
 */
export const isValidAmount = (amount) => {
    return !isNaN(amount) && amount !== null && amount !== undefined;
};

/**
 * Gets INR symbol
 * @returns {string} INR symbol "₹"
 */
export const getINRSymbol = () => '₹';

/**
 * Gets exchange rate
 * @returns {number} Current USD to INR exchange rate
 */
export const getExchangeRate = () => 83;

export default {
    formatINR,
    formatINRValue,
    formatINRWithLabel,
    formatINRCompact,
    isValidAmount,
    getINRSymbol,
    getExchangeRate,
};
