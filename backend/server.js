const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 9090;

app.use(cors());
app.use(express.json());

// ============================================
// DATOS DE PRUEBA (en memoria)
// ============================================
let products = [
  {
    id: '1',
    name: 'Maca Andina en Polvo',
    description: 'Energizante natural, 250g, origen Junín',
    price: 35.90,
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400',
    category: 'superfoods',
    stock: 20,
    rating: 4.7,
    benefits: ['Energía', 'Fertilidad', 'Resistencia física'],
  },
  {
    id: '2',
    name: 'Aceite de Sacha Inchi',
    description: 'Rico en Omega 3, 250ml',
    price: 42.50,
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400',
    category: 'aceites',
    stock: 15,
    rating: 4.5,
    benefits: ['Omega 3', 'Antiinflamatorio', 'Piel saludable'],
  },
  {
    id: '3',
    name: 'Cápsulas de Uña de Gato',
    description: '60 cápsulas, 500mg c/u',
    price: 28.00,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400',
    category: 'capsulas',
    stock: 30,
    rating: 4.6,
    benefits: ['Sistema inmune', 'Antiinflamatorio'],
  },
  {
    id: '4',
    name: 'Infusión de Manzanilla y Anís',
    description: 'Caja x 25 sobres',
    price: 12.90,
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=400',
    category: 'infusiones',
    stock: 50,
    rating: 4.3,
    benefits: ['Digestión', 'Relajación'],
  },
  {
    id: '5',
    name: 'Miel de Abeja Pura',
    description: 'Envase 500g, origen selva central',
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400',
    category: 'miel',
    stock: 25,
    rating: 4.8,
    benefits: ['Antibacterial', 'Energía natural'],
  },
  {
    id: '6',
    name: 'Spirulina en Polvo',
    description: 'Superalimento, 200g',
    price: 38.00,
    image: 'https://images.unsplash.com/photo-1622484212385-bcc5c1df2952?w=400',
    category: 'superfoods',
    stock: 0,
    rating: 4.4,
    benefits: ['Proteína vegetal', 'Desintoxicante'],
  },
];

let orders = [];
let orderIdCounter = 1;

let users = [
  { id: '1', name: 'Usuario Demo', email: 'demo@naturapp.com', password: '123456' },
];

// ============================================
// ENDPOINTS: PRODUCTOS
// ============================================

// GET /api/products  -> lista todos, opcionalmente filtrados por categoría
app.get('/api/products', (req, res) => {
  const { category } = req.query;
  if (category) {
    const filtered = products.filter(p => p.category === category);
    return res.json(filtered);
  }
  res.json(products);
});

// GET /api/products/search?q=texto
app.get('/api/products/search', (req, res) => {
  const { q } = req.query;
  if (!q) return res.json([]);
  const term = q.toLowerCase();
  const results = products.filter(p =>
    p.name.toLowerCase().includes(term) ||
    p.description.toLowerCase().includes(term)
  );
  res.json(results);
});

// GET /api/products/:id
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Producto no encontrado' });
  }
  res.json(product);
});

// ============================================
// ENDPOINTS: CATEGORÍAS
// ============================================
app.get('/api/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json(categories);
});

// ============================================
// ENDPOINTS: PEDIDOS
// ============================================

// POST /api/orders -> crear pedido
app.post('/api/orders', (req, res) => {
  const { items, total, address } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'El pedido no tiene items' });
  }

  const newOrder = {
    id: orderIdCounter++,
    items,
    total,
    address,
    status: 'pendiente',
    date: new Date().toISOString(),
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});

// GET /api/orders -> historial
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

// GET /api/orders/:id
app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === Number(req.params.id));
  if (!order) {
    return res.status(404).json({ message: 'Pedido no encontrado' });
  }
  res.json(order);
});

// ============================================
// ENDPOINTS: AUTENTICACIÓN (simplificada)
// ============================================
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Credenciales inválidas' });
  }

  // Token simulado (en un proyecto real usarías JWT)
  const token = `fake-token-${user.id}-${Date.now()}`;

  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email },
  });
});

// ============================================
// RUTA DE PRUEBA
// ============================================
app.get('/', (req, res) => {
  res.json({ message: 'NaturApp Backend funcionando correctamente 🌿' });
});

// ============================================
// INICIAR SERVIDOR
// ============================================
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Servidor corriendo en http://0.0.0.0:${PORT}`);
  console.log(`   Prueba local: http://localhost:${PORT}`);
});