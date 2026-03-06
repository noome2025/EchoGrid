// Global error handling middleware
const errorHandler = (err, req, res, next) => {
    console.error('❌ Error:', {
        message: err.message,
        stack: err.stack,
        path: req.path,
        method: req.method
    });

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors).map(e => e.message);
        return res.status(400).json({
            success: false,
            msg: 'Validation Error',
            errors: messages,
            timestamp: new Date().toISOString()
        });
    }

    // Mongoose duplicate key error
    if (err.code === 11000) {
        const field = Object.keys(err.keyPattern)[0];
        return res.status(400).json({
            success: false,
            msg: `${field} already exists`,
            timestamp: new Date().toISOString()
        });
    }

    // JWT errors
    if (err.name === 'JsonWebTokenError') {
        return res.status(401).json({
            success: false,
            msg: 'Invalid token',
            timestamp: new Date().toISOString()
        });
    }

    // Default error
    res.status(err.status || 500).json({
        success: false,
        msg: err.message || 'Server error',
        timestamp: new Date().toISOString()
    });
};

module.exports = errorHandler;
