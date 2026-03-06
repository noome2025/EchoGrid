const express = require('express');
const router = express.Router();
const Listing = require('../models/Listing');

// Get all active listings with filters
router.get('/', async (req, res) => {
    try {
        const { minPrice, maxPrice, energyAmount, sortBy, limit } = req.query;

        // Build query
        let query = { status: 'active' };

        // Price filter
        if (minPrice || maxPrice) {
            query.pricePerUnit = {};
            if (minPrice) query.pricePerUnit.$gte = parseFloat(minPrice);
            if (maxPrice) query.pricePerUnit.$lte = parseFloat(maxPrice);
        }

        // Energy amount filter
        if (energyAmount) {
            query.energyAmount = { $gte: parseFloat(energyAmount) };
        }

        // Build sort
        let sortObj = { createdAt: -1 };
        if (sortBy === 'price-low') sortObj = { pricePerUnit: 1 };
        else if (sortBy === 'price-high') sortObj = { pricePerUnit: -1 };
        else if (sortBy === 'newest') sortObj = { createdAt: -1 };
        else if (sortBy === 'popular') sortObj = { sales: -1 };

        // Execute query with pagination
        const pageLimit = parseInt(limit) || 20;
        const listings = await Listing.find(query)
            .populate('sellerId', 'name email upiId rating sales totalTransactions')
            .sort(sortObj)
            .limit(pageLimit);

        // Get total count for pagination
        const total = await Listing.countDocuments(query);

        res.json({
            listings,
            pagination: {
                total,
                count: listings.length,
                limit: pageLimit
            }
        });
    } catch (err) {
        console.error('Get marketplace listings error:', err);
        res.status(500).json({ msg: 'Failed to fetch listings' });
    }
});

// Search listings
router.get('/search', async (req, res) => {
    try {
        const { q, type } = req.query;

        let query = { status: 'active' };

        if (q) {
            query.$or = [
                { title: { $regex: q, $options: 'i' } },
                { description: { $regex: q, $options: 'i' } },
                { location: { $regex: q, $options: 'i' } }
            ];
        }

        if (type) {
            query.type = type;
        }

        const listings = await Listing.find(query)
            .populate('sellerId', 'name email rating sales')
            .sort({ createdAt: -1 })
            .limit(20);

        res.json(listings);
    } catch (err) {
        console.error('Search listings error:', err);
        res.status(500).json({ msg: 'Failed to search listings' });
    }
});

// Get single listing
router.get('/:id', async (req, res) => {
    try {
        const listing = await Listing.findByIdAndUpdate(
            req.params.id,
            { $inc: { views: 1 } },
            { new: true }
        ).populate('sellerId', 'name email upiId rating sales totalTransactions');

        if (!listing) {
            return res.status(404).json({ msg: 'Listing not found' });
        }

        res.json(listing);
    } catch (err) {
        console.error('Get listing error:', err);
        res.status(500).json({ msg: 'Failed to fetch listing' });
    }
});

// Get marketplace statistics
router.get('/stats/overview', async (req, res) => {
    try {
        const activeListings = await Listing.countDocuments({ status: 'active' });
        const totalListings = await Listing.countDocuments();
        const totalRevenue = await Listing.aggregate([
            { $match: { status: { $in: ['sold', 'active'] } } },
            { $group: { _id: null, total: { $sum: '$totalRevenue' } } }
        ]);

        const avgPrice = await Listing.aggregate([
            { $match: { status: 'active' } },
            { $group: { _id: null, avgPrice: { $avg: '$pricePerUnit' } } }
        ]);

        res.json({
            activeListings,
            totalListings,
            totalRevenue: totalRevenue[0]?.total || 0,
            averagePrice: avgPrice[0]?.avgPrice || 0
        });
    } catch (err) {
        console.error('Get stats error:', err);
        res.status(500).json({ msg: 'Failed to fetch statistics' });
    }
});

module.exports = router;