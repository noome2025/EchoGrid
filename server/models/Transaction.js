const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({

buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

listingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing', required: true },

energyAmount: { type: Number, required: true, min: 0.01 },

pricePerUnit: { type: Number, required: true },

totalAmount: { type: Number, required: true, min: 0 },

status: { type: String, enum: ['completed', 'pending', 'failed', 'cancelled'], default: 'pending' },

paymentMethod: { type: String, enum: ['UPI', 'WALLET', 'BANK', 'SIMULATION'], default: 'SIMULATION' },

paymentId: { type: String }, // UPI/Payment gateway transaction ID

buyerUPI: { type: String },

sellerUPI: { type: String },

transactionHash: { type: String }, // For blockchain integration

notes: { type: String },

completedAt: { type: Date },

failureReason: { type: String },

rating: { type: Number, min: 1, max: 5 }, // Buyer's rating

review: { type: String }, // Buyer's review

sellerRating: { type: Number, min: 1, max: 5 }, // Seller's rating

sellerReview: { type: String }, // Seller's review
}, { timestamps: true, indexes: true });

// Create indexes for faster queries
transactionSchema.index({ buyerId: 1, createdAt: -1 });
transactionSchema.index({ sellerId: 1, createdAt: -1 });
transactionSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model('Transaction', transactionSchema);
