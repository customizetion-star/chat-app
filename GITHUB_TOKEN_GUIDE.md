# GitHub Setup & Token Instructions

## 📌 Your GitHub Information
- **Username**: customizetion-star
- **Repository**: projectel

## 🔑 How to Get Your GitHub Personal Access Token

This token is required to deploy on Render and authenticate with private repositories.

### Step-by-Step Guide

#### 1. Go to GitHub Developer Settings
- Visit: [github.com/settings/tokens](https://github.com/settings/tokens)
- OR:
  1. Click your profile picture (top-right)
  2. Click **Settings**
  3. Scroll down to **Developer settings** (left sidebar)
  4. Click **Personal access tokens**
  5. Click **Tokens (classic)**

#### 2. Generate New Token
- Click **"Generate new token"** button
- Select **"Generate new token (classic)"**

#### 3. Fill Token Information

**Token name/Note**:
```
Render Deployment Token
```

**Expiration**:
- Select: **90 days** (or custom if preferred)
- ⚠️ You'll need to regenerate after expiration

**Select Scopes** (Permissions):
Check these boxes:
- ☑️ **repo** - Full control of private repositories
  - This allows Render to access your code
- ☑️ **read:user** - Read user profile data  
- ☑️ **user:email** - Access user email addresses

*Other scopes are optional and not needed for this project*

#### 4. Generate & Copy Token
- Click **"Generate token"**
- You'll see your token (looks like): `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`
- **IMMEDIATELY COPY AND SAVE** this token
  - Use a password manager or safe note
  - You **cannot** view it again after leaving the page!
- If you lose it, delete it and generate a new one

### ⚠️ Security Best Practices

1. **Never commit** your token to Git
2. **Never share** publicly on forums, Discord, etc.
3. **Treat it like a password** - it gives access to your repositories
4. **Regenerate** if you think it's been compromised
5. **Delete unused tokens** from settings

## 🚀 Using Your Token with Render

### During Render Setup:
1. Go to [render.com](https://render.com)
2. Create new Web Service
3. When prompted to "Connect GitHub Account":
   - Click "Connect with GitHub"
   - Paste your token when asked
   - Select repository: `customizetion-star/projectel`

### If You Already Connected:
- Render securely stores your token
- You don't need to paste it again
- You can disconnect anytime in Render settings

## 🔄 Regenerating a Token

If you need a new token:

1. Go to [github.com/settings/tokens](https://github.com/settings/tokens)
2. Find your token in the list
3. Click **"Delete"** (red button)
4. Follow the "Generate New Token" steps above
5. Update in Render settings if needed

## ✅ Verify Token is Working

After connecting Render with your token:
- Your repository should appear in Render's list
- Render can access your code
- You can see deployment logs

## 📋 Checklist

- [ ] Visit [github.com/settings/tokens](https://github.com/settings/tokens)
- [ ] Generate new token (classic)
- [ ] Name it: "Render Deployment Token"
- [ ] Set expiration: 90 days
- [ ] Check scopes: `repo`, `read:user`, `user:email`
- [ ] Click "Generate token"
- [ ] **Copy the token immediately**
- [ ] Save token securely (password manager recommended)
- [ ] Use token in Render deployment setup

## 🆘 Troubleshooting Token Issues

### "Token expired" error
- Generate new token at [github.com/settings/tokens](https://github.com/settings/tokens)
- Update in Render settings

### "Repository not found" on Render
- Verify token has `repo` scope
- Check repository is public or token has access
- Regenerate token with correct permissions

### "Failed to connect account"
- Token might be invalid/expired
- Create new token following steps above
- Paste the complete token (no spaces)

## 📚 Additional Resources

- [GitHub Token Documentation](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token)
- [GitHub Security Best Practices](https://docs.github.com/en/code-security/guides)
- [Render GitHub Integration](https://render.com/docs/github)

---

## 🎯 Next Steps

1. ✅ Generate your GitHub token (save it!)
2. ✅ Push your project to GitHub (customizetion-star/projectel)
3. ✅ Follow [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) to deploy on Render

**Your token is your gateway to deploying your chat app! 🚀**
