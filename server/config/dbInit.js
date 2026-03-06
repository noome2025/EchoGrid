const User = require('../models/User');

const initializeDatabase = async () => {
    try {
        console.log('🔍 Checking database initialization...');
        
        // Check if any users exist
        const userCount = await User.countDocuments();
        console.log(`✓ Users in database: ${userCount}`);
        
        // Create indexes
        await User.collection.createIndex({ email: 1 }, { unique: true });
        await User.collection.createIndex({ email: 1, role: 1 });
        await User.collection.createIndex({ createdAt: -1 });
        
        console.log('✓ Database indexes created successfully');
        
        return {
            success: true,
            userCount,
            message: 'Database initialized successfully'
        };
    } catch (err) {
        console.error('❌ Database initialization error:', err.message);
        return {
            success: false,
            error: err.message,
            message: 'Database initialization failed (using fallback)'
        };
    }
};

module.exports = initializeDatabase;
