# ConstructLoop - Circular Construction Economy Platform

A complete web application for trading verified construction materials in Kenya. Connects contractors (sellers) with builders and artisans (buyers) through a digital marketplace with admin quality control.

## 🌟 Features

### User Roles
- **Admin**: Review materials, rate quality, set final prices
- **Contractor**: Upload materials, track sales, manage inventory
- **Customer**: Browse marketplace, add to cart, checkout and pay

### Core Functionality
- ✅ Role-based authentication (Admin, Contractor, Customer)
- ✅ Material upload system with photos and details
- ✅ Admin review & pricing approval workflow
- ✅ Marketplace with search and filtering
- ✅ Shopping cart with quantity management
- ✅ Checkout with multiple payment methods (M-Pesa, Bank Transfer)
- ✅ Order tracking and history
- ✅ Seller sales analytics
- ✅ Dark/Light mode theme toggle
- ✅ Responsive design (mobile, tablet, desktop)

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager
- Git (optional)

### Local Development

1. **Extract and navigate to the project directory**
   ```bash
   cd constructloop-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`
   - You'll see the login page

### Demo Credentials

**Admin Account**
- Email: `admin@constructloop.ke`
- Password: `admin123`

**Contractor Account #1**
- Email: `contractor@example.com`
- Password: `pass123`

**Contractor Account #2**
- Email: `builder@example.com`
- Password: `pass123`

**Customer Account**
- Email: `customer@example.com`
- Password: `pass123`

## 📱 User Workflows

### Admin Workflow
1. Login with admin credentials
2. View pending materials in dashboard
3. Review material photos and details
4. Assign quality grade (A, B, C)
5. Set final selling price
6. Approve or reject material
7. View statistics and analytics

### Contractor Workflow
1. Login with contractor credentials
2. Click "Upload New Material"
3. Enter material details:
   - Material name
   - Quantity and unit
   - Suggested price
   - Category
   - Description
4. Submit for review
5. Wait for admin approval
6. Once approved, material appears in marketplace
7. Track sales and revenue

### Customer Workflow
1. Login with customer credentials
2. Browse marketplace
3. Search or filter by category
4. View material details
5. Add items to shopping cart
6. Review cart
7. Proceed to checkout
8. Select payment method
9. Complete order
10. Confirmation with order ID

## 🏗️ Project Structure

```
constructloop-app/
├── app/
│   ├── layout.js                 # Root layout
│   ├── globals.css              # Global styles
│   ├── page.js                  # Login page
│   ├── admin-dashboard/
│   │   └── page.js             # Admin dashboard
│   ├── contractor-dashboard/
│   │   └── page.js             # Contractor dashboard
│   └── customer-dashboard/
│       └── page.js             # Customer dashboard
├── lib/
│   └── store.js                # Zustand state management
├── package.json                # Dependencies
├── next.config.js              # Next.js config
├── vercel.json                 # Vercel deployment config
├── .env.example                # Environment template
└── README.md                   # This file
```

## 🔧 Technology Stack

- **Frontend**: React 18, Next.js 14
- **State Management**: Zustand
- **Styling**: CSS-in-JS (Inline styles)
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📦 Installation & Setup

### Option 1: Deploy on Vercel (Recommended)

1. **Create GitHub Repository** (if not already done)
   ```bash
   cd constructloop-app
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/constructloop.git
   git branch -M main
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Project will auto-detect Next.js
   - Click "Deploy"
   - Your app will be live in ~1 minute

3. **Access Your App**
   - Vercel provides a live URL (e.g., `https://constructloop.vercel.app`)
   - Use demo credentials to login

### Option 2: Deploy on Other Platforms

**Netlify**
```bash
npm run build
# Deploy the .next folder
```

**Railway**
- Connect GitHub repository
- Auto-detection for Next.js
- Click deploy

**Heroku**
```bash
npm run build
npm start
```

### Option 3: Self-Hosted (VPS/Server)

1. **Install Node.js on server**
2. **Clone repository**
   ```bash
   git clone YOUR_REPO_URL
   cd constructloop-app
   ```
3. **Install and build**
   ```bash
   npm install
   npm run build
   npm start
   ```
4. **Use PM2 for persistent running**
   ```bash
   npm install -g pm2
   pm2 start "npm start" --name constructloop
   pm2 startup
   pm2 save
   ```
5. **Set up reverse proxy (Nginx)**
   ```nginx
   server {
     listen 80;
     server_name yourdomain.com;
     location / {
       proxy_pass http://localhost:3000;
     }
   }
   ```

## 🗄️ Data Structure

### Materials
```javascript
{
  id: string,
  contractorId: string,
  name: string,
  quantity: number,
  unit: string,
  uploadedPrice: number,
  images: string[],
  status: 'pending' | 'approved' | 'rejected',
  adminRating: 'A' | 'B' | 'C' | null,
  adminFinalPrice: number | null,
  description: string,
  category: string,
  uploadedAt: Date
}
```

### Orders
```javascript
{
  id: string,
  customerId: string,
  items: [
    {
      materialId: string,
      quantity: number,
      price: number,
      contractorId: string
    }
  ],
  total: number,
  paymentMethod: 'mpesa' | 'bank',
  status: 'pending' | 'completed',
  createdAt: Date
}
```

## 🔐 Security Notes

**Current State (Demo)**
- Passwords stored in plain text (for demo only)
- No real payment processing
- All data stored in browser memory (Zustand store)

**For Production**
- Implement proper backend with secure authentication
- Hash passwords with bcrypt
- Use JWT tokens for sessions
- Implement real payment gateway (M-Pesa API, Stripe)
- Add HTTPS/SSL
- Use database (PostgreSQL, MongoDB)
- Implement rate limiting
- Add input validation and sanitization
- Set up logging and monitoring

## 📊 Analytics & Monitoring

The admin dashboard displays:
- Total materials uploaded
- Pending review count
- Approved materials
- Total orders completed
- Contractor sales metrics

## 🎨 Customization

### Change Colors
Edit color values in each dashboard file:
```javascript
const colors = {
  accent: '#10b981',  // Change main green to your color
  // ... other colors
};
```

### Add More Payment Methods
In `app/customer-dashboard/page.js`, update payment methods:
```javascript
{ id: 'paypal', name: 'PayPal', icon: '💳' },
```

### Modify Material Categories
In `lib/store.js`, update category list in contractor upload form.

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000
# Kill it
kill -9 <PID>
```

### Dependencies Installation Failed
```bash
rm -rf node_modules package-lock.json
npm install
```

### Browser Shows Blank Page
- Check browser console for errors (F12)
- Clear browser cache
- Ensure JavaScript is enabled

## 📈 Future Enhancements

- Real payment gateway integration
- Email notifications
- Advanced search with filters
- Material recommendations AI
- Ratings and reviews system
- Bulk ordering discounts
- Delivery tracking
- Multi-language support
- Mobile app (React Native)
- Admin analytics dashboard
- Material certification system
- Video uploads for materials

## 📞 Support

For issues or questions:
1. Check this README
2. Review the code comments
3. Check browser console for errors
4. Verify demo credentials are correct

## 📄 License

This project is open source. Feel free to use and modify for your needs.

## 🌍 About ConstructLoop

ConstructLoop is a platform dedicated to:
- ♻️ Creating circular economy in construction
- 🏗️ Making materials affordable for builders
- 🌍 Reducing waste and carbon emissions
- 📈 Supporting contractors and artisans
- 🇰🇪 Building Kenya's sustainable future

---

**Happy building! 🚀**

For more information, contact: `contact@constructloop.ke`

Last Updated: 2024
