const mongoose = require('mongoose');

const meterDataSchema = new mongoose.Schema({

userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

generatedKWh: { type: Number, default: 0, min: 0 },

consumedKWh: { type: Number, default: 0, min: 0 },

excessKWh: { type: Number, default: 0, min: 0 }, // Generated - Consumed

gridFeedKWh: { type: Number, default: 0, min: 0 }, // Sent to grid

gridDrawKWh: { type: Number, default: 0, min: 0 }, // Drawn from grid

batteryCapacity: { type: Number, default: 0, min: 0 }, // For storage enabled homes

batteryUsage: { type: Number, default: 0, min: 0 },

realTimePrice: { type: Number }, // Current market price

timestamp: { type: Date, default: Date.now },

interval: { type: Number, default: 5 }, // Reading interval in minutes

meterStatus: { type: String, enum: ['active', 'inactive', 'error'], default: 'active' },

dataQuality: { type: Number, default: 100, min: 0, max: 100 }, // Percentage
}, { timestamps: true, indexes: true });

// Create indexes
meterDataSchema.index({ userId: 1, timestamp: -1 });
meterDataSchema.index({ timestamp: -1 });

module.exports = mongoose.model('MeterData', meterDataSchema);
