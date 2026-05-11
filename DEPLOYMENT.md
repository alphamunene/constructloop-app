# ConstructLoop - Deployment Guide

This guide covers deploying ConstructLoop to Vercel (recommended), as well as other platforms.

## 🚀 Quick Deploy to Vercel (5 minutes)

### Method 1: GitHub Integration (Easiest)

1. **Create a GitHub Account** (if you don't have one)
   - Go to https://github.com/signup

2. **Push Code to GitHub**
   ```bash
   # In your constructloop-app folder
   git init
   git add .
   git commit -m "Initial ConstructLoop commit"
   git remote add origin https://github.com/YOUR_USERNAME/constructloop.git
   git branch -M main
   git push -u origin main
   ```

3. **Sign Up/Login to Vercel**
   - Go to https://vercel.com
   - Click "Sign up"
   - Choose "Continue with GitHub"
   - Authorize Vercel

4. **Deploy Project**
   - Click "New Project" on Vercel dashboard
   - Select your `constructloop` repository
   - Vercel auto-detects Next.js
   - Click "Deploy"
   - Wait 1-2 minutes

5. **Get Your Live URL**
   - Copy the provided URL (e.g., `https://constructloop-xyz.vercel.app`)
   - Visit the URL to see your live app!
   - Use demo credentials to login

### Method 2: Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy from Project Directory**
   ```bash
   cd constructloop-app
   vercel
   ```

4. **Follow Prompts**
   - Set project name: `constructloop`
   - Select framework: `Next.js`
   - Accept defaults for other options
   - Wait for deployment

---

## 📦 Deploy to Other Platforms

### Netlify

1. **Prepare Build**
   ```bash
   npm run build
   ```

2. **On Netlify.com**
   - Go to https://netlify.com
   - Click "Add new site"
   - Select "Deploy manually"
   - Drag & drop the `.next` folder

### Railway

1. **Create Railway Account**
   - Go to https://railway.app
   - Sign in with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose `constructloop` repository
   - Confirm deployment

3. **Railway Auto-Detects Next.js**
   - App deploys automatically
   - Get live URL from dashboard

### Render

1. **Go to https://render.com**
2. **Create New Web Service**
3. **Connect GitHub Repository**
4. **Configure Settings**
   - Environment: Node
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
5. **Deploy**

### AWS Amplify

1. **Connect GitHub Account**
   - Go to AWS Amplify console
   - Select repository

2. **Configure Build Settings**
   - Build Command: `npm run build`
   - Output Directory: `.next`

3. **Deploy**

---

## 🔧 Post-Deployment Configuration

### 1. Set Custom Domain (Optional)

**On Vercel:**
- Project Settings → Domains
- Add your custom domain
- Update DNS records

**On Netlify:**
- Domain settings
- Connect your domain
- Follow DNS instructions

### 2. Environment Variables (If Using Backend)

On Vercel:
- Go to Project Settings
- Environment Variables
- Add your variables

```
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
DATABASE_URL=your_database_url
API_KEY=your_api_key
```

### 3. Enable Analytics (Optional)

**Vercel Analytics:**
- Automatic on Vercel
- View in Project Analytics

### 4. Set Up Monitoring

**Vercel:**
- Built-in error tracking
- Performance monitoring
- View in Deployments tab

---

## 📝 Demo Credentials for Deployment

After deployment, use these to test:

```
Admin:
  Email: admin@constructloop.ke
  Password: admin123

Contractor:
  Email: contractor@example.com
  Password: pass123

Customer:
  Email: customer@example.com
  Password: pass123
```

---

## 🆚 Platform Comparison

| Feature | Vercel | Netlify | Railway | Render |
|---------|--------|---------|---------|--------|
| Ease | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| Free Tier | Yes | Yes | Yes | Yes |
| Next.js Support | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Speed | Fastest | Fast | Fast | Good |
| Support | Excellent | Good | Good | Good |

**Recommendation: Vercel** (Made by Next.js creators)

---

## 🔍 Verify Deployment

After deploying, test these:

1. **Login Page**
   - Open home page
   - Should see login form

2. **Admin Test**
   - Login with admin credentials
   - Check pending materials
   - Try rating a material

3. **Contractor Test**
   - Logout and login as contractor
   - Upload a test material
   - Check status updates

4. **Customer Test**
   - Logout and login as customer
   - Browse marketplace
   - Add item to cart
   - Complete checkout

---

## ⚡ Performance Optimization

Your deployment automatically gets:
- Global CDN
- Edge caching
- Automatic image optimization
- CSS/JS minification
- Code splitting

**On Vercel specifically:**
- Web Vitals optimization
- ISR (Incremental Static Regeneration)
- Automatic HTTPS
- DDoS protection

---

## 🐛 Debugging Deployment Issues

### App Won't Load

```bash
# Check build logs on platform dashboard
# Look for red error messages
# Common issues:
- Missing dependencies
- Wrong Node version
- Environment variable issues
```

### Blank Page

1. Check browser console (F12)
2. Check platform deployment logs
3. Verify environment variables

### Database/API Errors

1. Check if backend services are running
2. Verify API endpoints in `.env`
3. Check CORS settings

---

## 📈 Scale Your Deployment

### Add Database (Future)
- Vercel KV (Redis)
- Vercel Postgres
- MongoDB Atlas
- Supabase

### Add Caching
- Vercel Edge Cache
- Cloudflare
- Redis

### Monitor Performance
- Vercel Analytics
- Sentry (Error tracking)
- LogRocket (Session replay)

---

## 💰 Pricing

### Vercel
- **Free**: Good for most projects
- **Pro**: $20/month for production apps
- **Enterprise**: Custom pricing

### Netlify
- **Free**: Starter tier
- **Pro**: $19/month
- **Business**: $99+/month

### Railway
- **Pay-as-you-go**: ~$5/month for small app
- No monthly minimum

### Render
- **Free**: Limited
- **Standard**: $7/month
- **Professional**: Custom

---

## 🎯 Deployment Checklist

- [ ] Code pushed to GitHub/GitLab
- [ ] Created Vercel/Netlify account
- [ ] Deployed successfully
- [ ] Live URL is accessible
- [ ] Demo login works
- [ ] Admin can rate materials
- [ ] Contractor can upload
- [ ] Customer can buy
- [ ] Database persists (if using)
- [ ] Error logs are checked

---

## 🆘 Getting Help

**Vercel Support:**
- https://vercel.com/support
- Discord community

**Netlify Support:**
- https://support.netlify.com
- Netlify Community

**General Issues:**
- Check platform documentation
- Search existing issues
- Ask on developer forums

---

**Ready to deploy? Pick Vercel and you'll be live in minutes! 🚀**
