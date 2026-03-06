const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const asyncHandler = require('../utils/asyncHandler');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Get user profile
router.get('/profile', auth, asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
        return res.status(404).json({ success: false, msg: 'User not found' });
    }
    res.json({ 
        success: true,
        data: user,
        timestamp: new Date().toISOString()
    });
}));

// Update user profile
router.put('/profile/update', auth, async (req, res) => {
    try {
        const { name, phoneNumber, address, city, state, pincode, solarCapacity } = req.body;
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        if (name) user.name = name.trim();
        if (phoneNumber) user.phoneNumber = phoneNumber;
        if (address) user.address = address;
        if (city) user.city = city;
        if (state) user.state = state;
        if (pincode) user.pincode = pincode;
        if (solarCapacity && user.role === 'producer') user.solarCapacity = solarCapacity;
        if (user.name && user.phoneNumber && user.address && user.city && user.state && user.pincode) {
            user.profileCompletion = 'complete';
        }
        await user.save();
        res.json({ msg: 'Profile updated', user });
    } catch (err) {
        console.error('Update profile error:', err);
        res.status(500).json({ msg: 'Failed to update profile' });
    }
});

// Change password
router.post('/change-password', auth, async (req, res) => {
    try {
        const { currentPassword, newPassword, confirmPassword } = req.body;
        if (!currentPassword || !newPassword || !confirmPassword) {
            return res.status(400).json({ msg: 'All fields required' });
        }
        if (newPassword !== confirmPassword) {
            return res.status(400).json({ msg: 'Passwords do not match' });
        }
        if (newPassword.length < 6) {
            return res.status(400).json({ msg: 'Password must be 6+ chars' });
        }
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Current password incorrect' });
        }
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();
        res.json({ msg: 'Password changed' });
    } catch (err) {
        console.error('Change password error:', err);
        res.status(500).json({ msg: 'Failed to change password' });
    }
});

// Get user stats
router.get('/stats', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        res.json({
            walletBalance: user.walletBalance,
            totalEnergySold: user.totalEnergySold,
            totalEnergyBought: user.totalEnergyBought,
            totalTransactions: user.totalTransactions,
            rating: user.rating
        });
    } catch (err) {
        console.error('Get stats error:', err);
        res.status(500).json({ msg: 'Failed to fetch stats' });
    }
});

// Get wallet
router.get('/wallet', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        res.json({
            walletBalance: user.walletBalance,
            currency: 'INR',
            lastUpdated: user.updatedAt
        });
    } catch (err) {
        console.error('Get wallet error:', err);
        res.status(500).json({ msg: 'Failed to fetch wallet' });
    }
});

// Add funds
router.post('/wallet/add-funds', auth, async (req, res) => {
    try {
        const { amount } = req.body;
        if (!amount || amount <= 0) {
            return res.status(400).json({ msg: 'Invalid amount' });
        }
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        user.walletBalance += parseFloat(amount);
        await user.save();
        res.json({ msg: 'Funds added', newBalance: user.walletBalance });
    } catch (err) {
        console.error('Add funds error:', err);
        res.status(500).json({ msg: 'Failed to add funds' });
    }
});

// Update complete profile (with location, bio, photo)
router.put('/profile/update-complete', auth, asyncHandler(async (req, res) => {
    const { name, email, phoneNumber, location, bio, profilePicture } = req.body;
    
    if (!name && !email && !phoneNumber && !location && !bio && !profilePicture) {
        return res.status(400).json({ success: false, msg: 'No fields to update' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
        return res.status(404).json({ success: false, msg: 'User not found' });
    }

    // Update fields
    if (name) user.name = name.trim();
    if (email && email !== user.email) {
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ success: false, msg: 'Email already in use' });
        }
        user.email = email.toLowerCase();
    }
    if (phoneNumber) user.phoneNumber = phoneNumber;
    if (location) user.location = location;
    if (bio) user.bio = bio;
    if (profilePicture) user.profilePicture = profilePicture;
    
    // Mark when profile was last updated
    user.updatedAt = new Date();
    
    await user.save();
    
    res.json({ 
        success: true,
        msg: 'Profile updated successfully',
        user: user.toObject({ getters: true }),
        timestamp: new Date().toISOString()
    });
}));

// Update system configuration
router.put('/system-config', auth, asyncHandler(async (req, res) => {
    const { inverter, battery, solarPanels, gridSettings } = req.body;
    
    const user = await User.findById(req.user.id);
    if (!user) {
        return res.status(404).json({ success: false, msg: 'User not found' });
    }

    if (inverter) user.systemConfig.inverter = inverter;
    if (battery) user.systemConfig.battery = battery;
    if (solarPanels) user.systemConfig.solarPanels = solarPanels;
    if (gridSettings) user.systemConfig.gridSettings = gridSettings;
    
    user.updatedAt = new Date();
    await user.save();
    
    res.json({ 
        success: true,
        msg: 'System configuration updated',
        systemConfig: user.systemConfig,
        timestamp: new Date().toISOString()
    });
}));

// Get system configuration
router.get('/system-config', auth, asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);
    if (!user) {
        return res.status(404).json({ success: false, msg: 'User not found' });
    }
    res.json({ 
        success: true,
        data: user.systemConfig || {},
        timestamp: new Date().toISOString()
    });
}));

// Save payment methods
router.post('/payment-methods', auth, asyncHandler(async (req, res) => {
    const { paymentMethods } = req.body;
    
    if (!paymentMethods || !Array.isArray(paymentMethods)) {
        return res.status(400).json({ success: false, msg: 'Invalid payment methods format' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
        return res.status(404).json({ success: false, msg: 'User not found' });
    }

    user.paymentMethods = paymentMethods;
    user.updatedAt = new Date();
    await user.save();
    
    res.json({ 
        success: true,
        msg: 'Payment methods saved successfully',
        paymentMethods: user.paymentMethods,
        timestamp: new Date().toISOString()
    });
}));

// Get payment methods
router.get('/payment-methods', auth, asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);
    if (!user) {
        return res.status(404).json({ success: false, msg: 'User not found' });
    }
    res.json({ 
        success: true,
        data: user.paymentMethods || [],
        timestamp: new Date().toISOString()
    });
}));

// Update notification settings
router.put('/notification-settings', auth, asyncHandler(async (req, res) => {
    const notificationSettings = req.body;
    
    const user = await User.findById(req.user.id);
    if (!user) {
        return res.status(404).json({ success: false, msg: 'User not found' });
    }

    user.notificationSettings = { 
        ...user.notificationSettings, 
        ...notificationSettings 
    };
    user.updatedAt = new Date();
    await user.save();
    
    res.json({ 
        success: true,
        msg: 'Notification settings updated successfully',
        notificationSettings: user.notificationSettings,
        timestamp: new Date().toISOString()
    });
}));

// Get notification settings
router.get('/notification-settings', auth, asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);
    if (!user) {
        return res.status(404).json({ success: false, msg: 'User not found' });
    }
    res.json({ 
        success: true,
        data: user.notificationSettings || {},
        timestamp: new Date().toISOString()
    });
}));

module.exports = router;
