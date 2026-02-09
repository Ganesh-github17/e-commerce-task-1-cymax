# E-Commerce Application

## Setup Instructions

### 1. Install Dependencies (Backend)

```bash
cd backend
npm install
```

### 2. Start Backend Server

```bash
npm start
```

The backend will run on `http://localhost:3000`

### 3. Open Frontend

Open `frontend/index.html` in your browser

## Features

### Home Page
- Two buttons: Customer and Seller

### Customer Page
- View available products
- Add quantity to cart
- Place order (sends to backend)
- See order confirmation with Order ID

### Seller Page
- View all pending orders
- Accept orders
- See order status change

## API Endpoints

- `GET /api/products` - Get all products
- `POST /api/orders` - Create a new order
- `GET /api/orders` - Get all orders
- `PUT /api/orders/:orderId/accept` - Accept an order

## File Structure

```
cyma/
├── backend/
│   ├── package.json
│   └── server.js
└── frontend/
    └── index.html
```
