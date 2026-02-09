const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Serve static files from frontend directory
app.use(express.static(path.join(__dirname, '../frontend')));

// In-memory database
let products = [
  { id: 1, name: 'Laptop', price: 50000, description: 'High performance laptop', inStock: true }
];

let orders = [];
let orderIdCounter = 1;

// Serve index.html on root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Get products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Place order
app.post('/api/orders', (req, res) => {
  const { customerId, productId, quantity, totalPrice } = req.body;

  if (!customerId || !productId || !quantity || !totalPrice) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const order = {
    orderId: orderIdCounter++,
    customerId,
    productId,
    quantity,
    totalPrice,
    status: 'pending',
    createdAt: new Date()
  };

  orders.push(order);
  res.json({ success: true, order });
});

// Get all orders (for seller)
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

// Accept order (seller)
app.put('/api/orders/:orderId/accept', (req, res) => {
  const { orderId } = req.params;
  const order = orders.find(o => o.orderId === parseInt(orderId));

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  order.status = 'accepted';
  res.json({ success: true, order });
});

// Update product stock status
app.put('/api/products/:productId/stock', (req, res) => {
  const { productId } = req.params;
  const { inStock } = req.body;

  const product = products.find(p => p.id === parseInt(productId));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  product.inStock = inStock;
  res.json({ success: true, product });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
