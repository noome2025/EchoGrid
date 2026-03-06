const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const Transaction = require('../models/Transaction');
const User = require('../models/User');

// Get all transactions for user (as buyer or seller)
router.get('/', auth, async (req, res) => {
    try {
        const txs = await Transaction.find({
            $or: [{ buyerId: req.user.id }, { sellerId: req.user.id }]
        })
            .populate('buyerId', 'name email upiId')
            .populate('sellerId', 'name email upiId rating')
            .populate('listingId', 'energyAmount type')
            .sort({ createdAt: -1 });

        res.json(txs);
    } catch (err) {
        console.error('Get transactions error:', err);
        res.status(500).json({ msg: 'Failed to fetch transactions' });
    }
});

// Get transactions as seller
router.get('/sales', auth, async (req, res) => {
    try {
        const txs = await Transaction.find({ sellerId: req.user.id })
            .populate('buyerId', 'name email upiId')
            .populate('listingId', 'energyAmount type')
            .sort({ createdAt: -1 });

        // Calculate stats
        const totalEnergySold = txs.reduce((sum, t) => sum + t.energyAmount, 0);
        const totalRevenue = txs.reduce((sum, t) => sum + t.totalAmount, 0);

        res.json({
            transactions: txs,
            stats: {
                totalTransactions: txs.length,
                totalEnergySold: parseFloat(totalEnergySold.toFixed(2)),
                totalRevenue: parseFloat(totalRevenue.toFixed(2)),
                averagePrice: txs.length > 0 ? parseFloat((totalRevenue / totalEnergySold).toFixed(2)) : 0
            }
        });
    } catch (err) {
        console.error('Get sales error:', err);
        res.status(500).json({ msg: 'Failed to fetch sales transactions' });
    }
});

// Get transactions as buyer
router.get('/purchases', auth, async (req, res) => {
    try {
        const txs = await Transaction.find({ buyerId: req.user.id })
            .populate('sellerId', 'name email rating')
            .populate('listingId', 'energyAmount type')
            .sort({ createdAt: -1 });

        // Calculate stats
        const totalEnergyBought = txs.reduce((sum, t) => sum + t.energyAmount, 0);
        const totalSpent = txs.reduce((sum, t) => sum + t.totalAmount, 0);

        res.json({
            transactions: txs,
            stats: {
                totalTransactions: txs.length,
                totalEnergyBought: parseFloat(totalEnergyBought.toFixed(2)),
                totalSpent: parseFloat(totalSpent.toFixed(2)),
                averagePrice: txs.length > 0 ? parseFloat((totalSpent / totalEnergyBought).toFixed(2)) : 0
            }
        });
    } catch (err) {
        console.error('Get purchases error:', err);
        res.status(500).json({ msg: 'Failed to fetch purchase transactions' });
    }
});

// Rate a transaction as buyer
router.post('/:id/rate-seller', auth, async (req, res) => {
    try {
        const { rating, review } = req.body;

        if (!rating || rating < 1 || rating > 5) {
            return res.status(400).json({ msg: 'Rating must be between 1 and 5' });
        }

        const tx = await Transaction.findById(req.params.id);
        if (!tx) {
            return res.status(404).json({ msg: 'Transaction not found' });
        }

        if (tx.buyerId.toString() !== req.user.id) {
            return res.status(403).json({ msg: 'Only buyers can rate sellers' });
        }

        tx.rating = rating;
        tx.review = review || null;
        await tx.save();

        // Update seller's rating
        const seller = await User.findById(tx.sellerId);
        const allRatings = await Transaction.find({ sellerId: tx.sellerId, rating: { $exists: true } });
        const avgRating = allRatings.reduce((sum, t) => sum + t.rating, 0) / allRatings.length;
        seller.rating = parseFloat(avgRating.toFixed(2));
        await seller.save();

        res.json({ msg: 'Rating submitted successfully', transaction: tx });
    } catch (err) {
        console.error('Rate transaction error:', err);
        res.status(500).json({ msg: 'Failed to submit rating' });
    }
});

// Rate a transaction as seller
router.post('/:id/rate-buyer', auth, async (req, res) => {
    try {
        const { rating, review } = req.body;

        if (!rating || rating < 1 || rating > 5) {
            return res.status(400).json({ msg: 'Rating must be between 1 and 5' });
        }

        const tx = await Transaction.findById(req.params.id);
        if (!tx) {
            return res.status(404).json({ msg: 'Transaction not found' });
        }

        if (tx.sellerId.toString() !== req.user.id) {
            return res.status(403).json({ msg: 'Only sellers can rate buyers' });
        }

        tx.sellerRating = rating;
        tx.sellerReview = review || null;
        await tx.save();

        res.json({ msg: 'Buyer rating submitted successfully', transaction: tx });
    } catch (err) {
        console.error('Rate buyer error:', err);
        res.status(500).json({ msg: 'Failed to submit rating' });
    }
});

module.exports = router;