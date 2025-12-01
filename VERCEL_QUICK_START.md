# Quick Vercel Deployment Guide

## 🚀 Fastest Way to Deploy

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Ready for deployment"
git remote add origin https://github.com/yourusername/car-rental-frontend.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Configure:
   - **Root Directory**: `frontend` (if repo is monorepo)
   - **Framework Preset**: Vite (auto-detected)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)

### Step 3: Add Environment Variable

In Vercel project settings → Environment Variables:

```
VITE_API_URL = https://your-backend-api.com
```

Replace with your actual Laravel backend URL.

### Step 4: Deploy!

Click **"Deploy"** - Your site will be live in ~2 minutes! 🎉

## 📝 Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Navigate to frontend
cd frontend

# Deploy
vercel

# Set environment variable
vercel env add VITE_API_URL

# Production deployment
vercel --prod
```

## ✅ Post-Deployment

1. Test your site: `https://your-project.vercel.app`
2. Verify API calls work (check browser console)
3. Test language switching
4. Test on mobile devices

## 🔧 Troubleshooting

**Build fails?**
- Check Vercel build logs
- Ensure `package.json` has all dependencies
- Verify Node.js version (Vercel auto-detects)

**API not working?**
- Check `VITE_API_URL` environment variable
- Verify backend CORS allows your Vercel domain
- Check browser console for errors

**Need help?**
- Vercel Docs: https://vercel.com/docs
- Check `DEPLOYMENT.md` for detailed guide

