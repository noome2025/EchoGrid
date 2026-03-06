// Validation utilities for user data

const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const validatePhoneNumber = (phone) => {
    // Allow various phone formats
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone.toString());
};

const validatePaymentMethod = (method) => {
    if (!method.type || !['upi', 'bank'].includes(method.type)) {
        return { valid: false, error: 'Invalid payment method type' };
    }

    if (method.type === 'upi') {
        if (!method.upiId || method.upiId.trim().length < 3) {
            return { valid: false, error: 'Invalid UPI ID' };
        }
    }

    if (method.type === 'bank') {
        if (!method.accountNumber || method.accountNumber.trim().length < 8) {
            return { valid: false, error: 'Invalid account number' };
        }
        if (!method.bankName || method.bankName.trim().length < 2) {
            return { valid: false, error: 'Invalid bank name' };
        }
        if (!method.ifscCode || method.ifscCode.trim().length < 11) {
            return { valid: false, error: 'Invalid IFSC code' };
        }
    }

    return { valid: true };
};

const validateNotificationSettings = (settings) => {
    const allowedKeys = [
        'emailNotifications',
        'pushNotifications',
        'orderUpdates',
        'priceAlerts',
        'communityMessages',
        'weeklyReport',
        'monthlyReport',
        'marketplaceActivity'
    ];

    for (const key in settings) {
        if (!allowedKeys.includes(key)) {
            return { valid: false, error: `Unknown setting: ${key}` };
        }
        if (typeof settings[key] !== 'boolean') {
            return { valid: false, error: `${key} must be boolean` };
        }
    }

    return { valid: true };
};

const validateSystemConfig = (config) => {
    if (config.inverter && typeof config.inverter !== 'object') {
        return { valid: false, error: 'Inverter must be an object' };
    }
    if (config.battery && typeof config.battery !== 'object') {
        return { valid: false, error: 'Battery must be an object' };
    }
    if (config.solarPanels && !Array.isArray(config.solarPanels)) {
        return { valid: false, error: 'Solar panels must be an array' };
    }
    if (config.gridSettings && typeof config.gridSettings !== 'object') {
        return { valid: false, error: 'Grid settings must be an object' };
    }

    return { valid: true };
};

module.exports = {
    validateEmail,
    validatePhoneNumber,
    validatePaymentMethod,
    validateNotificationSettings,
    validateSystemConfig
};
