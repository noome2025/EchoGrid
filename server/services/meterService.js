const meterMemoryDB = { grid: [] }; const startSimulation = () => {
setInterval(() => {
const timestamp = new Date().toISOString();
const generated = (Math.random() * 2).toFixed(2);
const consumed = (Math.random() * 1.5).toFixed(2);
meterMemoryDB.grid.push({ timestamp, generatedKWh: parseFloat(generated), consumedKWh: parseFloat(consumed) });
if (meterMemoryDB.grid.length > 100) meterMemoryDB.grid.shift();
}, 5000);
console.log('Simulated Smart Meter Service started (5s interval)'); }; const getLiveMeterData = () => meterMemoryDB.grid[meterMemoryDB.grid.length - 1] || null; module.exports = { startSimulation, getLiveMeterData };