# ShopSphere - Production-Ready MERN Stack E-Commerce Platform

![ShopSphere](https://images.unsplash.com/photo-1557821552-17105176677c?w=1200)

ShopSphere is a feature-rich, high-performance, modern E-Commerce web platform built using the **MERN Stack (MongoDB, Express.js, React.js, Node.js)**. It incorporates modern design aesthetics with **Tailwind CSS**, **Framer Motion** animations, **Redux Toolkit** state management, and a comprehensive **Admin Analytics Dashboard**.

---

## Key Features

### 🛍️ Customer Features
- **Modern Landing Page**: Hero banner slider with Framer Motion, curated category cards, featured items, trending products, and bestseller showcases.
- **Product Search & Autocomplete**: Instant search query parsing with debouncing and keyword filtering.
- **Advanced Sidebar Filters**: Filter by Category, Brand, Price Range Slider, Minimum Rating, and In-Stock availability.
- **Product Detail View**: Multi-image gallery preview with interactive hover lens zoom, stock counter, technical specs table, customer reviews breakdown, and related products grid.
- **Shopping Cart & Checkout**: Free express shipping progress bar, promo coupon code validation (`WELCOME10`, `SPHERE50`), item quantity adjusters, and subtotal/tax calculations.
- **Multi-Gateway Payment Integration**: Supports **Stripe Card Intents**, **Razorpay (UPI / Netbanking)**, and **Cash on Delivery (COD)** with automatic mock fallbacks.
- **Order Confirmation & Tracking**: Celebratory confetti feedback upon order placement, interactive step-by-step progress timeline tracker, and detailed order history log.
- **Wishlist & Matrix Comparison**: Save items to personal wishlist and compare up to 4 products side-by-side on a feature comparison matrix.
- **Dark/Light Mode**: Full theme customization persisted across sessions.

### 🛡️ Admin Dashboard Features
- **Sales Analytics**: Revenue metrics, order totals, active products counter, and real-time interactive revenue area charts via Recharts.
- **Product Management (CRUD)**: Create, edit, and delete products with file upload from device / image previews, category assignment, and stock level controls.
- **Category & Brand Management**: Full management of product categories and brand partners.
- **Order Management**: Monitor customer orders and update shipment status (*Pending*, *Processing*, *Shipped*, *Delivered*, *Cancelled*) with tracking logs.
- **Customer & User Management**: View registered user accounts and toggle admin role permissions.
- **Coupon Code System**: Create percentage or fixed discount promo codes with minimum purchase limits and expiration dates.
- **Low Stock Inventory Alerts**: Automatic warnings for products with stock count $\le 5$ with quick restock buttons.

---

## Tech Stack & Architecture

- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Redux Toolkit, React Router DOM v6, Axios, Recharts, Lucide React Icons, Canvas-Confetti.
- **Backend**: Node.js, Express.js, MongoDB Atlas (Mongoose), JWT, bcryptjs, Multer, Cloudinary, Nodemailer, CORS, Helmet, Morgan, Express Rate Limit.
- **Database**: MongoDB Atlas Cluster.

```
E-commerce/
├── client/                 # Vite + React Frontend Client
│   ├── src/
│   │   ├── components/     # Reusable UI, Home, Product & Admin components
│   │   ├── layouts/        # MainLayout & AdminLayout
│   │   ├── pages/          # Home, Shop, ProductDetail, Cart, Checkout, Admin pages
│   │   ├── redux/          # Store & Slices (auth, cart, wishlist, theme, compare)
│   │   ├── services/       # Axios API client
│   │   └── App.jsx         # React Router Routes
├── server/                 # Express.js REST API Server
│   ├── config/             # MongoDB Atlas, Cloudinary, Nodemailer config
│   ├── controllers/        # Express request handlers
│   ├── middleware/         # Auth, Admin guard, Rate limiter, Error handler
│   ├── models/             # Mongoose schemas (User, Product, Order, Coupon, etc.)
│   ├── routes/             # RESTful API route definitions
│   └── seed.js             # Seed database script for MongoDB Atlas
└── README.md
```

---

## 🚀 Quick Setup & Installation Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB Atlas Account & Database URI](https://www.mongodb.com/cloud/atlas)

### 1. Setup Backend Server & Environment
```bash
cd server
npm install
```

Your `server/.env` is configured with MongoDB Atlas:
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# MongoDB Atlas Connection String
MONGO_URI=mongodb://arjunanabimanyu2003_db_user:1234@ac-pgr3egc-shard-00-00.qokknqp.mongodb.net:27017,ac-pgr3egc-shard-00-01.qokknqp.mongodb.net:27017,ac-pgr3egc-shard-00-02.qokknqp.mongodb.net:27017/?ssl=true&replicaSet=atlas-swiwah-shard-0&authSource=admin&appName=Cluster0

JWT_SECRET=shopsphere_super_secret_jwt_key_2026_production_ready
JWT_EXPIRE=30d
```

### 2. Populate MongoDB Atlas Cluster
Run the automated seed script to populate initial categories, brands, products, coupons, and sample accounts on MongoDB Atlas:
```bash
npm run seed
```

#### Default Credentials:
- **Admin Account**: Email `admin@shopsphere.com` | Password `admin123`
- **Customer Account**: Email `john@example.com` | Password `user123`

### 3. Start Backend API Server
```bash
npm run dev
```
The API server will launch on `http://localhost:5000`. Test status at `http://localhost:5000/api/health`.

### 4. Setup & Start Frontend Client
In a new terminal window:
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 📄 License
This project is open-source under the MIT License.
