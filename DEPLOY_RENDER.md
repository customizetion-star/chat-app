# Deployment Guide - Render.com

This guide will help you deploy your Chat App to Render.com

## Prerequisites
- GitHub account with the project repository
- Render.com account (free tier available)
- MongoDB Atlas account (free tier available)

---

## Step 1: Set Up MongoDB Atlas (Database)

1. Go to: https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new **Cluster**:
   - Choose the free tier
   - Select a region close to you
   - Click "Create Cluster"
4. Wait for cluster to deploy (5-10 minutes)
5. **Create a Database User:**
   - Click "Database Access"
   - Click "Add New User"
   - Create username: `chatappuser`
   - Create password: (use a strong password)
   - Set permissions to "Read and write to any database"
   - Click "Add User"
6. **Get Connection String:**
   - Click "Databases"
   - Click "Connect" on your cluster
   - Choose "Drivers" → "Node.js"
   - Copy the connection string (looks like: `mongodb+srv://chatappuser:PASSWORD@cluster.mongodb.net/chatapp?retryWrites=true&w=majority`)
   - Replace `<password>` with your actual password
   - Replace `<dbname>` with `chatapp`

---

## Step 2: Push Code to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit - Chat app"

# Add your GitHub repo as remote
git remote add origin https://github.com/YOUR_USERNAME/chat-app.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Step 3: Deploy on Render

### Deploy Backend:

1. Go to: https://render.com
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Fill in the details:
   - **Name:** `chat-app-backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free (or Starter if you want better performance)
   
5. Click "Create Web Service"

6. **Add Environment Variables:**
   - Click "Environment" in the settings
   - Add these variables:
     ```
     MONGODB_URI = mongodb+srv://chatappuser:YOUR_PASSWORD@cluster.mongodb.net/chatapp?retryWrites=true&w=majority
     JWT_SECRET = your_super_secret_key_12345
     NODE_ENV = production
     FRONTEND_URL = https://your-frontend-url.onrender.com
     ```
   - Note: Get your frontend URL after deploying frontend below

---

### Deploy Frontend:

1. Go to: https://render.com
2. Click "New" → "Static Site"
3. Connect your GitHub repository
4. Fill in the details:
   - **Name:** `chat-app-frontend`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `build`
   
5. Click "Create Static Site"

6. Wait for deployment to complete
7. You'll get a URL like: `https://chat-app-frontend.onrender.com`

8. **Go back to Backend** and update the `FRONTEND_URL` environment variable with your frontend URL

---

## Step 4: Configure CORS

The backend server.js already has CORS configured to accept environment variables. Make sure the `FRONTEND_URL` is set in the backend environment variables (Step 3, #6).

---

## Step 5: Test the Application

1. Open your frontend URL: `https://chat-app-frontend.onrender.com`
2. Create a new account
3. Create a chat room
4. Test the functionality

---

## Common Issues & Solutions

### Issue: "MongoError: connect ECONNREFUSED"
**Solution:** Check your MongoDB URI in environment variables. Make sure it's correct and IP is whitelisted in MongoDB Atlas.

### Issue: "Socket.IO connection failed"
**Solution:** 
- Check that `FRONTEND_URL` is set in backend environment variables
- Make sure CORS is allowing your frontend domain

### Issue: "Port already in use"
**Solution:** Render automatically assigns a port. The app uses `process.env.PORT` which Render provides.

### Issue: "Build fails"
**Solution:**
- Check build logs in Render dashboard
- Make sure all dependencies are listed in `package.json`
- Try clearing cache and redeploying

---

## Monitoring & Logs

1. Go to your service on Render.com
2. Click "Logs" to see real-time logs
3. Check for errors during deployment and runtime

---

## Updating Your App

To update your app after making changes:

```bash
git add .
git commit -m "Your changes"
git push origin main
```

Render will automatically redeploy when you push to GitHub.

---

## Production Checklist

- ✅ MongoDB Atlas configured
- ✅ Environment variables set correctly
- ✅ CORS configured for your domain
- ✅ Backend deployed and running
- ✅ Frontend deployed and running
- ✅ Socket.IO connection working
- ✅ Database migrations complete

---

## Need Help?

- Render Docs: https://render.com/docs
- MongoDB Atlas Docs: https://docs.atlas.mongodb.com
- Socket.IO Deployment: https://socket.io/docs/v4/socket-io-in-production/

---

**Your App URLs:**
- Frontend: https://chat-app-frontend.onrender.com
- Backend API: https://chat-app-backend.onrender.com
- Database: MongoDB Atlas
