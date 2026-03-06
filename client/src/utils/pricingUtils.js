/**
 * Pricing Utility for EchoGrid
 * Handles pricing logic with floor and ceiling constraints
 */

// Constants for price bounds
const PRICE_MIN = 4; // ₹4 per kWh (floor)
const PRICE_MAX = 6; // ₹6 per kWh (ceiling)

/**
 * Clamps a price to the allowed range (₹4-₹6 per kWh)
 * @param {number} price - Price to clamp
 * @returns {number} Clamped price within ₹4-₹6 range
 */
export const clampPrice = (price) => {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    if (isNaN(numPrice)) return PRICE_MIN;
    return Math.max(PRICE_MIN, Math.min(PRICE_MAX, numPrice));
};

/**
 * Generates a realistic random price within the ₹4-₹6 range
 * @returns {number} Random price between ₹4-₹6 per kWh
 */
export const generateRealisticPrice = () => {
    const randomPrice = PRICE_MIN + Math.random() * (PRICE_MAX - PRICE_MIN);
    return parseFloat(randomPrice.toFixed(2));
};

/**
 * Calculates transaction cost with price clamping
 * @param {number} energyAmount - Amount of energy in kWh
 * @param {number} pricePerUnit - Price per kWh (will be clamped)
 * @returns {object} Object with subtotal, cost, and clamped price
 */
export const calculateTransactionCost = (energyAmount, pricePerUnit) => {
    const clampedPrice = clampPrice(pricePerUnit);
    const subtotal = energyAmount * clampedPrice;
    const networkFee = subtotal * 0.02; // 2% fee
    const totalCost = subtotal + networkFee;
    
    return {
        clampedPrice,
        subtotal,
        networkFee,
        totalCost
    };
};

/**
 * Validates if a price is within acceptable range
 * @param {number} price - Price to validate
 * @returns {boolean} True if price is valid within ₹4-₹6
 */
export const isPriceValid = (price) => {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    return !isNaN(numPrice) && numPrice >= PRICE_MIN && numPrice <= PRICE_MAX;
};

/**
 * Gets price bounds
 * @returns {object} Min and max price constants
 */
export const getPriceBounds = () => ({
    min: PRICE_MIN,
    max: PRICE_MAX,
    range: `₹${PRICE_MIN}-₹${PRICE_MAX} per kWh`
});

export default {
    clampPrice,
    generateRealisticPrice,
    calculateTransactionCost,
    isPriceValid,
    getPriceBounds,
    PRICE_MIN,
    PRICE_MAX
};
