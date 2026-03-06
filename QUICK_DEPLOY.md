# Quick Deploy Guide (5 Minutes)

## Prerequisites
1. Install Git: https://git-scm.com/download/win
2. Sign up for: GitHub, Vercel, and Render

## ⚡ Quick Steps

### Step 1: Push to GitHub
```powershell
# In project root
git init
git add .
git commit -m "Ready for deployment"
git remote add origin https://github.com/YOUR_USERNAME/echogrid.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy Backend to Render (2 min)
1. Go to https://render.com → Sign in with GitHub
2. Click "New" → "Web Service"
3. Select your `echogrid` repository
4. Fill in:
   - Name: `echogrid-api`
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Add these Environment Variables:
   ```
   MONGO_URI=mongodb+srv://EchoGrid:NCJS51524557@cluster0.bcgev9h.mongodb.net/echogrid
   JWT_SECRET=echogrid-jwt-secret-2024
   NODE_ENV=production
   ```
6. Click "Create Web Service"
7. **Wait for green "Live" status** (takes ~3 mins)
8. Copy your URL: `https://echogrid-api.onrender.com`

### Step 3: Deploy Frontend to Vercel (2 min)
1. Go to https://vercel.com → Sign in with GitHub
2. Click "Add New" → "Project"
3. Select your `echogrid` repository
4. Configure:
   - Framework: **Vite**
   - Root Directory: **client**
5. Add Environment Variable:
   ```
   VITE_API_URL=https://echogrid-api.onrender.com
   ```
6. Click "Deploy"
7. **Wait for deployment** (takes ~2 mins)
8. Get your URL: `https://your-project.vercel.app`

### ✅ Done! Your app is live!

---

## 🐛 Quick Fixes if Something Goes Wrong

| Problem | Solution |
|---------|----------|
| Vercel shows "Cannot GET /" | Go to Vercel settings → Root Directory → change to `client` |
| API calls fail | Check VITE_API_URL env var matches your Render URL |
| Backend won't start | Check MongoDB connection string in Render env vars |
| Git push fails | Make sure `.gitignore` exists and github remote is correct |

---

## 📝 Next Time You Deploy

Just push to GitHub and both services auto-update!

```powershell
git add .
git commit -m "Your changes"
git push
```

Done! 🎉
