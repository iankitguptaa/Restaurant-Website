require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB, mongoose } = require('./database');
const { User, Restaurant, FoodItem, Order } = require('./models');

const app = express();
app.use(cors());
app.use(express.json());

let seedPromise = null;

const seedDatabase = async () => {
  const rCount = await Restaurant.countDocuments();
  if (rCount === 0) {
    console.log('Seeding initial MongoDB restaurant & menu data...');

    const sampleRestaurants = [
      {
        id: 1,
        name: 'Olive & Thyme',
        cuisine: 'Mediterranean',
        rating: 4.5,
        reviewsCount: 1420,
        prepTime: '25-35 min',
        costForTwo: '₹299 for two',
        deliveryFee: '₹29',
        location: 'Connaught Place, New Delhi',
        image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
        bannerImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
        discount: '30% OFF up to ₹150',
        isFeatured: true,
        isPureVeg: false,
      },
      {
        id: 2,
        name: 'Zest Kitchen',
        cuisine: 'Healthy Food',
        rating: 4.6,
        reviewsCount: 980,
        prepTime: '20-30 min',
        costForTwo: '₹349 for two',
        deliveryFee: '₹19',
        location: 'Saket, New Delhi',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
        bannerImage: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=1200&q=80',
        discount: '20% OFF on Combos',
        isFeatured: true,
        isPureVeg: true,
      },
      {
        id: 3,
        name: 'Pizza Locale',
        cuisine: 'Italian',
        rating: 4.4,
        reviewsCount: 2150,
        prepTime: '30-40 min',
        costForTwo: '₹449 for two',
        deliveryFee: '₹39',
        location: 'Hauz Khas, New Delhi',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
        bannerImage: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=1200&q=80',
        discount: 'FLAT ₹100 OFF',
        isFeatured: true,
        isPureVeg: false,
      },
      {
        id: 4,
        name: 'Sushi Kai',
        cuisine: 'Japanese',
        rating: 4.7,
        reviewsCount: 890,
        prepTime: '25-35 min',
        costForTwo: '₹599 for two',
        deliveryFee: '₹29',
        location: 'Cyber Hub, Gurugram',
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80',
        bannerImage: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=1200&q=80',
        discount: 'FREE DELIVERY',
        isFeatured: true,
        isPureVeg: false,
      },
      {
        id: 5,
        name: 'Sweet Tooth Bakery',
        cuisine: 'Desserts, Bakery',
        rating: 4.9,
        reviewsCount: 1980,
        prepTime: '15-20 min',
        costForTwo: '₹250 for two',
        deliveryFee: '₹15',
        location: 'Khan Market, New Delhi',
        image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80',
        bannerImage: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=80',
        discount: 'BUY 1 GET 1 FREE',
        isFeatured: true,
        isPureVeg: true,
      },
    ];

    await Restaurant.insertMany(sampleRestaurants);

    const sampleDishes = [
      { id_string: 'spicy-ramen', name: 'Spicy Ramen', description: 'Slow-simmered miso chili broth with handmade noodles, soft egg, and scallions.', price: 329, category: 'Asian', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80', rating: 4.6, reviews: 412, prepTime: '20-25 min', isPopular: true, isVeg: false, restaurantId: 4 },
      { id_string: 'truffle-pizza', name: 'Truffle Pizza', description: 'Artisanal wood-fired crust with roasted mushrooms, mozzarella, and white truffle oil.', price: 399, category: 'Italian', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80', rating: 4.4, reviews: 342, prepTime: '25-30 min', isPopular: true, isVeg: true, restaurantId: 3 },
      { id_string: 'falafel-bowl', name: 'Falafel Bowl', description: 'Crispy herb falafel over warm saffron rice, creamy hummus, cucumber, and tahini.', price: 269, category: 'Mediterranean', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80', rating: 4.5, reviews: 289, prepTime: '20-25 min', isPopular: true, isVeg: true, restaurantId: 1 },
      { id_string: 'butter-chicken', name: 'Butter Chicken', description: 'Char-grilled tender chicken simmered in velvety spiced tomato-butter gravy.', price: 349, category: 'Asian', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80', rating: 4.7, reviews: 520, prepTime: '20-25 min', isPopular: true, isVeg: false, restaurantId: 2 },
      { id_string: 'pasta-primavera', name: 'Pasta Primavera', description: 'Fresh seasonal vegetables tossed with al dente spaghetti, garlic, and parmesan.', price: 299, category: 'Italian', image: 'https://images.unsplash.com/photo-1611270629569-8b357cb88da9?auto=format&fit=crop&w=600&q=80', rating: 4.3, reviews: 215, prepTime: '20-25 min', isPopular: true, isVeg: true, restaurantId: 3 },
      { id_string: 'lemon-herb-salmon', name: 'Lemon Herb Grilled Salmon', description: 'Fresh, zesty & simply unforgettable — wild salmon fillet with roasted asparagus.', price: 599, category: 'Healthy', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80', rating: 4.9, reviews: 410, prepTime: '20-25 min', isPopular: true, isVeg: false, restaurantId: 2 },
      { id_string: 'burger-classic', name: 'Classic Cheeseburger', description: 'Juicy patty with melted cheddar, crisp lettuce, vine tomato, and house sauce.', price: 219, category: 'American', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80', rating: 4.6, reviews: 256, prepTime: '15-20 min', isPopular: false, isVeg: false, restaurantId: 3 },
      { id_string: 'mexican-tacos', name: 'Loaded Street Tacos', description: 'Warm corn tortillas filled with spiced roasted veggies, avocado crema, and salsa.', price: 239, category: 'Mexican', image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=600&q=80', rating: 4.6, reviews: 198, prepTime: '15-20 min', isPopular: false, isVeg: true, restaurantId: 1 },
      { id_string: 'sushi-roll', name: 'Dragon Sushi Roll', description: 'Fresh avocado and cucumber rolled with crispy tempura and sweet glaze.', price: 449, category: 'Asian', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80', rating: 4.9, reviews: 189, prepTime: '25-30 min', isPopular: false, isVeg: false, restaurantId: 4 },
      { id_string: 'dessert-brownie', name: 'Chocolate Fudge Brownie', description: 'Warm, gooey Belgian chocolate brownie served with vanilla bean ice cream.', price: 159, category: 'Desserts', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80', rating: 4.9, reviews: 531, prepTime: '10-15 min', isPopular: false, isVeg: true, restaurantId: 5 },
      { id_string: 'salad-caesar', name: 'Mediterranean Salad', description: 'Crisp greens, feta, Kalamata olives, cherry tomatoes, and lemon oregano dressing.', price: 199, category: 'Mediterranean', image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=600&q=80', rating: 4.7, reviews: 224, prepTime: '10-15 min', isPopular: false, isVeg: true, restaurantId: 2 },
      { id_string: 'dessert-cheesecake', name: 'Berry Cheesecake', description: 'Rich, creamy cheesecake with a graham crust and fresh berry compote.', price: 219, category: 'Desserts', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80', rating: 4.8, reviews: 380, prepTime: '10-15 min', isPopular: false, isVeg: true, restaurantId: 5 },
    ];

    await FoodItem.insertMany(sampleDishes);

    const existingAdmin = await User.findOne({ email: 'admin@admin.com' });
    if (!existingAdmin) {
      await User.create({ name: 'Admin User', email: 'admin@admin.com', password: 'password', role: 'admin' });
    }
    const existingUser = await User.findOne({ email: 'user@user.com' });
    if (!existingUser) {
      await User.create({ name: 'John Doe', email: 'user@user.com', password: 'password', role: 'user' });
    }
  }
};

async function ensureDbReady() {
  await connectDB();
  if (!seedPromise) {
    seedPromise = seedDatabase().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  await seedPromise;
}

app.use('/api', async (req, res, next) => {
  if (req.path === '/health') return next();
  try {
    await ensureDbReady();
    next();
  } catch (err) {
    res.status(503).json({ error: `Database unavailable: ${err.message}` });
  }
});

app.get('/api/health', async (req, res) => {
  try {
    await connectDB();
    res.json({
      status: 'ok',
      database: 'mongodb',
      readyState: mongoose.connection.readyState,
    });
  } catch (err) {
    res.status(503).json({ status: 'error', database: 'mongodb', error: err.message });
  }
});

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const normalizedEmail = String(email || '').trim().toLowerCase();
    let user = await User.findOne({ email: normalizedEmail });
    if (user) return res.status(400).json({ error: 'User already exists' });

    user = await User.create({ name, email: normalizedEmail, password });
    res.status(201).json({
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail, password });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    res.json({
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Restaurant Routes
app.get('/api/restaurants', async (req, res) => {
  try {
    const [restaurants, dishes] = await Promise.all([
      Restaurant.find({}).sort({ id: 1 }).lean(),
      FoodItem.find({}).lean(),
    ]);

    const dishesByRestaurant = new Map();
    for (const dish of dishes) {
      const key = dish.restaurantId;
      if (!dishesByRestaurant.has(key)) dishesByRestaurant.set(key, []);
      dishesByRestaurant.get(key).push(dish);
    }

    const result = restaurants.map((r) => ({
      ...r,
      dishes: dishesByRestaurant.get(r.id) || [],
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/restaurants/:id', async (req, res) => {
  try {
    const rawId = req.params.id;
    let restaurant = null;

    if (!Number.isNaN(Number(rawId))) {
      restaurant = await Restaurant.findOne({ id: Number(rawId) }).lean();
    }
    if (!restaurant && mongoose.Types.ObjectId.isValid(rawId)) {
      restaurant = await Restaurant.findById(rawId).lean();
    }

    if (!restaurant) return res.status(404).json({ error: 'Restaurant not found' });

    const dishes = await FoodItem.find({ restaurantId: restaurant.id }).lean();
    res.json({ ...restaurant, dishes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Menu Routes
app.get('/api/menu', async (req, res) => {
  try {
    const [items, restaurants] = await Promise.all([
      FoodItem.find({}).lean(),
      Restaurant.find({}).lean(),
    ]);

    const restaurantMap = new Map(restaurants.map((r) => [r.id, r]));
    const enriched = items.map((item) => ({
      ...item,
      id: item.id_string || item._id.toString(),
      restaurant: restaurantMap.get(item.restaurantId) || null,
    }));

    res.json(enriched);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/menu', async (req, res) => {
  try {
    const item = await FoodItem.create(req.body);
    const plain = item.toObject();
    res.status(201).json({
      ...plain,
      id: plain.id_string || plain._id.toString(),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Order Routes
app.get('/api/orders', async (req, res) => {
  try {
    const { userId } = req.query;
    const filter = userId ? { userId: String(userId) } : {};
    const orders = await Order.find(filter).sort({ date: -1 }).lean();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const { userId, total, items } = req.body;
    const parsedItems = Array.isArray(items)
      ? items
      : typeof items === 'string'
      ? JSON.parse(items)
      : [];

    const order = await Order.create({
      order_id: `ORD-${Date.now()}`,
      total,
      items: parsedItems,
      userId: String(userId),
    });

    res.status(201).json(order.toObject());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;

if (!process.env.VERCEL && require.main === module) {
  ensureDbReady()
    .then(() => {
      console.log('Connected to MongoDB');
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch((err) => {
      console.error('MongoDB connection error:', err.message);
      // Start server anyway so /api/health reports status cleanly while local DB may still be starting
      app.listen(PORT, () => console.log(`Server running on port ${PORT} (waiting for MongoDB)`));
    });
}

module.exports = app;
