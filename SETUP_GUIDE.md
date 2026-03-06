# EchoGrid - Complete Setup & Deployment Guide

## Prerequisites Check
- [ ] Node.js v14+ installed (`node -v`)
- [ ] npm v6+ installed (`npm -v`)
- [ ] MongoDB v4.4+ running
- [ ] Git installed
- [ ] 2+ GB free disk space
- [ ] Port 5000 available (backend)
- [ ] Port 5173 available (frontend)

---

## Step-by-Step Installation

### Part 1: Backend Setup

#### Step 1.1: Navigate to Server Directory
```bash
cd "d:\EchoGrid Innovathon Project\server"
```

#### Step 1.2: Install Dependencies
```bash
npm install
```

**Expected output:**
```
added XX packages in X minutes
```

#### Step 1.3: Configure Environment
```bash
# The .env file should already exist
# Verify it contains:
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/echogrid
JWT_SECRET=echogrid_super_secret_for_innovathon
NODE_ENV=development
```

#### Step 1.4: Verify MongoDB Connection
```bash
# Option A: Local MongoDB (Windows Command Prompt)
mongod

# Option B: Use MongoDB Atlas (Cloud)
# 1. Sign up at https://www.mongodb.com/cloud/atlas
# 2. Create a cluster
# 3. Get connection string
# 4. Update MONGODB_URI in .env
```

#### Step 1.5: Start Backend Server
```bash
# Development mode (with auto-reload)
npm run dev

# Or production mode
npm start
```

**Expected console output:**
```
MongoDB Connected: 127.0.0.1
EchoGrid Server running on port 5000
Environment: development
Simulated Smart Meter Service started (5s interval)
```

✅ Backend is running! Test with:
```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "status": "Server is running",
  "timestamp": "2024-02-23T..."
}
```

---

### Part 2: Frontend Setup

#### Step 2.1: Navigate to Client Directory
```bash
cd "d:\EchoGrid Innovathon Project\client"
```

#### Step 2.2: Install Dependencies
```bash
npm install
```

#### Step 2.3: Update API URL (if needed)
Check `src/context/AuthContext.jsx` - API URL should be:
```javascript
const res = await axios.post('http://localhost:5000/auth/register', ...)
```

#### Step 2.4: Start Frontend Development Server
```bash
npm run dev
```

**Expected console output:**
```
  VITE v5.2.0  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

✅ Frontend is running! Visit: http://localhost:5173

---

## Testing the Application

### Test 1: User Registration

#### Using Web Browser
1. Navigate to http://localhost:5173
2. Click "Sign up" or go to /register
3. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
   - Role: Producer or Consumer
4. Click "Create Account"

#### Expected Result
- Account created successfully
- Redirected to dashboard
- Token stored in localStorage

#### Using cURL (Terminal)
```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Producer",
    "email": "producer@example.com",
    "password": "test1234",
    "role": "producer"
  }'
```

### Test 2: User Login

#### Using Web Browser
1. Go to http://localhost:5173/login
2. Enter email and password
3. Click "Sign in"

#### Using cURL
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "producer@example.com",
    "password": "test1234"
  }'
```

**Response contains:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Test Producer",
    "email": "producer@example.com",
    "role": "producer",
    "walletBalance": 0
  },
  "msg": "Login successful"
}
```

**Save the token!** You'll need it for next tests.

### Test 3: Create Energy Listing (Producer Only)

```bash
TOKEN="your_token_here"

curl -X POST http://localhost:5000/listing/create \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "energyAmount": 50,
    "pricePerUnit": 4.50,
    "title": "Solar Energy Available",
    "description": "Fresh solar energy from rooftop panels",
    "location": "Bangalore",
    "type": "SOLAR",
    "minOrderQuantity": 0.5
  }'
```

### Test 4: Browse Marketplace

```bash
curl http://localhost:5000/marketplace/?minPrice=3&maxPrice=6&sortBy=price-low&limit=10
```

Response will include active listings with seller details.

### Test 5: Purchase Energy (Consumer Only)

First, add funds to consumer's wallet:
```bash
TOKEN="consumer_token"

curl -X POST http://localhost:5000/user/wallet/add-funds \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "amount": 5000 }'
```

Then purchase:
```bash
curl -X POST http://localhost:5000/buy \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "listingId": "listing_id_here",
    "amount": 25.5,
    "paymentMethod": "SIMULATION"
  }'
```

### Test 6: View Transaction History

```bash
TOKEN="user_token"

curl -X GET http://localhost:5000/transactions/ \
  -H "Authorization: Bearer $TOKEN"
```

### Test 7: Rate a Transaction

```bash
TOKEN="buyer_token"

curl -X POST http://localhost:5000/transactions/transaction_id/rate-seller \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "rating": 5,
    "review": "Excellent energy quality!"
  }'
```

---

## Common Issues & Troubleshooting

### Issue 1: MongoDB Connection Failed
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solutions:**
```bash
# Option A: Start MongoDB (Windows)
mongod

# Option B: Check if MongoDB is running
mongosh

# Option C: Use MongoDB Atlas
# Update .env with Atlas URI:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/echogrid
```

### Issue 2: Port 5000 Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solutions:**
```bash
# Option A: Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Option B: Use different port
# Update .env: PORT=5001
```

### Issue 3: Registration Shows "Failed"
**Debugging:**
1. Check server console for detailed error
2. Verify all required fields are provided
3. Check MongoDB is connected
4. Ensure email format is valid
5. Check password is >= 6 characters

### Issue 4: CORS Error in Frontend
```
Error: Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**
- CORS is already enabled in server.js
- Ensure backend is running
- Check correct backend URL in AuthContext.jsx

### Issue 5: Token Expired Error
```
Error: "Authentication token has expired"
```

**Solution:**
- User needs to login again
- JWT expires after 5 hours
- Implement token refresh logic if needed

### Issue 6: Cannot Connect Frontend to Backend
**Debug steps:**
```bash
# 1. Verify backend is running
curl http://localhost:5000/health

# 2. Check CORS configuration
# Look for this in server.js:
app.use(cors());

# 3. Verify frontend API URL
# Check src/context/AuthContext.jsx
// Should be: http://localhost:5000
```

---

## Database Inspection

### Using MongoDB Compass (GUI)
1. Download MongoDB Compass
2. Connect to `mongodb://127.0.0.1:27017`
3. Browse `echogrid` database
4. View collections and documents

### Using MongoDB Shell (Command Line)
```bash
# Start MongoDB shell
mongosh

# Connect to database
use echogrid

# List collections
show collections

# View users
db.users.find()

# View listings
db.listings.find()

# View transactions
db.transactions.find()

# Check indexes
db.users.getIndexes()
```

---

## Performance Testing

### Test with Multiple Users
```bash
# Create 10 test users
for i in {1..10}; do
  curl -X POST http://localhost:5000/auth/register \
    -H "Content-Type: application/json" \
    -d "{
      \"name\": \"User $i\",
      \"email\": \"user$i@test.com\",
      \"password\": \"test1234\",
      \"role\": \"$([ $((i % 2)) == 0 ] && echo 'consumer' || echo 'producer')\"
    }"
done
```

### Monitor Server Logs
```bash
# Look for errors and performance metrics
# In server console during operations
```

---

## Production Deployment Preparation

### Step 1: Environment Variables
```bash
# Update .env with production values
PORT=5000
MONGODB_URI=mongodb+srv://prod_user:prod_pass@cluster.prod.mongodb.net/echogrid
JWT_SECRET=use_a_strong_random_secret_here
NODE_ENV=production
```

### Step 2: Security Checklist
- [ ] Change JWT_SECRET to strong value
- [ ] Use HTTPS for API
- [ ] Enable request validation
- [ ] Set CORS to specific domain
- [ ] Enable rate limiting
- [ ] Add logging system

### Step 3: Build Frontend
```bash
cd client
npm run build
```

Creates optimized build in `dist` folder.

### Step 4: Deploy Options

#### Option A: Deploy to Heroku
```bash
# Install Heroku CLI
# Login and create app
heroku login
heroku create your-app-name

# Deploy
git push heroku main
```

#### Option B: Deploy to AWS/GCP/Azure
- Follow platform-specific guides
- Set environment variables
- Configure database
- Enable HTTPS

#### Option C: Deploy on VPS
```bash
# SSH into server
ssh user@ip_address

# Clone repository
git clone <repo_url>
cd EchoGrid

# Install PM2 for process management
npm install -g pm2

# Start server with PM2
pm2 start server/server.js --name "echogrid-api"

# View logs
pm2 logs echogrid-api
```

---

## Monitoring & Maintenance

### Health Check
```bash
curl http://your-domain.com/health
```

### View Active Processes (PM2)
```bash
pm2 list
pm2 logs echogrid-api
pm2 restart echogrid-api
pm2 stop echogrid-api
```

### Database Backups
```bash
# Backup MongoDB
mongodump --uri=mongodb://localhost:27017/echogrid --out=./backup

# Restore MongoDB
mongorestore ./backup
```

### Update Dependencies
```bash
# Check for updates
npm outdated

# Update packages safely
npm update
npm audit fix
```

---

## Next Steps

1. **Test all endpoints** using provided cURL commands
2. **Connect frontend** to backend
3. **Create test accounts** with both roles
4. **Test complete workflows**:
   - Producer: Register → Create Listing → View Sales
   - Consumer: Register → Browse Marketplace → Purchase → Rate
5. **Monitor logs** for errors
6. **Deploy to production** when ready

---

## Support Resources

- **API Documentation:** See `API_DOCUMENTATION.md`
- **Architecture Details:** See `README.md`
- **Fixes Applied:** See `FIXES_APPLIED.md`
- **Error Codes:** Check API response codes

---

## Quick Reference

| Task | Command |
|------|---------|
| Start Backend | `npm run dev` (in server folder) |
| Start Frontend | `npm run dev` (in client folder) |
| Check Health | `curl http://localhost:5000/health` |
| MongoDB Shell | `mongosh` |
| View Logs | Check console window |
| Build Frontend | `npm run build` (in client folder) |
| Test Registration | See Test 1 above |
| Test Marketplace | `curl http://localhost:5000/marketplace` |
| Check Transactions | See Test 6 above |

---

**Setup Complete! Happy Testing!** 🎉

For detailed API reference, see `API_DOCUMENTATION.md`
For architecture details, see `README.md`
For issues fixed, see `FIXES_APPLIED.md`
