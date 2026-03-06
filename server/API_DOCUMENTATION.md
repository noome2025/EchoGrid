# EchoGrid API Documentation

## Base URL
```
http://localhost:5000
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## 1. Authentication Endpoints (`/auth`)

### Register User
- **Method:** POST
- **Endpoint:** `/auth/register`
- **Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "upiId": "john@upi",
  "role": "producer" // or "consumer"
}
```
- **Response:** `{ token, user, msg }`
- **Status:** 201 Created / 400 Bad Request / 500 Server Error

### Login User
- **Method:** POST
- **Endpoint:** `/auth/login`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response:** `{ token, user, msg }`
- **Status:** 200 OK / 400 Bad Request / 500 Server Error

---

## 2. User Profile Endpoints (`/user`)

### Get Profile
- **Method:** GET
- **Endpoint:** `/user/profile`
- **Auth:** Required
- **Response:** User object without password

### Update Profile
- **Method:** PUT
- **Endpoint:** `/user/profile/update`
- **Auth:** Required
- **Body:**
```json
{
  "name": "John Doe",
  "phoneNumber": "9876543210",
  "address": "123 Solar St",
  "city": "Bangalore",
  "state": "Karnataka",
  "pincode": "560001",
  "solarCapacity": 5 // For producers
}
```

### Change Password
- **Method:** POST
- **Endpoint:** `/user/change-password`
- **Auth:** Required
- **Body:**
```json
{
  "currentPassword": "oldpass123",
  "newPassword": "newpass456",
  "confirmPassword": "newpass456"
}
```

### Get User Stats
- **Method:** GET
- **Endpoint:** `/user/stats`
- **Auth:** Required
- **Response:**
```json
{
  "walletBalance": 5000,
  "totalEnergySold": 150.5,
  "totalEnergyBought": 75.2,
  "totalTransactions": 25,
  "rating": 4.8,
  "profileCompletion": "complete"
}
```

### Get Wallet
- **Method:** GET
- **Endpoint:** `/user/wallet`
- **Auth:** Required

### Add Funds (Simulation)
- **Method:** POST
- **Endpoint:** `/user/wallet/add-funds`
- **Auth:** Required
- **Body:**
```json
{
  "amount": 1000
}
```

---

## 3. Listing Endpoints (`/listing`)

### Create Listing
- **Method:** POST
- **Endpoint:** `/listing/create`
- **Auth:** Required (Producer only)
- **Body:**
```json
{
  "energyAmount": 50,
  "pricePerUnit": 4.50,
  "title": "Solar Energy",
  "description": "Available solar energy",
  "location": "Bangalore",
  "type": "SOLAR",
  "listingDuration": 24,
  "minOrderQuantity": 0.5
}
```
- **Response:** `{ msg, listing }`

### Get My Listings
- **Method:** GET
- **Endpoint:** `/listing/my-listings`
- **Auth:** Required
- **Response:** Array of listings

### Update Listing
- **Method:** PUT
- **Endpoint:** `/listing/update/:id`
- **Auth:** Required
- **Body:** (Same as Create Listing)

### Delete Listing
- **Method:** DELETE
- **Endpoint:** `/listing/:id`
- **Auth:** Required

---

## 4. Marketplace Endpoints (`/marketplace`)

### Get All Listings
- **Method:** GET
- **Endpoint:** `/marketplace/?minPrice=3&maxPrice=6&sortBy=price-low&limit=20`
- **Query Params:**
  - `minPrice`: Minimum price per unit
  - `maxPrice`: Maximum price per unit
  - `energyAmount`: Minimum energy available
  - `sortBy`: price-low, price-high, newest, popular
  - `limit`: Results per page (default 20)
- **Response:** `{ listings, pagination }`

### Search Listings
- **Method:** GET
- **Endpoint:** `/marketplace/search?q=solar&type=SOLAR`
- **Query Params:**
  - `q`: Search query
  - `type`: Energy type (SOLAR, WIND, OTHER)

### Get Single Listing
- **Method:** GET
- **Endpoint:** `/marketplace/:id`
- **Response:** Listing object with seller details

### Get Marketplace Stats
- **Method:** GET
- **Endpoint:** `/marketplace/stats/overview`
- **Response:**
```json
{
  "activeListings": 45,
  "totalListings": 120,
  "totalRevenue": 50000,
  "averagePrice": 4.50
}
```

---

## 5. Purchase/Buy Endpoints (`/buy`)

### Create Purchase
- **Method:** POST
- **Endpoint:** `/buy/`
- **Auth:** Required (Consumer only)
- **Body:**
```json
{
  "listingId": "64ad3f4c1b6e8f2c1a9d8c7f",
  "amount": 25.5,
  "paymentMethod": "SIMULATION" // or UPI, WALLET, BANK
}
```
- **Response:**
```json
{
  "success": true,
  "transaction": {},
  "msg": "Purchase successful",
  "buyerWalletBalance": 4500,
  "sellerWalletBalance": 5500
}
```

### Get Purchase History
- **Method:** GET
- **Endpoint:** `/buy/history`
- **Auth:** Required

---

## 6. Transaction Endpoints (`/transactions`)

### Get All Transactions
- **Method:** GET
- **Endpoint:** `/transactions/`
- **Auth:** Required
- **Response:** Array of transactions (as buyer and seller)

### Get Sales (As Seller)
- **Method:** GET
- **Endpoint:** `/transactions/sales`
- **Auth:** Required
- **Response:** `{ transactions, stats }`

### Get Purchases (As Buyer)
- **Method:** GET
- **Endpoint:** `/transactions/purchases`
- **Auth:** Required
- **Response:** `{ transactions, stats }`

### Rate Seller
- **Method:** POST
- **Endpoint:** `/transactions/:id/rate-seller`
- **Auth:** Required
- **Body:**
```json
{
  "rating": 5,
  "review": "Great quality energy!"
}
```

### Rate Buyer
- **Method:** POST
- **Endpoint:** `/transactions/:id/rate-buyer`
- **Auth:** Required
- **Body:**
```json
{
  "rating": 4,
  "review": "Smooth transaction"
}
```

---

## 7. Meter Endpoints (`/meter`)

### Get Live Meter Data
- **Method:** GET
- **Endpoint:** `/meter/live`
- **Response:**
```json
{
  "success": true,
  "data": {
    "timestamp": "2024-02-23T10:30:00Z",
    "generatedKWh": 1.5,
    "consumedKWh": 0.8
  }
}
```

---

## 8. Price Endpoints (`/price`)

### Get Current Price
- **Method:** GET
- **Endpoint:** `/price/current`
- **Response:**
```json
{
  "success": true,
  "data": {
    "price": 4.50,
    "basePrice": 4.50,
    "demandFactor": 0,
    "peakFactor": 0.75,
    "demandLevel": "High",
    "floorPrice": 3.00,
    "ceilingPrice": 6.00
  }
}
```

---

## Error Responses

All error responses follow this format:
```json
{
  "msg": "Error description"
}
```

### Common Status Codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation error)
- `401`: Unauthorized (authentication required)
- `403`: Forbidden (permission denied)
- `404`: Not Found
- `500`: Server Error

---

## Data Models

### User
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (hashed, required),
  upiId: String,
  role: String (enum: ['producer', 'consumer']),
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
  createdAt: Date,
  updatedAt: Date
}
```

### Listing
```javascript
{
  _id: ObjectId,
  sellerId: ObjectId (ref: User),
  energyAmount: Number (kWh),
  pricePerUnit: Number (₹/kWh),
  type: String (SOLAR, WIND, OTHER),
  title: String,
  description: String,
  location: String,
  status: String (active, sold, cancelled),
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

### Transaction
```javascript
{
  _id: ObjectId,
  buyerId: ObjectId (ref: User),
  sellerId: ObjectId (ref: User),
  listingId: ObjectId (ref: Listing),
  energyAmount: Number (kWh),
  pricePerUnit: Number (₹/kWh),
  totalAmount: Number (₹),
  status: String (completed, pending, failed, cancelled),
  paymentMethod: String (UPI, WALLET, BANK, SIMULATION),
  rating: Number (1-5),
  review: String,
  completedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

---

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "producer"
  }'
```

### Create Listing
```bash
curl -X POST http://localhost:5000/listing/create \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "energyAmount": 50,
    "pricePerUnit": 4.50,
    "title": "Solar Energy"
  }'
```

### Get Marketplace
```bash
curl http://localhost:5000/marketplace/?minPrice=3&maxPrice=6
```

---

## Important Notes

1. **Password Security**: All passwords are hashed using bcryptjs before storage
2. **Transaction Safety**: Wallet balance is checked before transactions
3. **Role-based Access**: Producers can only create listings, consumers can only buy
4. **Token Expiry**: JWT tokens expire in 5 hours
5. **Price Simulation**: Uses dynamic pricing based on time and demand
6. **UPI Simulation**: All payments are simulated for testing

