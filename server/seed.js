require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Listing = require('./models/Listing');
const Transaction = require('./models/Transaction');
const MeterData = require('./models/MeterData');

const seedData = async () => {

try {

await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/echogrid');

console.log('MongoDB connected for seeding...');


// Clear existing data

await User.deleteMany({});

await Listing.deleteMany({});

await Transaction.deleteMany({});

await MeterData.deleteMany({});

console.log('Collections cleared');


const salt = await bcrypt.genSalt(10);

const hashedPassword = await bcrypt.hash('password123', salt);


// Standard user for login testing

const testUser = new User({

name: 'Alex Rivera',

email: 'test@echogrid.com',

password: hashedPassword,

upiId: 'alex@okbank',

role: 'consumer',

walletBalance: 24.50

});

await testUser.save();


// Providers

const sellersData = [

{ name: 'Sarah Jenkins', email: 'sarah@echogrid.com', password: hashedPassword, upiId: 'sarah@okbank', role: 'producer' },

{ name: 'Green Oaks Apt', email: 'green@echogrid.com', password: hashedPassword, upiId: 'green@okbank', role: 'producer' },

{ name: 'Elena Thompson', email: 'elena@echogrid.com', password: hashedPassword, upiId: 'elena@okbank', role: 'producer' },

{ name: 'Community Hub', email: 'community@echogrid.com', password: hashedPassword, upiId: 'community@okbank', role: 'producer' },

];

const sellers = await User.insertMany(sellersData);


// Listings

const listingsData = [

{ sellerId: sellers[0]._id, energyAmount: 12.5, pricePerUnit: 0.10, status: 'active', type: 'SOLAR' },

{ sellerId: sellers[1]._id, energyAmount: 45.0, pricePerUnit: 0.11, status: 'active', type: 'WIND/SOLAR' },

{ sellerId: sellers[2]._id, energyAmount: 8.2, pricePerUnit: 0.09, status: 'active', type: 'STORAGE' },

{ sellerId: sellers[3]._id, energyAmount: 125.0, pricePerUnit: 0.12, status: 'active', type: 'SOLAR' }

];

await Listing.insertMany(listingsData);


console.log('Database seeded perfectly!');

process.exit(0);

} catch (err) {

console.error(err);

process.exit(1);

}
};

seedData();
