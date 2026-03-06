# EchoGrid - Vercel Deployment Guide

## 🚀 Deployment Strategy

For best results on Vercel's free tier, we'll deploy:
- **Frontend**: React app on Vercel (free)
- **Backend**: Express server on Render.com (free tier available)

This gives you the best performance and stability for free.

---

## 📋 Pre-Deployment Checklist

- [ ] Install Git: https://git-scm.com/download/win
- [ ] Create GitHub account: https://github.com
- [ ] Create Vercel account: https://vercel.com
- [ ] Create Render account: https://render.com

---

## Step 1: Prepare Your Project

### 1.1 Create `.env.local` in the client folder

```bash
cd client
```

Create `.env.local`:
```
VITE_API_URL=http://localhost:3000
```

(We'll update this after deploying the backend)

### 1.2 Update client API calls

Make sure your app uses the API URL from environment variables. Example in your pages:

```javascript
import apiClient from '../utils/apiClient';

// Use apiClient instead of direct axios
const response = await apiClient.get('/auth/login');
```

---

## Step 2: Initialize Git & Push to GitHub

```powershell
# In your project root
git init
git add .
git commit -m "Initial commit for EchoGrid deployment"
git branch -M main

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/echogrid.git
git push -u origin main
```

---

## Step 3: Deploy Backend to Render (Free)

### 3.1 Create `render.yaml` in project root

```yaml
services:
  - type: web
    name: echogrid-api
    env: node
    plan: free
    buildCommand: cd server && npm install
    startCommand: cd server && npm start
    envVars:
      - key: MONGO_URI
        value: mongodb+srv://EchoGrid:NCJS51524557@cluster0.bcgev9h.mongodb.net/echogrid
      - key: JWT_SECRET
        value: your-secret-key-here
      - key: NODE_ENV
        value: production
```

### 3.2 Push and Deploy

1. Go to https://render.com and sign in
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Select your repository
5. Fill in:
   - **Name**: echogrid-api
   - **Root Directory**: server
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. Add environment variables:
   - `MONGO_URI`: mongodb+srv://EchoGrid:NCJS51524557@cluster0.bcgev9h.mongodb.net/echogrid
   - `JWT_SECRET`: (choose a strong secret)
   - `NODE_ENV`: production
7. Click "Create Web Service"
8. Wait for deployment (~3 minutes)
9. Copy your Render URL (e.g., `https://echogrid-api.onrender.com`)

---

## Step 4: Deploy Frontend to Vercel (Free)

### 4.1 Update API URL

Update `client/.env.local` with your Render backend URL:

```
VITE_API_URL=https://echogrid-api.onrender.com
```

Also update `vercel.json` to point to this URL.

### 4.2 Deploy to Vercel

1. Go to https://vercel.com and sign in
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework**: Vite
   - **Root Directory**: client
   - **Build Command**: `npm run build`
   - **Output Directory**: dist
5. Add environment variable:
   - `VITE_API_URL`: https://echogrid-api.onrender.com
6. Click "Deploy"

---

## ✅ After Deployment

1. Your frontend will be live at: `https://your-project.vercel.app`
2. Your backend will be at: `https://echogrid-api.onrender.com`
3. Update any links to point to the Vercel URL
4. Test all features:
   - User registration/login
   - Marketplace browsing
   - Energy transactions
   - Payment processing

## 🔧 Important Notes for Free Tier

- **Render**: Goes to sleep after 15 minutes of inactivity (free plan). First request after sleep takes ~30 seconds.
- **Vercel**: No sleep issues, always fast.
- **MongoDB Atlas**: Free tier supports up to 512MB storage. Sufficient for testing.

## 💡 To Keep Backend Awake (Paid Solutions)

If you want to prevent Render sleep:
- Upgrade to Render's Starter plan ($7/month)
- Or use Railway ($5/month minimum)
- Or keep on own VPS

---

## 🆘 Troubleshooting

### "Cannot GET /" error
- Make sure client build is correct
- Check that root directory is set to `client` in Vercel

### API calls failing
- Check CORS is enabled in server
- Verify backend URL in `.env.local`
- Check MongoDB connection in backend logs

### Build fails
- Make sure both `client` and `server` have `package.json`
- Check all dependencies are listed
- Look at build logs for specific errors

