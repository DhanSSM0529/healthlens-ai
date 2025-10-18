# 🚀 HealthLens AI - Deployment Guide

## 📋 Deployment Overview

This guide covers deploying HealthLens AI to production environments.

---

## 🌐 Deployment Options

### Option 1: All-in-One Platform (Recommended for Beginners)
- **Render** or **Railway** - Deploy all services together
- **Pros**: Simple, free tier available, automatic HTTPS
- **Cons**: Cold starts on free tier

### Option 2: Separate Services (Recommended for Production)
- **Backend**: Render, Railway, or Heroku
- **AI Service**: Same platform as backend
- **Frontend**: Vercel or Netlify
- **Database**: MongoDB Atlas (already cloud-based)
- **Pros**: Better performance, scalability
- **Cons**: More configuration

---

## 🗄️ Database Setup (MongoDB Atlas)

### Step 1: Production Database
1. Login to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster or use existing
3. Go to **Database Access** → Create database user
4. Go to **Network Access** → Add IP: `0.0.0.0/0` (allow all)
5. Get connection string from **Connect** → **Connect your application**

### Step 2: Environment Setup
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/healthlens?retryWrites=true&w=majority
```

---

## 🔧 Backend Deployment

### Deploy to Render

#### Step 1: Prepare Backend
1. Ensure `package.json` has start script:
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

#### Step 2: Create Render Account
1. Go to [Render](https://render.com)
2. Sign up with GitHub

#### Step 3: Deploy Backend
1. Click **New** → **Web Service**
2. Connect your GitHub repository
3. Configure:
   - **Name**: healthlens-backend
   - **Root Directory**: backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

#### Step 4: Environment Variables
Add these in Render dashboard:
```
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key_production
PORT=5000
NODE_ENV=production
AI_SERVICE_URL=https://your-ai-service-url.onrender.com
CORS_ORIGIN=https://your-frontend-url.vercel.app
```

#### Step 5: Deploy
- Click **Create Web Service**
- Wait for deployment (5-10 minutes)
- Note your backend URL: `https://healthlens-backend.onrender.com`

---

## 🤖 AI Service Deployment

### Deploy to Render

#### Step 1: Prepare AI Service
1. Ensure you have `requirements.txt`
2. Create `render.yaml` (optional):
```yaml
services:
  - type: web
    name: healthlens-ai
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: python app.py
```

#### Step 2: Deploy AI Service
1. Click **New** → **Web Service**
2. Connect repository
3. Configure:
   - **Name**: healthlens-ai
   - **Root Directory**: ai-service
   - **Environment**: Python 3
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `python app.py`
   - **Plan**: Free

#### Step 3: Environment Variables
```
FLASK_PORT=5001
FLASK_ENV=production
```

#### Step 4: Deploy
- Click **Create Web Service**
- Note your AI service URL: `https://healthlens-ai.onrender.com`

#### Step 5: Update Backend
Update backend environment variable:
```
AI_SERVICE_URL=https://healthlens-ai.onrender.com
```

---

## 💻 Frontend Deployment

### Deploy to Vercel

#### Step 1: Prepare Frontend
1. Update `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
  build: {
    outDir: 'dist',
  }
})
```

#### Step 2: Create Vercel Account
1. Go to [Vercel](https://vercel.com)
2. Sign up with GitHub

#### Step 3: Deploy Frontend
1. Click **New Project**
2. Import your repository
3. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: frontend
   - **Build Command**: `npm run build`
   - **Output Directory**: dist

#### Step 4: Environment Variables
Add in Vercel dashboard:
```
VITE_API_URL=https://healthlens-backend.onrender.com
VITE_WS_URL=https://healthlens-backend.onrender.com
```

#### Step 5: Deploy
- Click **Deploy**
- Wait for build (2-5 minutes)
- Your app is live: `https://healthlens-ai.vercel.app`

#### Step 6: Update Backend CORS
Update backend environment variable:
```
CORS_ORIGIN=https://healthlens-ai.vercel.app
```

---

## 🔄 Alternative: Deploy to Railway

### All Services on Railway

#### Step 1: Create Railway Account
1. Go to [Railway](https://railway.app)
2. Sign up with GitHub

#### Step 2: Deploy Backend
1. Click **New Project** → **Deploy from GitHub repo**
2. Select repository
3. Add service → Select `backend` folder
4. Add environment variables
5. Deploy

#### Step 3: Deploy AI Service
1. Add new service to same project
2. Select `ai-service` folder
3. Add environment variables
4. Deploy

#### Step 4: Deploy Frontend
1. Add new service to same project
2. Select `frontend` folder
3. Add environment variables
4. Deploy

---

## 🔐 Production Security Checklist

### Backend Security
- [ ] Strong JWT secret (32+ characters)
- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Rate limiting implemented
- [ ] Input validation enabled
- [ ] MongoDB IP whitelist configured
- [ ] Environment variables secured

### Frontend Security
- [ ] API URLs use HTTPS
- [ ] No sensitive data in client code
- [ ] XSS protection enabled
- [ ] Content Security Policy set

### Database Security
- [ ] Strong database password
- [ ] Network access restricted
- [ ] Regular backups enabled
- [ ] Encryption at rest enabled

---

## 📊 Post-Deployment Testing

### Test 1: Backend Health
```bash
curl https://your-backend-url.onrender.com/api/health
```
Expected: `{"status":"OK","message":"HealthLens API is running"}`

### Test 2: AI Service Health
```bash
curl https://your-ai-service-url.onrender.com/api/health
```
Expected: `{"status":"OK","message":"HealthLens AI Service is running"}`

### Test 3: Frontend Access
1. Open `https://your-frontend-url.vercel.app`
2. Login with demo account
3. Start monitoring
4. Verify real-time updates work

### Test 4: WebSocket Connection
1. Open browser DevTools → Network → WS
2. Verify WebSocket connection established
3. Check for real-time data flow

---

## 🔧 Troubleshooting

### Issue: Backend won't start
**Solution:**
- Check environment variables are set
- Verify MongoDB connection string
- Check logs in Render/Railway dashboard
- Ensure PORT is not hardcoded

### Issue: AI Service timeout
**Solution:**
- Increase timeout in backend axios calls
- Check AI service logs
- Verify AI service URL is correct
- Consider upgrading to paid tier (no cold starts)

### Issue: WebSocket not connecting
**Solution:**
- Ensure backend supports WebSocket
- Check CORS settings
- Verify WS_URL uses correct protocol (wss:// for HTTPS)
- Check firewall settings

### Issue: CORS errors
**Solution:**
- Update CORS_ORIGIN in backend
- Ensure frontend URL is correct
- Check credentials setting in axios
- Verify preflight requests succeed

### Issue: Database connection failed
**Solution:**
- Check MongoDB Atlas network access
- Verify connection string format
- Ensure database user has permissions
- Check if IP whitelist includes 0.0.0.0/0

---

## 📈 Performance Optimization

### Backend Optimization
1. Enable compression:
```javascript
import compression from 'compression';
app.use(compression());
```

2. Add caching headers:
```javascript
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=300');
  next();
});
```

3. Use connection pooling for MongoDB

### Frontend Optimization
1. Enable code splitting
2. Lazy load routes
3. Optimize images
4. Use CDN for static assets
5. Enable Vercel Analytics

### Database Optimization
1. Create indexes on frequently queried fields
2. Use projection to limit returned fields
3. Implement pagination
4. Archive old data

---

## 🔄 CI/CD Setup (Optional)

### GitHub Actions for Backend

Create `.github/workflows/deploy-backend.yml`:
```yaml
name: Deploy Backend

on:
  push:
    branches: [main]
    paths:
      - 'backend/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Render
        run: |
          curl -X POST ${{ secrets.RENDER_DEPLOY_HOOK }}
```

### Auto-Deploy on Vercel
- Vercel automatically deploys on push to main branch
- Configure in Vercel dashboard → Settings → Git

---

## 📊 Monitoring & Analytics

### Backend Monitoring
1. Use Render/Railway built-in metrics
2. Add logging service (LogRocket, Sentry)
3. Monitor API response times
4. Track error rates

### Frontend Monitoring
1. Enable Vercel Analytics
2. Add Google Analytics
3. Use Sentry for error tracking
4. Monitor Core Web Vitals

### Database Monitoring
1. MongoDB Atlas built-in monitoring
2. Set up alerts for high usage
3. Monitor query performance
4. Track connection pool

---

## 💰 Cost Estimation

### Free Tier (Recommended for Demo)
- **MongoDB Atlas**: Free (M0 cluster)
- **Render Backend**: Free (with cold starts)
- **Render AI Service**: Free (with cold starts)
- **Vercel Frontend**: Free (100GB bandwidth)
- **Total**: $0/month

### Production Tier
- **MongoDB Atlas**: $9/month (M10 cluster)
- **Render Backend**: $7/month (no cold starts)
- **Render AI Service**: $7/month (no cold starts)
- **Vercel Frontend**: Free (or $20/month Pro)
- **Total**: $23-43/month

---

## 🎯 Deployment Checklist

### Pre-Deployment
- [ ] All tests passing locally
- [ ] Environment variables documented
- [ ] Database seeded with demo data
- [ ] README updated with deployment URLs
- [ ] Security review completed

### Deployment
- [ ] MongoDB Atlas configured
- [ ] Backend deployed and tested
- [ ] AI Service deployed and tested
- [ ] Frontend deployed and tested
- [ ] WebSocket connection verified
- [ ] CORS configured correctly

### Post-Deployment
- [ ] All services health checked
- [ ] Demo accounts working
- [ ] Real-time monitoring tested
- [ ] Anomaly detection verified
- [ ] Mobile responsiveness checked
- [ ] Performance benchmarked
- [ ] Monitoring setup
- [ ] Documentation updated

---

## 🔗 Useful Links

- [Render Documentation](https://render.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com)
- [Socket.io on Production](https://socket.io/docs/v4/using-multiple-nodes/)

---

## 📞 Support

For deployment issues:
1. Check service logs in dashboard
2. Review this guide
3. Check documentation links above
4. Open an issue on GitHub

---

## ✅ Deployment Complete!

Your HealthLens AI application is now live and accessible worldwide! 🎉

**Production URLs:**
- Frontend: `https://your-app.vercel.app`
- Backend: `https://your-backend.onrender.com`
- AI Service: `https://your-ai.onrender.com`

**Next Steps:**
1. Share your demo with recruiters
2. Add to your portfolio
3. Monitor performance
4. Gather user feedback
5. Plan future enhancements

---

**Happy Deploying! 🚀**
