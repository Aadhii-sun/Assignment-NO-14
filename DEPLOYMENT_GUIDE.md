# Deployment Guide - CRM Application

## 🚀 Production Deployment Instructions

This guide covers deploying the CRM application to production environments.

---

## Prerequisites

Before deployment, ensure you have:
- ✅ GitHub account (for code hosting)
- ✅ MongoDB Atlas account (for production database)
- ✅ Backend hosting account (Render/Railway/Heroku)
- ✅ Frontend hosting account (Vercel/Netlify)

---

## Part 1: Prepare MongoDB Atlas

### Step 1: Create Production Database

1. **Login to MongoDB Atlas:**
   - Visit https://cloud.mongodb.com
   - Login with your credentials

2. **Create New Cluster (if needed):**
   - Click "Build a Database"
   - Choose FREE tier (M0)
   - Select region closest to your users
   - Name your cluster

3. **Create Database User:**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Username: `crm_prod_user`
   - Generate secure password
   - Database User Privileges: "Read and write to any database"
   - Save credentials securely

4. **Configure Network Access:**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Choose "Allow Access from Anywhere" (0.0.0.0/0)
   - Or add specific IPs of your hosting provider
   - Click "Confirm"

5. **Get Connection String:**
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with `crm_production`

Example:
```
mongodb+srv://crm_prod_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/crm_production?retryWrites=true&w=majority
```

---

## Part 2: Deploy Backend

### Option A: Deploy to Render (Recommended - Free Tier)

#### Step 1: Prepare Backend for Deployment

1. **Add start script to package.json:**
   ```json
   {
     "scripts": {
       "start": "node server.js",
       "dev": "nodemon server.js"
     }
   }
   ```

2. **Create .gitignore:**
   ```
   node_modules/
   .env
   .DS_Store
   ```

3. **Push code to GitHub:**
   ```bash
   cd backend
   git init
   git add .
   git commit -m "Initial backend commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/crm-backend.git
   git push -u origin main
   ```

#### Step 2: Deploy on Render

1. **Create Render Account:**
   - Visit https://render.com
   - Sign up with GitHub

2. **Create New Web Service:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the backend repository

3. **Configure Service:**
   - **Name:** `crm-backend`
   - **Region:** Choose closest to your users
   - **Branch:** `main`
   - **Root Directory:** Leave empty (or `backend` if monorepo)
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free

4. **Add Environment Variables:**
   Click "Advanced" → "Add Environment Variable"
   
   ```
   MONGO_URI=mongodb+srv://crm_prod_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/crm_production?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   PORT=5000
   NODE_ENV=production
   CLIENT_URL=https://your-frontend-url.vercel.app
   ```

5. **Deploy:**
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Note your backend URL: `https://crm-backend.onrender.com`

---

### Option B: Deploy to Railway

1. **Install Railway CLI:**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login to Railway:**
   ```bash
   railway login
   ```

3. **Initialize Project:**
   ```bash
   cd backend
   railway init
   ```

4. **Add Environment Variables:**
   ```bash
   railway variables set MONGO_URI="your_mongodb_uri"
   railway variables set JWT_SECRET="your_jwt_secret"
   railway variables set NODE_ENV="production"
   ```

5. **Deploy:**
   ```bash
   railway up
   ```

---

### Option C: Deploy to Heroku

1. **Install Heroku CLI:**
   - Download from https://devcenter.heroku.com/articles/heroku-cli

2. **Login:**
   ```bash
   heroku login
   ```

3. **Create App:**
   ```bash
   cd backend
   heroku create crm-backend-app
   ```

4. **Set Environment Variables:**
   ```bash
   heroku config:set MONGO_URI="your_mongodb_uri"
   heroku config:set JWT_SECRET="your_jwt_secret"
   heroku config:set NODE_ENV="production"
   ```

5. **Deploy:**
   ```bash
   git push heroku main
   ```

---

## Part 3: Deploy Frontend

### Option A: Deploy to Vercel (Recommended)

#### Step 1: Prepare Frontend

1. **Update API URL:**
   
   Create `.env.production` in `frontend/vite-project/`:
   ```env
   VITE_API_URL=https://crm-backend.onrender.com/api
   ```

2. **Build Test:**
   ```bash
   cd frontend/vite-project
   npm run build
   ```
   
   Ensure build succeeds without errors.

3. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial frontend commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/crm-frontend.git
   git push -u origin main
   ```

#### Step 2: Deploy on Vercel

1. **Create Vercel Account:**
   - Visit https://vercel.com
   - Sign up with GitHub

2. **Import Project:**
   - Click "Add New..." → "Project"
   - Import your frontend repository
   - Select the repository

3. **Configure Project:**
   - **Framework Preset:** Vite
   - **Root Directory:** `frontend/vite-project` (if monorepo) or `.`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

4. **Add Environment Variables:**
   ```
   VITE_API_URL=https://crm-backend.onrender.com/api
   ```

5. **Deploy:**
   - Click "Deploy"
   - Wait for deployment (2-5 minutes)
   - Note your frontend URL: `https://crm-frontend.vercel.app`

6. **Update Backend CORS:**
   - Go back to Render dashboard
   - Update `CLIENT_URL` environment variable:
     ```
     CLIENT_URL=https://crm-frontend.vercel.app
     ```
   - Redeploy backend

---

### Option B: Deploy to Netlify

1. **Create Netlify Account:**
   - Visit https://netlify.com
   - Sign up with GitHub

2. **Import Project:**
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub
   - Select repository

3. **Configure Build:**
   - **Base directory:** `frontend/vite-project`
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

4. **Add Environment Variables:**
   - Go to "Site settings" → "Environment variables"
   - Add: `VITE_API_URL=https://crm-backend.onrender.com/api`

5. **Configure Redirects:**
   
   Create `frontend/vite-project/public/_redirects`:
   ```
   /*    /index.html   200
   ```
   
   This ensures React Router works correctly.

6. **Deploy:**
   - Click "Deploy site"
   - Wait for deployment

---

## Part 4: Post-Deployment Configuration

### 1. Update Backend CORS

Ensure backend allows your frontend domain:

```javascript
// server.js
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://crm-frontend.vercel.app',
    'https://your-custom-domain.com'
  ],
  credentials: true
}));
```

### 2. Test Production API

Use Postman or curl to test:

```bash
# Test health endpoint
curl https://crm-backend.onrender.com/api/health

# Test registration
curl -X POST https://crm-backend.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123","role":"user"}'
```

### 3. Test Frontend

1. Visit your frontend URL
2. Test registration
3. Test login
4. Test customer CRUD operations
5. Check browser console for errors

---

## Part 5: Custom Domain (Optional)

### For Vercel:

1. **Add Domain:**
   - Go to project settings → "Domains"
   - Add your custom domain
   - Follow DNS configuration instructions

2. **Update DNS:**
   - Add CNAME record pointing to Vercel
   - Wait for DNS propagation (up to 48 hours)

### For Render:

1. **Add Custom Domain:**
   - Go to service settings → "Custom Domains"
   - Add your domain
   - Follow DNS instructions

---

## Part 6: Environment Variables Summary

### Backend (.env)
```env
# Production
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/crm_production
JWT_SECRET=super_secret_key_min_32_characters_long
PORT=5000
NODE_ENV=production
CLIENT_URL=https://your-frontend.vercel.app
```

### Frontend (.env.production)
```env
VITE_API_URL=https://your-backend.onrender.com/api
```

---

## Part 7: Monitoring & Maintenance

### 1. Monitor Backend

**Render Dashboard:**
- Check logs for errors
- Monitor CPU and memory usage
- Set up alerts

**MongoDB Atlas:**
- Monitor database connections
- Check query performance
- Set up backup schedule

### 2. Monitor Frontend

**Vercel Dashboard:**
- Check deployment logs
- Monitor bandwidth usage
- Review analytics

### 3. Error Tracking (Optional)

**Sentry Integration:**

1. **Install Sentry:**
   ```bash
   npm install @sentry/node @sentry/react
   ```

2. **Backend Setup:**
   ```javascript
   const Sentry = require("@sentry/node");
   
   Sentry.init({
     dsn: "your-sentry-dsn",
     environment: process.env.NODE_ENV,
   });
   ```

3. **Frontend Setup:**
   ```javascript
   import * as Sentry from "@sentry/react";
   
   Sentry.init({
     dsn: "your-sentry-dsn",
     environment: import.meta.env.MODE,
   });
   ```

---

## Part 8: Continuous Deployment

### Auto-Deploy on Git Push

Both Vercel and Render support automatic deployments:

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Update feature"
   git push origin main
   ```

2. **Automatic Deployment:**
   - Vercel/Render detects push
   - Runs build automatically
   - Deploys if build succeeds

### Branch Deployments

**Vercel:**
- Every branch gets a preview URL
- Main branch deploys to production

**Render:**
- Configure branch deployments in settings
- Set up staging environment

---

## Part 9: SSL/HTTPS

Both Vercel and Render provide free SSL certificates automatically:

- ✅ Automatic HTTPS
- ✅ Auto-renewal
- ✅ No configuration needed

---

## Part 10: Backup Strategy

### Database Backups

**MongoDB Atlas:**
1. Go to "Backup" tab
2. Enable "Cloud Backup"
3. Configure backup schedule
4. Set retention policy

### Code Backups

- ✅ GitHub repository (version control)
- ✅ Multiple branches
- ✅ Tag releases

---

## Part 11: Performance Optimization

### Backend Optimization

1. **Enable Compression:**
   ```bash
   npm install compression
   ```
   
   ```javascript
   const compression = require('compression');
   app.use(compression());
   ```

2. **Add Caching:**
   ```javascript
   app.use((req, res, next) => {
     res.set('Cache-Control', 'public, max-age=300');
     next();
   });
   ```

### Frontend Optimization

1. **Code Splitting:**
   ```javascript
   const Dashboard = lazy(() => import('./components/Dashboard'));
   ```

2. **Image Optimization:**
   - Use WebP format
   - Lazy load images
   - Compress assets

---

## Part 12: Security Checklist

- ✅ Environment variables not in code
- ✅ HTTPS enabled
- ✅ CORS properly configured
- ✅ JWT secret is strong (32+ characters)
- ✅ MongoDB user has minimal permissions
- ✅ Rate limiting enabled (optional)
- ✅ Input validation on all endpoints
- ✅ Security headers with Helmet
- ✅ Dependencies updated regularly

---

## Part 13: Troubleshooting

### Issue: Backend not connecting to MongoDB

**Check:**
- MongoDB Atlas IP whitelist includes 0.0.0.0/0
- Connection string is correct
- Database user has correct permissions
- Network access is configured

### Issue: CORS errors

**Solution:**
- Update CLIENT_URL in backend
- Ensure frontend URL is in CORS origin array
- Redeploy backend after changes

### Issue: 404 on frontend routes

**Solution:**
- Add `_redirects` file for Netlify
- Configure rewrites in Vercel
- Ensure SPA routing is configured

### Issue: Environment variables not working

**Solution:**
- Prefix with `VITE_` for Vite
- Rebuild after adding variables
- Check deployment logs

---

## Part 14: Cost Estimation

### Free Tier Limits

**Render:**
- ✅ 750 hours/month free
- ✅ Sleeps after 15 min inactivity
- ✅ Cold start on first request

**Vercel:**
- ✅ 100 GB bandwidth/month
- ✅ Unlimited deployments
- ✅ No sleep time

**MongoDB Atlas:**
- ✅ 512 MB storage
- ✅ Shared cluster
- ✅ Good for development/small apps

### Upgrade Considerations

Upgrade when:
- Traffic exceeds free tier
- Need faster response times
- Require more storage
- Need 24/7 uptime

---

## Part 15: Production Checklist

Before going live:

- [ ] Backend deployed and accessible
- [ ] Frontend deployed and accessible
- [ ] Database connected and tested
- [ ] All environment variables set
- [ ] CORS configured correctly
- [ ] SSL/HTTPS working
- [ ] All features tested in production
- [ ] Error handling working
- [ ] Logs are accessible
- [ ] Backup strategy in place
- [ ] Monitoring set up
- [ ] Documentation updated
- [ ] Team has access credentials

---

## Support & Resources

- **Render Docs:** https://render.com/docs
- **Vercel Docs:** https://vercel.com/docs
- **MongoDB Atlas:** https://docs.atlas.mongodb.com
- **Vite Docs:** https://vitejs.dev/guide/
- **Express Docs:** https://expressjs.com/

---

**Deployment Guide Version:** 1.0  
**Last Updated:** October 5, 2025
