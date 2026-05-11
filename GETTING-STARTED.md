# Getting Started with ConstructLoop

Follow these simple steps to run the ConstructLoop platform on your computer.

## ✅ System Requirements

Before starting, make sure you have:
- [ ] Windows, Mac, or Linux computer
- [ ] Internet connection
- [ ] A code editor (VS Code recommended - https://code.visualstudio.com)

## 📥 Step 1: Install Node.js

Node.js is required to run this app.

### Windows
1. Go to https://nodejs.org
2. Click the green "LTS" button
3. Run the installer
4. Click "Next" through all screens
5. Make sure "npm" is checked
6. Finish installation

### Mac
1. Go to https://nodejs.org
2. Click the green "LTS" button for Mac
3. Run the installer
4. Complete the installation

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install nodejs npm
```

### Verify Installation
Open your terminal/command prompt and type:
```bash
node --version
npm --version
```

Should show version numbers like `v18.0.0` and `9.0.0`

---

## 📁 Step 2: Extract the Application

1. **Find the downloaded `constructloop-app.zip`** file
2. **Right-click** → "Extract All" (Windows) or "Extract" (Mac)
3. **Rename folder** to `constructloop-app`
4. **Open the folder** and note its location

---

## 🚀 Step 3: Install & Run

### Option A: Using Terminal (Recommended)

**Windows:**
1. Press `Win + R`
2. Type `cmd` and press Enter
3. Type: `cd C:\Users\YourName\Desktop\constructloop-app`
   (Replace path with your actual folder location)

**Mac/Linux:**
1. Open Terminal (Command + Space, type "Terminal")
2. Type: `cd ~/Desktop/constructloop-app`
   (Or your actual folder path)

**Now in terminal, type:**
```bash
npm install
npm run dev
```

### Option B: Using VS Code (Easiest)

1. Open VS Code
2. Go to File → Open Folder
3. Select the `constructloop-app` folder
4. Press Ctrl + ` (backtick) to open terminal
5. Type:
   ```bash
   npm install
   npm run dev
   ```

---

## 🌐 Step 4: Open in Browser

After running `npm run dev`, you should see:

```
> constructloop@1.0.0 dev
> next dev

> ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

**Open your browser and go to:**
```
http://localhost:3000
```

---

## 🔑 Step 5: Login & Test

You should see the ConstructLoop login page!

### Try Different User Roles

**1. Admin (Material Reviewer)**
```
Email: admin@constructloop.ke
Password: admin123
```
- See pending materials
- Rate quality (A, B, C)
- Set final prices
- Approve or reject

**2. Contractor (Material Seller)**
```
Email: contractor@example.com
Password: pass123
```
- Upload materials
- Set prices
- Track sales
- View earnings

**3. Customer (Material Buyer)**
```
Email: customer@example.com
Password: pass123
```
- Browse marketplace
- Search materials
- Add to cart
- Checkout and pay

---

## 💡 Tips

### See Changes in Real-Time
Any changes you make to code automatically reload in the browser!

### Stop the App
Press `Ctrl + C` in the terminal

### Restart the App
```bash
npm run dev
```

### Clear Terminal
```bash
clear  (Mac/Linux)
cls    (Windows)
```

---

## 🐛 Troubleshooting

### "npm: command not found"
- Node.js didn't install properly
- Restart your computer
- Reinstall Node.js from https://nodejs.org

### Port 3000 Already in Use
```bash
# Try a different port
npm run dev -- -p 3001
```
Then visit `http://localhost:3001`

### "Cannot find module"
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
npm run dev
```

### Blank white page
- Press F12 to open developer tools
- Check Console tab for errors
- Refresh the page (Ctrl + R)

---

## 📚 Next Steps

After getting it running locally:

1. **Explore the Admin Panel**
   - Review pending materials
   - Learn the rating system

2. **Test as Contractor**
   - Upload sample materials
   - See how the approval workflow works

3. **Test as Customer**
   - Browse approved materials
   - Test shopping cart
   - Complete a test order

4. **Modify the Code**
   - Change colors in dashboard files
   - Update demo prices
   - Experiment with features

5. **Deploy to the Internet**
   - Follow instructions in `DEPLOYMENT.md`
   - Deploy to Vercel in 5 minutes
   - Share your app with others!

---

## 🎨 Project Files Explained

```
constructloop-app/
├── app/                          # Main pages
│   ├── page.js                  # Login page
│   ├── admin-dashboard/         # Admin panel
│   ├── contractor-dashboard/    # Seller panel
│   └── customer-dashboard/      # Buyer panel
├── lib/
│   └── store.js                # All app logic & data
├── package.json                # Dependencies
├── README.md                   # Full documentation
├── DEPLOYMENT.md               # How to deploy
└── Getting-Started.md         # This file
```

**Main Logic:** `lib/store.js` contains all the app's logic
**Styling:** Each dashboard has inline styling (color customization)
**Data:** Mock data in `lib/store.js` (changes reset on refresh)

---

## 🔧 Customization Ideas

### Change App Colors
Edit in each dashboard file (`app/*/page.js`):
```javascript
const colors = {
  accent: '#10b981',  // Change green to your color
};
```

### Change Demo Data
Edit `lib/store.js` to modify:
- User accounts
- Sample materials
- Prices
- Categories

### Add More Features
- New payment methods in checkout
- More material categories
- Admin statistics charts
- Email notifications

---

## 📞 Help Resources

### Official Docs
- Next.js: https://nextjs.org/docs
- React: https://react.dev
- Zustand: https://zustand-demo.vercel.app

### ConstructLoop Support
- Email: contact@constructloop.ke
- Check README.md for more info

---

## 🎉 You're All Set!

You now have a fully functional ConstructLoop platform running locally!

### Quick Commands Reference
```bash
npm install         # Install dependencies (first time)
npm run dev        # Start development server
npm run build      # Create production build
npm start          # Run production build
Ctrl + C           # Stop the server
```

### Browser Shortcuts
```
Ctrl + Shift + I   # Open developer tools
Ctrl + R           # Refresh page
F12                # Open inspector
```

---

## 🚀 Ready to Deploy?

When you're ready to share your app with the world:

1. Read `DEPLOYMENT.md`
2. Follow Vercel deployment steps
3. Your app will be live in minutes!

**Happy Building! 🏗️**
