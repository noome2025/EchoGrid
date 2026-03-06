const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, match: /.+\@.+\..+/ },
    password: { type: String, required: true },
    upiId: { type: String, sparse: true, default: null },
    role: { type: String, enum: ['producer', 'consumer'], required: true },
    profilePicture: { type: String, default: null },
    walletBalance: { type: Number, default: 0, min: 0 },
    totalEnergySold: { type: Number, default: 0, min: 0 },
    totalEnergyBought: { type: Number, default: 0, min: 0 },
    rating: { type: Number, default: 5, min: 0, max: 5 },
    totalTransactions: { type: Number, default: 0, min: 0 },
    isVerified: { type: Boolean, default: false },
    profileCompletion: { type: String, enum: ['pending', 'incomplete', 'complete'], default: 'pending' },
    phoneNumber: { type: String, sparse: true },
    address: { type: String },
    city: { type: String },
    state: { type: String },
    pincode: { type: String },
    location: { type: String },
    bio: { type: String },
    solarCapacity: { type: Number, default: null },
    lastLogin: { type: Date },
    accountStatus: { type: String, enum: ['active', 'suspended', 'inactive'], default: 'active' },
    loginAttempts: { type: Number, default: 0 },
    lockedUntil: { type: Date },
    // System Configuration
    systemConfig: {
        inverter: {
            brand: { type: String, default: '' },
            model: { type: String, default: '' },
            serialNumber: { type: String, default: '' },
        },
        battery: {
            brand: { type: String, default: '' },
            model: { type: String, default: '' },
            capacity: { type: Number, default: 0 },
            serialNumber: { type: String, default: '' },
        },
        solarPanels: [{
            capacity: { type: Number, default: 0 },
            brand: { type: String, default: '' },
            installDate: { type: String, default: '' },
        }],
        gridSettings: {
            autoSharing: { type: Boolean, default: false },
            priceLimit: { type: Number, default: 6 },
        }
    },
    // Payment Methods
    paymentMethods: [{
        id: { type: String },
        type: { type: String, enum: ['upi', 'bank'], required: true },
        upiId: { type: String },
        qrCode: { type: String },
        accountHolder: { type: String },
        bankName: { type: String },
        accountNumber: { type: String },
        ifscCode: { type: String },
        isPrimary: { type: Boolean, default: false },
        createdAt: { type: Date, default: Date.now }
    }],
    // Notification Settings
    notificationSettings: {
        emailNotifications: { type: Boolean, default: true },
        pushNotifications: { type: Boolean, default: true },
        orderUpdates: { type: Boolean, default: true },
        priceAlerts: { type: Boolean, default: true },
        communityMessages: { type: Boolean, default: true },
        weeklyReport: { type: Boolean, default: true },
        monthlyReport: { type: Boolean, default: true },
        marketplaceActivity: { type: Boolean, default: true },
    }
}, { timestamps: true, indexes: true });

// Create compound index for email and role
userSchema.index({ email: 1, role: 1 });

module.exports = mongoose.model('User', userSchema);
