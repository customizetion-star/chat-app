# Render Deployment Checklist

## Pre-Deployment Steps

- [ ] Create GitHub account
- [ ] Create MongoDB Atlas account (free tier)
- [ ] Create Render.com account (free tier)
- [ ] Test app locally (backend and frontend running)

---

## Database Setup (MongoDB Atlas)

- [ ] Sign in to MongoDB Atlas
- [ ] Create a free cluster
- [ ] Create database user (chatappuser)
- [ ] Get connection string with password
- [ ] Whitelist your IP (or allow all IPs for development)
- [ ] Connection string format: `mongodb+srv://chatappuser:PASSWORD@cluster.mongodb.net/chatapp?retryWrites=true&w=majority`

---

## Git Setup

- [ ] Initialize git: `git init`
- [ ] Create GitHub repository
- [ ] Add origin: `git remote add origin https://github.com/YOUR_USERNAME/chat-app`
- [ ] Push code: `git push -u origin main`

---

## Backend Deployment (Render)

- [ ] Go to render.com and sign in
- [ ] Click "New" → "Web Service"
- [ ] Connect GitHub repo
- [ ] Set Name: `chat-app-backend`
- [ ] Set Environment: `Node`
- [ ] Set Build Command: `npm install`
- [ ] Set Start Command: `npm start`
- [ ] Create Web Service
- [ ] Wait for deployment (2-5 minutes)
- [ ] Get Backend URL: `https://chat-app-backend.onrender.com`
- [ ] Set Environment Variables:
  - `MONGODB_URI`: Your MongoDB connection string
  - `JWT_SECRET`: A strong random key
  - `NODE_ENV`: `production`
  - `FRONTEND_URL`: (Add after frontend deployment)

---

## Frontend Deployment (Render)

- [ ] Click "New" → "Static Site"
- [ ] Connect GitHub repo
- [ ] Set Name: `chat-app-frontend`
- [ ] Set Root Directory: `frontend`
- [ ] Set Build Command: `npm install && npm run build`
- [ ] Set Publish Directory: `build`
- [ ] Create Static Site
- [ ] Wait for deployment (2-5 minutes)
- [ ] Get Frontend URL: `https://chat-app-frontend.onrender.com`

---

## Post-Deployment Configuration

- [ ] Go back to Backend service on Render
- [ ] Add Environment Variable: `FRONTEND_URL` = Your frontend URL
- [ ] Service should redeploy automatically

---

## Testing

- [ ] Open Frontend URL in browser
- [ ] Create new account (sign up)
- [ ] Login
- [ ] Create a chat room
- [ ] Send messages in the room
- [ ] Open in another browser/incognito window and test multi-user

---

## Monitoring

- [ ] Check Backend logs on Render (should show "MongoDB connected")
- [ ] Check for any CORS errors in browser console
- [ ] Monitor for WebSocket connection errors

---

## Troubleshooting

If deployment fails:
1. Check the build logs on Render dashboard
2. Verify all environment variables are set
3. Check MongoDB connection string is correct
4. Make sure .gitignore includes `node_modules` and `.env`

If app doesn't work after deployment:
1. Check browser console for errors
2. Check Render backend logs
3. Verify MongoDB URI is accessible
4. Check FRONTEND_URL matches your frontend domain

---

## Live Status

- Backend: _________________________________________ (add URL)
- Frontend: _________________________________________ (add URL)
- MongoDB: _________________________________________ (add cluster info)

---

**Deployment Date:** ________________
**Status:** [ ] In Progress [ ] Deployed [ ] Testing [ ] Live

---

For detailed steps, see: `DEPLOY_RENDER.md`
