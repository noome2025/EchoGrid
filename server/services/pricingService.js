const meterService = require('./meterService');  const calculatePrice = () => {
// Current simulated data limits
const basePrice = 4.50; // Grid base price per kWh in local currency
const floorPrice = 3.00; // Minimum allowed P2P price
const ceilingPrice = 6.00; // Maximum allowed P2P price
const currentHour = new Date().getHours();
// Simulate peak hours: 18:00 to 22:00
let peakFactor = 0;
if (currentHour >= 18 && currentHour <= 22) {
peakFactor = 1.00;
} else if (currentHour >= 10 && currentHour <= 15) {
// Solar generation peak, lower prices
peakFactor = -0.50;
}
// Get live data for demand logic
const liveData = meterService.getLiveMeterData();
let demandFactor = 0;
let demandLevel = 'Normal';
if (liveData) {
// Simulated demand logic based on generation and consumption
if (liveData.consumedKWh > liveData.generatedKWh * 1.2) {
demandFactor = 0.75;
demandLevel = 'High';
} else if (liveData.generatedKWh > liveData.consumedKWh * 1.5) {
demandFactor = -0.25;
demandLevel = 'Low';
}
}
// Formula calculation
let finalPrice = basePrice + demandFactor + peakFactor;
// Clamp between floor and ceiling
finalPrice = Math.max(floorPrice, Math.min(finalPrice, ceilingPrice));
return {
price: parseFloat(finalPrice.toFixed(2)),
basePrice,
demandFactor,
peakFactor,
demandLevel,
floorPrice,
ceilingPrice
}; };  module.exports = { calculatePrice };