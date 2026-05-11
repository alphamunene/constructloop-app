# ConstructLoop - Architecture & File Structure

Complete guide to understanding the project structure and how everything works together.

## 📂 Project Structure

```
constructloop-app/
│
├── 📄 package.json                 # Dependencies and scripts
├── 📄 next.config.js              # Next.js configuration
├── 📄 vercel.json                 # Vercel deployment config
├── 📄 .gitignore                  # Git ignore rules
├── 📄 .env.example                # Environment variables template
│
├── 📁 app/                         # Next.js App Router
│   │
│   ├── 📄 layout.js               # Root layout wrapper
│   ├── 📄 globals.css             # Global CSS styles
│   ├── 📄 page.js                 # LOGIN PAGE
│   │
│   ├── 📁 admin-dashboard/
│   │   └── 📄 page.js             # ADMIN DASHBOARD
│   │                              # - Review pending materials
│   │                              # - Rate quality (A/B/C)
│   │                              # - Set final prices
│   │                              # - Approve/reject materials
│   │
│   ├── 📁 contractor-dashboard/
│   │   └── 📄 page.js             # CONTRACTOR DASHBOARD
│   │                              # - Upload materials
│   │                              # - Track sales
│   │                              # - View revenue
│   │                              # - Manage listings
│   │
│   ├── 📁 customer-dashboard/
│   │   └── 📄 page.js             # CUSTOMER DASHBOARD
│   │                              # - Browse marketplace
│   │                              # - Search & filter
│   │                              # - Shopping cart
│   │                              # - Checkout & payment
│   │
│   └── 📁 api/                    # API routes (future)
│       └── 📄 README.js           # API documentation
│
├── 📁 lib/                         # Shared libraries
│   └── 📄 store.js                # STATE MANAGEMENT (ZUSTAND)
│                                  # - User authentication
│                                  # - Material management
│                                  # - Shopping cart logic
│                                  # - Order management
│                                  # - Mock database
│
├── 📄 README.md                   # Full documentation
├── 📄 DEPLOYMENT.md               # Deployment guide
└── 📄 GETTING-STARTED.md          # Quick start guide
```

---

## 🔄 Data Flow Architecture

```
┌─────────────────────────────────────────────────────┐
│                   LOGIN PAGE                         │
│              (app/page.js)                           │
│  - Email & password form                            │
│  - Demo credentials button                          │
│  - Dark/Light mode toggle                           │
└──────────────────┬──────────────────────────────────┘
                   │
                   ↓ (login success)
        ┌──────────┴──────────┬──────────────┐
        │                     │              │
        ↓                     ↓              ↓
    ┌─────────┐         ┌──────────┐   ┌──────────┐
    │  ADMIN  │         │CONTRACTOR│   │ CUSTOMER │
    │DASHBOARD│         │DASHBOARD │   │DASHBOARD │
    └────┬────┘         └────┬─────┘   └────┬─────┘
         │                   │              │
    Review & Rate      Upload Material    Browse &
    Materials         Set Price           Buy
         │                   │              │
         ├─────────┬─────────┤              │
         │         │         │              │
         ↓         ↓         ↓              │
        ZUSTAND STATE MANAGEMENT            │
        ├─ Users (auth)                    │
        ├─ Materials (mock DB)             │
        ├─ Orders (cart & checkout)        │
        ├─ Ratings & Prices                │
        └─ Shopping Logic ◄────────────────┘
```

---

## 🗄️ State Management (lib/store.js)

### Core Data Structures

```javascript
// 1. USER DATABASE
users: [
  { id, email, password, role, name }
  // Roles: 'admin', 'contractor', 'customer'
]

// 2. MATERIALS DATABASE
materials: [
  {
    id,
    contractorId,        // Who uploaded it
    name,
    quantity,
    unit,
    uploadedPrice,       // Contractor's price
    adminFinalPrice,     // Admin's approved price
    adminRating,         // A, B, or C
    status,              // 'pending', 'approved', 'rejected'
    description,
    category,
    uploadedAt
  }
]

// 3. ORDERS DATABASE
orders: [
  {
    id,
    customerId,
    items: [
      { materialId, quantity, price, contractorId }
    ],
    total,
    paymentMethod,  // 'mpesa' or 'bank'
    status,         // 'completed'
    createdAt
  }
]

// 4. SHOPPING CART (in memory)
cartItems: [
  { ...material, quantity, cartItemId }
]

// 5. AUTH STATE
currentUser: { id, email, role, name }
isAuthenticated: boolean
```

---

## 🔐 Authentication Flow

```
1. USER ENTERS CREDENTIALS
   └─ email & password

2. VALIDATE AGAINST DATABASE
   └─ Check if user exists in mockDatabase.users

3. IF VALID
   ├─ Remove password from response
   ├─ Set currentUser in state
   ├─ Set isAuthenticated = true
   └─ Store in localStorage

4. REDIRECT TO DASHBOARD
   ├─ Admin → /admin-dashboard
   ├─ Contractor → /contractor-dashboard
   └─ Customer → /customer-dashboard

5. ON PAGE LOAD
   ├─ Check if currentUser exists
   ├─ Check if role matches dashboard
   └─ Redirect to login if not authorized

6. LOGOUT
   ├─ Clear currentUser
   ├─ Clear isAuthenticated
   ├─ Clear cartItems
   └─ Redirect to login
```

---

## 📤 Material Upload Workflow

```
CONTRACTOR UPLOADS

1. Click "Upload New Material"
   └─ Form modal opens

2. Fill Material Details
   ├─ Name (required)
   ├─ Quantity (required)
   ├─ Unit (tonnes, m², bags, etc)
   ├─ Price (required)
   ├─ Category (tiles, timber, metal, etc)
   └─ Description

3. Submit Form
   └─ uploadMaterial(data)

4. STATE UPDATE
   ├─ Create new material object
   ├─ Set status = 'pending'
   ├─ Set contractorId = currentUser.id
   ├─ Set uploadedAt = now
   └─ Add to mockDatabase.materials

5. ADMIN REVIEWS
   ├─ Admin sees in "Pending" tab
   ├─ Admin clicks "Review & Rate"
   ├─ Admin selects Grade (A/B/C)
   ├─ Admin enters Final Price
   └─ Admin clicks "Approve" or "Reject"

6. STATE UPDATE
   ├─ Material status = 'approved' or 'rejected'
   ├─ adminRating = selected grade
   ├─ adminFinalPrice = entered price
   └─ Material saved

7. IF APPROVED
   └─ Material appears in Customer marketplace

8. CONTRACTOR SEES
   └─ Material status changed to "Approved"
   └─ Their price vs Admin's price
   └─ Can track sales
```

---

## 🛒 Shopping & Checkout Flow

```
CUSTOMER SHOPPING

1. BROWSE MARKETPLACE
   ├─ See all approved materials
   ├─ Search by name
   ├─ Filter by category
   └─ View price, quantity, grade

2. ADD TO CART
   ├─ Click "Add to Cart"
   ├─ addToCart(materialId)
   ├─ Check if material already in cart
   ├─ If new: add with quantity = 1
   └─ If exists: increment quantity

3. MANAGE CART
   ├─ View all items in sidebar
   ├─ Adjust quantity (+/-)
   ├─ Remove items
   ├─ See real-time total
   └─ Cart persisted in localStorage

4. CHECKOUT
   ├─ Click "Proceed to Checkout"
   ├─ Modal opens with order summary
   ├─ Show item breakdown
   ├─ Show total amount

5. SELECT PAYMENT METHOD
   ├─ M-Pesa (mobile money)
   └─ Bank Transfer

6. CREATE ORDER
   ├─ createOrder(paymentMethod)
   ├─ Create order object with:
   │  ├─ Items (materialId, qty, price)
   │  ├─ Total amount
   │  ├─ Payment method
   │  └─ Status = 'completed'
   ├─ Add to mockDatabase.orders
   └─ Clear shopping cart

7. ORDER CONFIRMATION
   ├─ Show order ID
   ├─ Show amount
   ├─ Show payment method
   └─ Option to continue shopping

8. CONTRACTOR SEES SALE
   ├─ Order appears in "Recent Sales"
   ├─ Shows order ID and amount
   ├─ Shows items sold
   ├─ Revenue tracking updated
   └─ Contributes to total earnings
```

---

## 🎨 UI Components

### Shared Elements Across All Dashboards

```
┌─────────────────────────────────────────┐
│              HEADER                      │
├──────────────────┬──────────────────────┤
│ Logo + Title     │ User | Theme | Logout│
└──────────────────┴──────────────────────┘
         │
         ├─ Theme Toggle (Dark/Light)
         ├─ Current user name display
         ├─ Logout button
         └─ Responsive design

┌─────────────────────────────────────────┐
│           MAIN CONTENT                   │
├─────────────────────────────────────────┤
│ Dashboard-specific layout               │
│ (Admin/Contractor/Customer)             │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│           MODALS/SIDEBARS                │
├─────────────────────────────────────────┤
│ Fixed position overlays                 │
│ (Cart, Checkout, Upload, Review)        │
└─────────────────────────────────────────┘
```

---

## 🎯 Key Functions in store.js

```javascript
// AUTHENTICATION
login(email, password) → { success, user, error }
logout() → void

// MATERIAL MANAGEMENT
getMaterials() → Material[]
getMaterialsByStatus(status) → Material[]
getContractorMaterials(id) → Material[]
uploadMaterial(data) → Material
rateMaterial(id, rating, price, approved) → Material

// SHOPPING
addToCart(materialId) → void
removeFromCart(materialId) → void
updateCartQuantity(materialId, qty) → void
getCartTotal() → number

// ORDERS
createOrder(paymentMethod) → Order
getCustomerOrders(id) → Order[]
getContractorSales(id) → Order[]

// ANALYTICS
getStats() → {
  totalMaterials,
  pendingMaterials,
  approvedMaterials,
  totalOrders,
  totalRevenue,
  activeMaterials
}
```

---

## 🌐 Deployment Architecture

```
LOCAL DEVELOPMENT
├─ Node.js + npm
├─ Next.js dev server (localhost:3000)
├─ Zustand state (in-memory)
└─ No database needed

         ↓ npm run build

PRODUCTION (VERCEL)
├─ Vercel Edge Network
├─ Next.js optimized build
├─ Automatic deployment from GitHub
├─ HTTPS/SSL included
├─ CDN for static files
└─ Serverless functions ready
```

---

## 🔒 Security Considerations

### Current State (Demo)
```
⚠️ NOT PRODUCTION-READY:
├─ Passwords in plain text
├─ No JWT tokens
├─ No rate limiting
├─ No input validation
├─ Data in memory (resets)
└─ No database encryption
```

### For Production
```
✅ REQUIRED:
├─ Bcrypt password hashing
├─ JWT authentication tokens
├─ HTTPS/SSL encryption
├─ Database (PostgreSQL/MongoDB)
├─ Input validation & sanitization
├─ Rate limiting
├─ CORS configuration
├─ API key management
├─ Logging & monitoring
└─ Regular security audits
```

---

## 📊 Scale Plan

### Phase 1: Current (Demo)
- In-memory state
- Demo data only
- Single server

### Phase 2: Add Backend
- PostgreSQL database
- Express/Node API
- JWT authentication
- Email notifications

### Phase 3: Production
- Redis caching
- Database optimization
- File storage (S3)
- Payment gateway integration
- Analytics platform

### Phase 4: Scale
- Microservices
- Message queues
- Multi-region deployment
- Machine learning (recommendations)

---

## 🧪 Testing the Application

### Manual Testing Checklist

```
□ LOGIN
  □ Valid credentials work
  □ Invalid credentials fail
  □ Each role redirects correctly

□ ADMIN FLOW
  □ See pending materials
  □ Rate and approve materials
  □ See updated statistics
  □ Material appears in marketplace

□ CONTRACTOR FLOW
  □ Upload new material
  □ Form validation works
  □ Material shows as pending
  □ When approved, status updates
  □ Sales appear in dashboard

□ CUSTOMER FLOW
  □ Browse marketplace
  □ Search materials
  □ Filter by category
  □ Add to cart
  □ Adjust quantities
  □ Checkout process
  □ Order confirmation
  □ Contractor sees sale
```

---

## 🚀 Performance Metrics

```
Target Performance:
├─ Page Load: < 2 seconds
├─ Form Submit: < 500ms
├─ Search: < 200ms
├─ Mobile: Responsive at all sizes
└─ Browser Support: Chrome, Firefox, Safari, Edge
```

---

## 📚 Code Quality

```
Best Practices Implemented:
├─ React hooks (useState, useEffect)
├─ Custom hooks (useStore)
├─ Component composition
├─ Consistent naming conventions
├─ Comments for complex logic
├─ Error handling
├─ Loading states
└─ Responsive CSS
```

---

## 🎓 Learning Resources

After reviewing this architecture:

1. **React Fundamentals**
   - https://react.dev

2. **Next.js App Router**
   - https://nextjs.org/docs/app

3. **Zustand State Management**
   - https://zustand-demo.vercel.app

4. **Web Development Best Practices**
   - MDN Web Docs
   - CSS Tricks

---

## 📞 Architecture Questions?

Refer to:
1. This document (architecture.md)
2. Code comments in files
3. README.md for features
4. DEPLOYMENT.md for deployment

---

**Now you understand how ConstructLoop works! Happy coding! 🚀**
