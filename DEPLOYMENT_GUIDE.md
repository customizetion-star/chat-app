# Deployment Guide - Chat App on Render

This guide will walk you through deploying the chat app to Render with your GitHub repository.

## Prerequisites

1. **GitHub Account** - Already have one with username `customizetion-star`
2. **Render Account** - Sign up at [render.com](https://render.com)
3. **GitHub Repository** - Push your code to: `https://github.com/customizetion-star/projectel`

## Step 1: Get Your GitHub Personal Access Token

Your GitHub token is required to connect Render to your private repositories.

### How to Generate Token:

1. Go to [GitHub Settings → Developer settings](https://github.com/settings/tokens)
   - OR click your profile → Settings → Developer settings → Personal access tokens

2. Click **"Generate new token"** (classic)

3. Fill in the form:
   - **Note/Name**: "Render Deployment Token"
   - **Expiration**: 90 days (or choose custom)

4. Select Scopes:
   - ☑️ `repo` - Full control of private repositories
   - ☑️ `read:user` - Read user profile data
   - ☑️ `user:email` - Access user email

5. Click **"Generate token"**

6. **COPY THE TOKEN** (you won't see it again!)
   - Save it somewhere safe: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

⚠️ **IMPORTANT**: Keep this token secret! Don't share it publicly.

## Step 2: Push Your Code to GitHub

```bash
# Initialize git (if not already done)
git init

# Add remote
git remote add origin https://github.com/customizetion-star/projectel.git

# Add all files
git add .

# Commit
git commit -m "Initial chat app commit"

# Push to GitHub
git push -u origin main
```

## Step 3: Deploy Backend to Render

### Option A: Manual Web Service Creation

1. Go to [render.com](https://render.com) and sign up/login

2. Click **"New +"** → **"Web Service"**

3. **Connect Your Repository**:
   - Click "Connect account" if needed
   - Paste your GitHub token when prompted
   - Select repository: `customizetion-star/projectel`
   - Click "Connect"

4. **Configure Service**:
   - **Name**: `chat-app-backend`
   - **Root Directory**: `backend` (important!)
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Plan**: Free (or Starter)

5. **Add Environment Variables**:
   - Click "Add Environment Variable"
   - Add these one by one:

   ```
   KEY: PORT
   VALUE: 5000

   KEY: NODE_ENV
   VALUE: production

   KEY: JWT_SECRET
   VALUE: your-super-secret-key-change-this

   KEY: MONGODB_URI
   VALUE: mongodb://localhost:27017/chat-app
   (Or use MongoDB Atlas if you have it)

   KEY: FRONTEND_URL
   VALUE: (leave blank for now, update later)
   ```

6. Click **"Create Web Service"**

⏳ Render will start building your backend. This takes 2-5 minutes.

Once deployed, you'll get a URL like: `https://chat-app-backend.onrender.com`

## Step 4: Deploy Frontend to Render

1. Click **"New +"** → **"Static Site"**

2. **Connect Your Repository**:
   - Select repository: `customizetion-star/projectel`

3. **Configure Service**:
   - **Name**: `chat-app-frontend`
   - **Root Directory**: `frontend` (important!)
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`

4. Click **"Create Static Site"**

⏳ Render will build your frontend. This takes 3-5 minutes.

Once deployed, you'll get a URL like: `https://chat-app-frontend.onrender.com`

## Step 5: Update Environment Variables

After both services are deployed:

1. Go back to your backend service settings in Render

2. Find "Environment" section

3. Update `FRONTEND_URL`:
   ```
   KEY: FRONTEND_URL
   VALUE: https://chat-app-frontend.onrender.com
   ```

4. Update your frontend `.env` (you need to redeploy):
   - In `frontend` folder, create or update `.env`:
   ```
   REACT_APP_API_URL=https://chat-app-backend.onrender.com
   ```

5. **Push the changes**:
   ```bash
   git add .
   git commit -m "Update API URL for production"
   git push origin main
   ```

6. Render will automatically redeploy when it detects the changes on GitHub

## Step 6: Verify Deployment

1. Open your frontend URL: `https://chat-app-frontend.onrender.com`
2. You should see the login page
3. Create an account and test:
   - Creating a room
   - Sending messages
   - (Voice/video requires additional setup - see below)

## Optional: MongoDB Atlas Setup

For a proper database (instead of in-memory):

1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/chat-app`
5. Update `MONGODB_URI` in Render backend settings

## Optional: WebRTC & HTTPS

For video/voice calls to work fully:
- WebRTC works best over HTTPS (✅ Render provides this)
- Browsers require secure context for camera/microphone

## Troubleshooting

### "Build failed" error
- Check Root Directory is correct (`backend` or `frontend`)
- Verify `package.json` exists
- Check for syntax errors: `npm install && npm start`

### "Cannot connect to backend"
- Ensure backend service is running (check Render dashboard)
- Verify `FRONTEND_URL` in backend environment variables
- Check CORS settings in backend

### "GitHub token not working"
- Generate a new personal access token
- Ensure it has `repo` scope selected
- Paste the full token (no truncation)

### "Port already in use"
- Render automatically assigns `PORT`, don't hardcode it
- Always use `process.env.PORT`

## Monitoring Deployment

In Render dashboard:
- **Dashboard** - View all your services
- **Logs** - See real-time server logs
- **Metrics** - Monitor CPU, memory, bandwidth
- **Settings** - Update environment variables anytime

When you update environment variables, services auto-redeploy.

## Auto-Deploy from GitHub

Render automatically deploys when you push to GitHub:
1. Make changes locally
2. `git add .` and `git commit -m "message"`
3. `git push origin main`
4. Render detects the push
5. Automatic rebuild and deployment starts

## Next Steps

1. Set up MongoDB Atlas for persistent storage
2. Add email verification for sign-up
3. Implement JWT token refresh
4. Add user profiles and avatars
5. Enhance WebRTC connectivity with TURN servers

## Useful Links

- [Render Documentation](https://render.com/docs)
- [Socket.IO Deployment](https://socket.io/docs/v4/deployment/)
- [WebRTC Best Practices](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API)

---

**Congratulations!** Your chat app is now live on the internet! 🚀
