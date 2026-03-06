const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const Listing = require('../models/Listing');
const User = require('../models/User');

// Validate listing data
const validateListing = (data) => {
    const errors = [];
    if (!data.energyAmount || data.energyAmount <= 0) {
        errors.push('Energy amount must be greater than 0');
    }
    if (!data.pricePerUnit || data.pricePerUnit <= 0) {
        errors.push('Price per unit must be greater than 0');
    }
    if (data.minOrderQuantity && data.minOrderQuantity > data.energyAmount) {
        errors.push('Minimum order quantity cannot exceed total energy amount');
    }
    return errors;
};

// Create listing
router.post('/create', auth, async (req, res) => {
try {
const { energyAmount, pricePerUnit, title, description, location, type } = req.body;
// Validate input
const errors = validateListing(req.body);
if (errors.length > 0) {
return res.status(400).json({ msg: errors.join(', ') });
}
// Check user role
const user = await User.findById(req.user.id);
if (user.role !== 'producer') {
return res.status(403).json({ msg: 'Only producers can create listings' });
}
// Create listing
const expiresAt = new Date();
expiresAt.setHours(expiresAt.getHours() + (req.body.listingDuration || 24));
const newListing = new Listing({
sellerId: req.user.id,
energyAmount,
pricePerUnit,
title: title || 'Solar Energy',
description,
location,
type: type || 'SOLAR',
expiresAt,
minOrderQuantity: req.body.minOrderQuantity || 0.1
});
const listing = await newListing.save();
// Populate seller info
await listing.populate('sellerId', 'name email rating sales');
res.status(201).json({
msg: 'Listing created successfully',
listing
});
} catch (err) {
        console.error('Create listing error:', err);
        res.status(500).json({ msg: 'Failed to create listing' });
    }
});

// Get user's listings
router.get('/my-listings', auth, async (req, res) => {
try {
const listings = await Listing.find({ sellerId: req.user.id })
.sort({ createdAt: -1 })
.populate('sellerId', 'name email rating');
res.json(listings);
    } catch (err) {
        console.error('Get listings error:', err);
        res.status(500).json({ msg: 'Failed to fetch listings' });
    }
});

// Update listing
router.put('/update/:id', auth, async (req, res) => {
try {
const { energyAmount, pricePerUnit, status, title, description, location } = req.body;
// Find listing
const listing = await Listing.findById(req.params.id);
if (!listing) {
return res.status(404).json({ msg: 'Listing not found' });
}
// Check authorization
if (listing.sellerId.toString() !== req.user.id) {
return res.status(403).json({ msg: 'Not authorized to update this listing' });
}
// Validate updates
if (energyAmount) {
const updateData = { ...req.body };
const errors = validateListing(updateData);
if (errors.length > 0) {
return res.status(400).json({ msg: errors.join(', ') });
}
}
// Update allowed fields
if (energyAmount) listing.energyAmount = energyAmount;
if (pricePerUnit) listing.pricePerUnit = pricePerUnit;
if (status && ['active', 'sold', 'cancelled'].includes(status)) listing.status = status;
if (title) listing.title = title;
if (description) listing.description = description;
if (location) listing.location = location;
listing.lastUpdated = Date.now();
await listing.save();
res.json({
msg: 'Listing updated successfully',
listing
});
} catch (err) {
        console.error('Update listing error:', err);
        res.status(500).json({ msg: 'Failed to update listing' });
    }
});

// Delete/Cancel listing
router.delete('/:id', auth, async (req, res) => {
try {
const listing = await Listing.findById(req.params.id);
if (!listing) {
return res.status(404).json({ msg: 'Listing not found' });
}
if (listing.sellerId.toString() !== req.user.id) {
return res.status(403).json({ msg: 'Not authorized to delete this listing' });
}
listing.status = 'cancelled';
await listing.save();
res.json({ msg: 'Listing cancelled' });
    } catch (err) {
        console.error('Delete listing error:', err);
        res.status(500).json({ msg: 'Failed to cancel listing' });
    }
});

module.exports = router;