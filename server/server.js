require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const initializeDatabase = require('./config/dbInit');
const meterService = require('./services/meterService');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Connect to MongoDB
connectDB();

// Initialize database after connection
setTimeout(async () => {
    const initResult = await initializeDatabase();
    console.log('Database init result:', initResult);
}, 1000);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/auth', require('./routes/auth'));
app.use('/user', require('./routes/user'));
app.use('/meter', require('./routes/meter'));
app.use('/listing', require('./routes/listing'));
app.use('/marketplace', require('./routes/marketplace'));
app.use('/buy', require('./routes/buy'));
app.use('/transactions', require('./routes/transactions'));
app.use('/price', require('./routes/price'));

// Health check endpoint
app.get('/health', (req, res) => {
res.json({ status: 'Server is running', timestamp: new Date() });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ 
        success: false,
        msg: 'Route not found',
        path: req.path,
        method: req.method
    });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start meter simulation
meterService.startSimulation();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {

console.log(`EchoGrid Server running on port ${PORT}`);

console.log(`Environment: ${process.env.NODE_ENV}`);
});
