require('dotenv').config({ path: '.env' });
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// Establish MongoDB connection
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    if (mongoose.connections[0].readyState >= 1) {
      console.log('✅ MongoDB already connected');
      return;
    }

    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/echogrid', {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 60000,
    });
    
    console.log('✅ MongoDB connected successfully');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
  }
};

// Connect to DB
connectDB();

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(cors({
  origin: true,
  credentials: true
}));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// API Routes
try {
  app.use('/api/auth', require('../server/routes/auth'));
  app.use('/api/user', require('../server/routes/user'));
  app.use('/api/meter', require('../server/routes/meter'));
  app.use('/api/listing', require('../server/routes/listing'));
  app.use('/api/marketplace', require('../server/routes/marketplace'));
  app.use('/api/buy', require('../server/routes/buy'));
  app.use('/api/transactions', require('../server/routes/transactions'));
  app.use('/api/price', require('../server/routes/price'));
  console.log('✅ All API routes loaded');
} catch (err) {
  console.error('❌ Error loading routes:', err.message);
}

// 404 handler for API
app.use('/api', (req, res) => {
  res.status(404).json({ 
    success: false, 
    msg: 'API route not found',
    path: req.path,
    method: req.method
  });
});

// Error handler middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ 
    success: false, 
    msg: err.message || 'Internal server error'
  });
});

module.exports = app;
