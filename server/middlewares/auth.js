const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    // Get token from header
    const token = req.header('Authorization');
    // Check if no token
    if (!token) {
        return res.status(401).json({ msg: 'No authentication token. Access denied.' });
    }
    try {
        // Remove 'Bearer ' prefix if present
        const tokenValue = token.startsWith('Bearer ') ? token.slice(7) : token;
        // Verify token
        const decoded = jwt.verify(tokenValue, process.env.JWT_SECRET);
        req.user = decoded.user;
        next();
    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({ msg: 'Authentication token has expired. Please login again.' });
        }
        res.status(401).json({ msg: 'Authentication token is not valid.' });
    }
};