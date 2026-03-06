# 🚀 FINAL DEPLOYMENT GUIDE - VERCEL + CUSTOM DOMAIN

This guide will deploy your ENTIRE app (frontend + backend) on Vercel with a custom domain like `echogrid.vercel.app` or your own domain.

---

## **STEP 1: Push to GitHub**

### 1.1 Create GitHub Repository
1. Go to https://github.com/new
2. Create a new repository named `echogrid` (public or private)
3. Don't initialize with README

### 1.2 Push Your Code
Run these commands in PowerShell:

```powershell
cd "d:\EchoGrid Innovathon Project - Copy - Copy"
git remote add origin https://github.com/YOUR_USERNAME/echogrid.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username**

---

## **STEP 2: Deploy to Vercel (EVERYTHING IN ONE PLACE)**

### 2.1 Go to Vercel
1. Visit https://vercel.com
2. Sign in with GitHub

### 2.2 Import Your Project
1. Click **"Add New"** → **"Project"**
2. Select your `echogrid` repository
3. **Vercel auto-detects the monorepo structure**

### 2.3 Configure Build Settings
**Framework Preset**: Other (or leave blank)

**Build Command**: 
```
cd client && npm install && npm run build
```

**Output Directory**: 
```
client/dist
```

**Install Command**:
```
npm install && npm --prefix server install
```

### 2.4 Add Environment Variables
Click **"Environment Variables"** and add:

```
MONGO_URI = mongodb+srv://EchoGrid:NCJS51524557@cluster0.bcgev9h.mongodb.net/echogrid
JWT_SECRET = echogrid-jwt-secret-key-2024
NODE_ENV = production
```

### 2.5 Deploy
Click **"Deploy"** and wait (2-3 minutes)

✅ **Your app is now LIVE!**

**Default URL**: `https://echogrid.vercel.app` or similar

---

## **STEP 3: Get Custom Domain (Optional)**

### If You Want `echogrid.vercel.app` 
This is already your domain! Just use it.

### If You Want Your Own Domain (like `echogrid.com`)
1. Go to your Vercel project → **Settings** → **Domains**
2. Click **"Add Domain"**
3. Enter your domain name
4. Update your domain's DNS settings with Vercel's nameservers

---

## **✅ TEST YOUR APP**

### Test Frontend
```
https://echogrid.vercel.app/
```
Should show login page

### Test Backend API
```
https://echogrid.vercel.app/api/health
```
Should return:
```json
{
  "status": "OK",
  "uptime": 123.45,
  "timestamp": "2024-03-06T10:00:00.000Z"
}
```

### Test Login
1. Go to https://echogrid.vercel.app/register
2. Create an account
3. Login
4. Should see dashboard with live data

---

## **🔧 TROUBLESHOOTING**

| Problem | Solution |
|---------|----------|
| "Cannot GET /" | Wait 1-2 min after deployment. Vercel is building. Refresh page. |
| API returns 404 | Check that all routes are in `/server/routes/` |
| Login fails | Make sure MongoDB URI is correct in Vercel env vars |
| "Cannot find module" | Make sure both client and server have `package.json` with dependencies |
| CORS errors | Already configured in `api/index.js` |

---

## **🚀 DEPLOY UPDATES**

After making changes, just push to GitHub:

```powershell
git add .
git commit -m "Your changes here"
git push
```

Vercel auto-deploys! ✨

---

## **📊 YOUR LIVE APP STRUCTURE**

```
https://echogrid.vercel.app/              ← Frontend (React)
https://echogrid.vercel.app/api/          ← Backend (Express)
https://echogrid.vercel.app/api/auth      ← Auth routes
https://echogrid.vercel.app/api/user      ← User routes
https://echogrid.vercel.app/api/meter     ← Meter routes
https://echogrid.vercel.app/api/...       ← More API routes
```

Everything in ONE URL! 🎉

---

## **⚠️ IMPORTANT NOTES**

1. **MongoDB**: Using free tier. Limited to 512MB storage.
2. **Vercel**: Unlimited deployments, always free.
3. **First Load**: Might take 5-10 seconds (serverless cold start).
4. **Scaling**: If you get more users, upgrade or use Railway/Render for backend.

---

## **📞 SUPPORT**

If deployment fails:
1. Check Vercel Build Logs (in Vercel dashboard)
2. Check MongoDB connection in Atlas dashboard
3. Make sure .env variables are set in Vercel
4. Look at `vercel.json` - it configures everything

Good luck! 🚀
