const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({

sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

energyAmount: { type: Number, required: true, min: 0.01 },

pricePerUnit: { type: Number, required: true, min: 0.1 },

type: { type: String, default: 'SOLAR', enum: ['SOLAR', 'WIND', 'OTHER'] },

title: { type: String, default: 'Solar Energy' },

description: { type: String },

avatar: { type: String },

distance: { type: String },

rating: { type: Number, default: 5, min: 0, max: 5 },

sales: { type: Number, default: 0, min: 0 },

status: { type: String, enum: ['active', 'sold', 'cancelled', 'expired'], default: 'active' },

listingDuration: { type: Number, default: 24 }, // hours

expiresAt: { type: Date },

location: { type: String },

minOrderQuantity: { type: Number, default: 0.1 },

maxOrderQuantity: { type: Number },

views: { type: Number, default: 0 },

totalRevenue: { type: Number, default: 0, min: 0 },

buyerCount: { type: Number, default: 0 },

lastUpdated: { type: Date, default: Date.now },
}, { timestamps: true, indexes: true });

// Create compound index for faster queries
listingSchema.index({ sellerId: 1, status: 1 });
listingSchema.index({ status: 1, pricePerUnit: 1 });
listingSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Listing', listingSchema);
