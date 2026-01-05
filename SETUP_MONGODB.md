# MongoDB Setup Instructions for Windows

## Option 1: Using MongoDB Community Edition (Recommended)

### Download & Install:
1. Go to https://www.mongodb.com/try/download/community
2. Select Windows as the OS
3. Download the .msi installer
4. Run the installer and follow the wizard
5. Choose "Install MongoDB as a Service" (this runs MongoDB automatically)
6. MongoDB will be installed at: `C:\Program Files\MongoDB\Server\(version)`

### Start MongoDB Service:
MongoDB should start automatically. To verify:
```powershell
# Check if MongoDB service is running
Get-Service MongoDB | Select-Object Name, Status
```

### Test Connection:
```powershell
# Open PowerShell and try to connect
mongosh
# You should see the MongoDB shell prompt (>)
```

---

## Option 2: Using Docker (Alternative)

If you have Docker installed:
```powershell
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

---

## Option 3: MongoDB Atlas Cloud (Easiest for Testing)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free (512MB storage)
3. Create a cluster
4. Get your connection string (looks like: `mongodb+srv://user:pass@cluster.mongodb.net/chatapp`)
5. Update `backend/.env`:
   ```
   MONGODB_URI=your_connection_string_here
   ```

---

## Next Steps:

Once MongoDB is running:

1. **Update backend .env file:**
   ```
   MONGODB_URI=mongodb://localhost:27017/chatapp
   JWT_SECRET=my_super_secret_jwt_key_2026
   PORT=5000
   NODE_ENV=development
   ```

2. **Start the application:**
   ```
   # Terminal 1 - Backend
   cd backend
   npm start
   
   # Terminal 2 - Frontend
   cd frontend
   npm start
   ```

3. **Open browser:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

---

## Troubleshooting:

**Issue:** "MongoDB connection failed"
- **Solution:** Make sure MongoDB service is running: `Get-Service MongoDB`

**Issue:** "Address already in use"
- **Solution:** Port might be occupied. Change PORT in .env or kill the process:
  ```powershell
  netstat -ano | findstr :5000  # Find process on port 5000
  taskkill /PID <PID> /F         # Kill the process
  ```

**Issue:** Frontend npm install taking too long
- **Solution:** Use: `npm install --legacy-peer-deps`

---

**Questions?** Check the README.md for more details!
