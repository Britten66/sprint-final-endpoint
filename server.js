const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Helper to read/write db.json
const dbPath = path.join(__dirname, 'db.json');

const readDB = () => {
  const data = fs.readFileSync(dbPath, 'utf-8');
  return JSON.parse(data);
};

const writeDB = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// ============ USERS ENDPOINTS ============

// GET all users
app.get('/users', (req, res) => {
  const db = readDB();
  res.json(db.users);
});

// GET user by ID
app.get('/users/:id', (req, res) => {
  const db = readDB();
  const user = db.users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

// POST create new user
app.post('/users', (req, res) => {
  const db = readDB();
  const newUser = {
    id: String(Date.now()),
    ...req.body
  };
  db.users.push(newUser);
  writeDB(db);
  res.status(201).json(newUser);
});

// PUT update user
app.put('/users/:id', (req, res) => {
  const db = readDB();
  const index = db.users.findIndex(u => u.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  db.users[index] = { ...db.users[index], ...req.body };
  writeDB(db);
  res.json(db.users[index]);
});

// PATCH update user (partial)
app.patch('/users/:id', (req, res) => {
  const db = readDB();
  const index = db.users.findIndex(u => u.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  db.users[index] = { ...db.users[index], ...req.body };
  writeDB(db);
  res.json(db.users[index]);
});

// DELETE user
app.delete('/users/:id', (req, res) => {
  const db = readDB();
  const index = db.users.findIndex(u => u.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  const deleted = db.users.splice(index, 1);
  writeDB(db);
  res.json(deleted[0]);
});

// ============ PRODUCTS ENDPOINTS ============

// GET all products
app.get('/products', (req, res) => {
  const db = readDB();
  res.json(db.products);
});

// GET product by ID
app.get('/products/:id', (req, res) => {
  const db = readDB();
  const product = db.products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

// POST create new product
app.post('/products', (req, res) => {
  const db = readDB();
  const newProduct = {
    id: String(Date.now()),
    ...req.body
  };
  db.products.push(newProduct);
  writeDB(db);
  res.status(201).json(newProduct);
});

// PUT update product
app.put('/products/:id', (req, res) => {
  const db = readDB();
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  db.products[index] = { ...db.products[index], ...req.body };
  writeDB(db);
  res.json(db.products[index]);
});

// DELETE product
app.delete('/products/:id', (req, res) => {
  const db = readDB();
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  const deleted = db.products.splice(index, 1);
  writeDB(db);
  res.json(deleted[0]);
});

// ============ FEATURED GAMES ENDPOINTS ============

// GET all featured games
app.get('/featuredGames', (req, res) => {
  const db = readDB();
  res.json(db.featuredGames);
});

// GET featured game by ID
app.get('/featuredGames/:id', (req, res) => {
  const db = readDB();
  const game = db.featuredGames.find(g => g.id === req.params.id);
  if (!game) {
    return res.status(404).json({ error: 'Featured game not found' });
  }
  res.json(game);
});

// ============ HEALTH CHECK ============
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Game Store API is running',
    endpoints: {
      users: '/users',
      products: '/products',
      featuredGames: '/featuredGames'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
