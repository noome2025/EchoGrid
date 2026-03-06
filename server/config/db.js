const mongoose = require('mongoose');
const { createFileDBModel } = require('./fileDb');

let USE_FILE_DB = false;
let originalModel = null;

const patchMongoose = () => {
    // Store original model function
    originalModel = mongoose.model;
    
    // Replace mongoose.model with a wrapper that uses file db
    mongoose.model = function(modelName, schema, collection) {
        if (USE_FILE_DB) {
            // Return file-db model instead
            const collectionName = (collection || modelName.toLowerCase() + 's');
            const fileDbModel = createFileDBModel(collectionName);
            
            // Wrap to return a class-like object
            const WrappedModel = function(data) {
                Object.assign(this, data);
            };
            
            // Copy all methods from fileDbModel
            for (const method in fileDbModel) {
                WrappedModel[method] = fileDbModel[method];
            }
            
            return WrappedModel;
        }
        
        // Use original mongoose model
        return originalModel.call(this, modelName, schema, collection);
    };
};

const connectDB = async () => {
    try {
        const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/echogrid';

        const conn = await mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 5000,
        });

        console.log(`MongoDB Connected: ${conn.connection.host}`);

        // Set up event listeners
        mongoose.connection.on('disconnected', () => {
            console.warn('MongoDB disconnected');
        });

        mongoose.connection.on('error', (err) => {
            console.error('MongoDB connection error:', err);
        });

        return conn;
    } catch (err) {
        console.error('Failed to connect to MongoDB:', err.message);
        console.error('Falling back to File-based Database for testing');
        
        // Enable file database mode
        USE_FILE_DB = true;
        patchMongoose();
        
        console.log(`Using File-Based Database (storing in testdb.json)`);
        return null;
    }
};

module.exports = connectDB;
module.exports.isUsingFileDB = () => USE_FILE_DB;