# VOLT Store — Full Stack E-Commerce

A complete full-stack e-commerce application with React frontend and Express/MongoDB backend.

## Tech Stack

- **Frontend**: React 18, React Router v6, Axios, Vite
- **Backend**: Node.js, Express 5, Mongoose
- **Database**: MongoDB (NoSQL)
- **Auth**: JWT + bcryptjs

## Features

- 🛍️ Browse & search products with filters + pagination
- 🛒 Persistent cart (localStorage)
- 👤 JWT auth — register, login, protected routes
- 📦 Full order flow — checkout → order confirmation → order history
- 🌱 Seed script with 12 products + demo accounts
- 📱 Responsive design
- 🎨 Bold dark editorial UI (Bebas Neue + DM Sans)

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB running locally (`mongod`) **or** a MongoDB Atlas connection string

### 1. Backend Setup
```bash
cd backend
cp .env.example .env        # edit MONGODB_URI if using Atlas
npm install
npm run seed                # seeds 12 products + demo users
npm run dev                 # starts on http://localhost:5000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev                 # starts on http://localhost:5173
```

The frontend Vite dev server proxies `/api` requests to `localhost:5000`.

## Demo Accounts

| Role  | Email                | Password   |
|-------|----------------------|------------|
| User  | user@volt.store      | user1234   |
| Admin | admin@volt.store     | admin123   |

## API Endpoints

| Method | Path                    | Auth     | Description          |
|--------|-------------------------|----------|----------------------|
| POST   | /api/auth/register      | —        | Register new user    |
| POST   | /api/auth/login         | —        | Login                |
| GET    | /api/auth/me            | User     | Get current user     |
| GET    | /api/products           | —        | List products        |
| GET    | /api/products/:id       | —        | Get single product   |
| POST   | /api/products           | Admin    | Create product       |
| PUT    | /api/products/:id       | Admin    | Update product       |
| DELETE | /api/products/:id       | Admin    | Delete product       |
| POST   | /api/orders             | User     | Place order          |
| GET    | /api/orders/my          | User     | Get my orders        |
| GET    | /api/orders/:id         | User     | Get single order     |
| GET    | /api/orders             | Admin    | All orders           |
| POST   | /api/cart/validate      | —        | Validate cart items  |

## Project Structure

```
ecomm/
├── backend/
│   ├── models/         # Mongoose schemas (Product, User, Order)
│   ├── routes/         # Express route handlers
│   ├── middleware/      # JWT auth middleware
│   ├── seed/           # DB seed script
│   └── server.js       # Express entry point
└── frontend/
    └── src/
        ├── components/  # Navbar, Footer, ProductCard
        ├── context/     # AuthContext, CartContext, ToastContext
        └── pages/       # Home, Shop, ProductDetail, Cart, Checkout, Orders, Login, Register
```

## Production Build

```bash
# Frontend build
cd frontend && npm run build

# Serve static build from backend
# Copy frontend/dist → backend/public and add static middleware:
# app.use(express.static('public'))
```
# Web-ecom
# Web-ecom
