const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Validation helper
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

const validatePassword = (password) => {
    return password && password.length >= 6;
};

const validateUPI = (upi) => {
    if (!upi) return false;
    const re = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/;
    return re.test(upi);
};

// Generate unique avatar URL based on user email
const generateAvatarUrl = (email) => {
    return `https://i.pravatar.cc/150?u=${encodeURIComponent(email)}`;
};

// Format user data for response
const formatUserResponse = (user) => {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        profilePicture: user.profilePicture,
        walletBalance: user.walletBalance,
        totalTransactions: user.totalTransactions,
        rating: user.rating,
        isVerified: user.isVerified,
    };
};

router.post('/register', async (req, res) => {
    try {
        const { name, email, password, upiId, role } = req.body;

        // Input validation
        if (!name || !email || !password || !role) {
            return res.status(400).json({ msg: 'Please provide all required fields: name, email, password, role' });
        }
        
        if (!validateEmail(email)) {
            return res.status(400).json({ msg: 'Please provide a valid email address' });
        }
        
        if (!validatePassword(password)) {
            return res.status(400).json({ msg: 'Password must be at least 6 characters long' });
        }
        
        if (role !== 'producer' && role !== 'consumer') {
            return res.status(400).json({ msg: 'Role must be either producer or consumer' });
        }
        
        if (upiId && !validateUPI(upiId)) {
            return res.status(400).json({ msg: 'Invalid UPI ID format. Use format: username@bank' });
        }

        // Check if user already exists
        let user = await User.findOne({ email: email.toLowerCase() });
        if (user) {
            return res.status(400).json({ msg: 'User with this email already exists. Please login or use a different email.' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Generate avatar URL
        const profilePicture = generateAvatarUrl(email.toLowerCase());

        // Create new user
        user = new User({
            name: name.trim(),
            email: email.toLowerCase(),
            password: hashedPassword,
            upiId: upiId ? upiId.toLowerCase() : null,
            role,
            profilePicture,
            isVerified: false,
            profileCompletion: role === 'producer' ? 'pending' : 'pending'
        });

        await user.save();

        // Generate JWT token
        const payload = { user: { id: user.id } };
        jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5h' }, (err, token) => {
            if (err) {
                return res.status(500).json({ msg: 'Error generating authentication token' });
            }
            res.status(201).json({
                token,
                user: formatUserResponse(user),
                msg: 'Account created successfully. Welcome to EchoGrid!'
            });
        });
    } catch (err) {
        console.error('Registration error:', err);
        res.status(500).json({ msg: 'Registration failed. Please try again later.' });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Input validation
        if (!email || !password) {
            return res.status(400).json({ msg: 'Please provide email and password' });
        }

        // Find user
        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(400).json({ msg: 'Invalid email or password' });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid email or password' });
        }

        // Update last login
        user.lastLogin = new Date();
        await user.save();

        // Generate token
        const payload = { user: { id: user.id } };
        jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5h' }, (err, token) => {
            if (err) {
                return res.status(500).json({ msg: 'Error generating authentication token' });
            }
            res.json({
                token,
                user: formatUserResponse(user),
                msg: 'Login successful'
            });
        });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ msg: 'Login failed. Please try again later.' });
    }
});

module.exports = router;