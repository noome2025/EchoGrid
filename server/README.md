# EchoGrid - Smart P2P Solar Energy Sharing Platform

## 📋 Overview

EchoGrid is an innovative peer-to-peer (P2P) solar energy sharing platform that enables households with rooftop solar panels to efficiently trade excess electricity with nearby consumers. Using simulated smart-meter data, a hybrid floor-ceiling dynamic pricing model, and UPI-based payment simulation, EchoGrid demonstrates how neighborhoods can build future-ready community microgrids while reducing energy wastage.

### Key Features
- ✅ **User Authentication & Authorization**: Secure registration and login with JWT
- ✅ **Smart Marketplace**: Dynamic pricing based on supply/demand
- ✅ **Energy Listings**: Producers can list available solar energy
- ✅ **Real-time Transactions**: Instant P2P energy trading with wallet management
- ✅ **Smart Meter Integration**: Simulated meter data for generation and consumption tracking
- ✅ **Rating System**: Buyer/seller ratings for trust building
- ✅ **MongoDB Integration**: Secure data persistence with proper indexing
- ✅ **RESTful API**: Complete backend API for frontend integration

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v14+ and npm
- **MongoDB** v4.4+ (Local or Atlas Cloud)
- **Git**

### Installation

#### 1. Server Setup
```bash
cd server
npm install
```

#### 2. Environment Configuration
```bash
# Copy the example file
cp .env.example .env

# Update .env with your MongoDB URI
# Default: mongodb://127.0.0.1:27017/echogrid
```

#### 3. Start MongoDB
```bash
# Local MongoDB (Windows)
mongod

# Or use MongoDB Atlas (Cloud)
# Update MONGODB_URI in .env
```

#### 4. Start Server
```bash
npm start          # Production mode
npm run dev        # Development mode with auto-reload (requires nodemon)
```

Server will run on `http://localhost:5000`

#### 5. Client Setup
```bash
cd client
npm install
npm run dev
```

Client will run on `http://localhost:5173` (Vite)

---

## 📁 Project Structure

### Backend
```
server/
├── config/
│   └── db.js                 # MongoDB connection
├── models/
│   ├── User.js              # User schema
│   ├── Listing.js           # Energy listing schema
│   ├── Transaction.js       # Transaction/purchase schema
│   └── MeterData.js         # Smart meter data schema
├── routes/
│   ├── auth.js              # Authentication endpoints
│   ├── user.js              # User profile endpoints
│   ├── listing.js           # Listing management
│   ├── marketplace.js       # Marketplace browsing
│   ├── buy.js               # Purchase/transaction
│   ├── transactions.js      # Transaction history & rating
│   ├── meter.js             # Smart meter data
│   └── price.js             # Dynamic pricing
├── services/
│   ├── meterService.js      # Meter simulation
│   └── pricingService.js    # Price calculation
├── middlewares/
│   └── auth.js              # JWT authentication
├── .env                     # Environment variables
├── .env.example             # Example env file
├── server.js                # Main server file
└── package.json             # Dependencies
```

### Frontend
```
client/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   └── AppLayout.jsx
│   ├── context/
│   │   └── AuthContext.jsx  # Authentication state
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard/
│   │   ├── Marketplace/
│   │   ├── Transactions/
│   │   └── Settings/
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

---

## 🔐 Security Implementation

### Password Security
- Passwords hashed with **bcryptjs** (salt rounds: 10)
- Never stored in plain text
- Comparison done securely

### Authentication
- **JWT (JSON Web Tokens)** for stateless authentication
- Token expiry: 5 hours
- Bearer token in Authorization header
- Token validation on protected endpoints

### Database Security
- MongoDB unique constraints on email
- Indexed queries for faster access
- Data validation before save

### Input Validation
- Email format validation
- Password strength requirements (min 6 chars)
- UPI ID format validation
- Amount validation (positive numbers)

---

## 📊 Database Schema

### User Collection
```javascript
{
  name: String,
  email: String (unique, lowercase),
  password: String (hashed),
  upiId: String,
  role: String (producer/consumer),
  walletBalance: Number,
  totalEnergySold: Number,
  totalEnergyBought: Number,
  rating: Number (0-5),
  totalTransactions: Number,
  phoneNumber: String,
  address: String,
  city: String,
  state: String,
  pincode: String,
  solarCapacity: Number,
  profileCompletion: String,
  accountStatus: String,
  loginAttempts: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Listing Collection
```javascript
{
  sellerId: ObjectId (ref: User),
  energyAmount: Number (kWh),
  pricePerUnit: Number (₹/kWh),
  type: String (SOLAR, WIND, OTHER),
  title: String,
  description: String,
  location: String,
  status: String (active/sold/cancelled),
  minOrderQuantity: Number,
  maxOrderQuantity: Number,
  sales: Number,
  totalRevenue: Number,
  views: Number,
  rating: Number,
  expiresAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Transaction Collection
```javascript
{
  buyerId: ObjectId (ref: User),
  sellerId: ObjectId (ref: User),
  listingId: ObjectId (ref: Listing),
  energyAmount: Number (kWh),
  pricePerUnit: Number (₹/kWh),
  totalAmount: Number (₹),
  status: String (completed/pending/failed),
  paymentMethod: String (UPI/SIMULATION),
  rating: Number (1-5),
  review: String,
  completedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔌 API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

### User Profile
- `GET /user/profile` - Get user profile
- `PUT /user/profile/update` - Update profile
- `POST /user/change-password` - Change password
- `GET /user/stats` - Get user statistics
- `GET /user/wallet` - Get wallet balance
- `POST /user/wallet/add-funds` - Add funds (simulation)

### Listings (Producer)
- `POST /listing/create` - Create new listing
- `GET /listing/my-listings` - Get user's listings
- `PUT /listing/update/:id` - Update listing
- `DELETE /listing/:id` - Cancel listing

### Marketplace
- `GET /marketplace` - Get all active listings with filters
- `GET /marketplace/search` - Search listings
- `GET /marketplace/:id` - Get single listing
- `GET /marketplace/stats/overview` - Get marketplace statistics

### Purchase/Transaction
- `POST /buy` - Purchase energy
- `GET /buy/history` - Get purchase history
- `GET /transactions` - Get all transactions
- `GET /transactions/sales` - Get sales (as seller)
- `GET /transactions/purchases` - Get purchases (as buyer)
- `POST /transactions/:id/rate-seller` - Rate seller
- `POST /transactions/:id/rate-buyer` - Rate buyer

### Smart Meter & Pricing
- `GET /meter/live` - Get live meter data
- `GET /price/current` - Get current market price

---

## 💡 Key Technologies & Packages

### Backend
| Package | Version | Purpose |
|---------|---------|---------|
| express | 4.18.3 | Web framework |
| mongoose | 8.2.1 | MongoDB ODM |
| jsonwebtoken | 9.0.2 | JWT authentication |
| bcryptjs | 2.4.3 | Password encryption |
| cors | 2.8.5 | Cross-origin requests |
| dotenv | 16.4.5 | Environment variables |
| nodemon | 3.1.0 | Dev auto-reload |

### Frontend
| Package | Version | Purpose |
|---------|---------|---------|
| react | 18.2.0 | UI framework |
| react-router-dom | 7.13.0 | Routing |
| axios | 1.6.8 | HTTP client |
| tailwindcss | 3.4.1 | Styling |
| lucide-react | 0.363.0 | Icons |
| vite | 5.2.0 | Build tool |

---

## 🧪 Testing the Application

### 1. Test Registration
```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Solar Producer",
    "email": "producer@example.com",
    "password": "password123",
    "role": "producer"
  }'
```

### 2. Test Login
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "producer@example.com",
    "password": "password123"
  }'
```

### 3. Test Create Listing (with token)
```bash
curl -X POST http://localhost:5000/listing/create \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "energyAmount": 50,
    "pricePerUnit": 4.50,
    "title": "Solar Energy"
  }'
```

### 4. Test Get Marketplace
```bash
curl http://localhost:5000/marketplace/?minPrice=3&maxPrice=6
```

---

## 🔧 Configuration & Environment Variables

Edit `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/echogrid
JWT_SECRET=echogrid_super_secret_for_innovathon
NODE_ENV=development
```

### For MongoDB Atlas (Cloud):
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/echogrid?retryWrites=true&w=majority
```

---

## 📈 Future Enhancements

1. **Real Payment Gateway Integration** - Replace simulation with Razorpay/PhonePe
2. **Blockchain Integration** - Immutable transaction records
3. **Email Verification** - OTP-based email verification
4. **Advanced Analytics** - Dashboard with energy insights
5. **Mobile App** - React Native/Flutter mobile app
6. **Real-time Notifications** - WebSocket for instant updates
7. **Geographic Filtering** - Show only nearby producers/consumers
8. **AI-based Recommendations** - ML for best deals
9. **API Rate Limiting** - Prevent abuse
10. **Admin Dashboard** - User management and moderation

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
Solution: Start MongoDB service or use Atlas URI
```

### Registration Status Error
```
Error: "Registration failed"
Solution: Check server logs, ensure all required fields are provided
```

### Token Expired Error
```
Error: "Authentication token has expired"
Solution: Login again to get a new token
```

### CORS Error
```
Error: "Access to XMLHttpRequest blocked by CORS policy"
Solution: Ensure CORS middleware is enabled in server.js
```

---

## 📞 Support & Contact

For issues, suggestions, or features:
1. Check existing issues in repository
2. Create detailed bug report
3. Include error logs and reproduction steps
4. Contact development team

---

## 📄 License

This project is part of the Innovathon competition.

---

## ✅ Checklist Before Deployment

- [ ] MongoDB Atlas account created
- [ ] Environment variables configured
- [ ] All dependencies installed
- [ ] API endpoints tested
- [ ] Frontend integrated with backend
- [ ] Security features verified
- [ ] Error handling implemented
- [ ] Database indexes created
- [ ] CORS properly configured
- [ ] JWT secret changed to production value

---

**Last Updated:** February 23, 2026
**Version:** 1.0.0
