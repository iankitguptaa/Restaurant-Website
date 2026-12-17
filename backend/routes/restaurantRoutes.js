const express = require('express');
const { mongoose } = require('../database');
const { Restaurant, FoodItem } = require('../models');

const router = express.Router();

// GET /api/restaurants
router.get('/', async (req, res, next) => {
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

    return res.json(result);
  } catch (err) {
    return next(err);
  }
});

// GET /api/restaurants/:id
router.get('/:id', async (req, res, next) => {
  try {
    const rawId = req.params.id;
    let restaurant = null;

    if (!Number.isNaN(Number(rawId))) {
      restaurant = await Restaurant.findOne({ id: Number(rawId) }).lean();
    }
    if (!restaurant && mongoose.Types.ObjectId.isValid(rawId)) {
      restaurant = await Restaurant.findById(rawId).lean();
    }

    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    const dishes = await FoodItem.find({ restaurantId: restaurant.id }).lean();
    return res.json({ ...restaurant, dishes });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
