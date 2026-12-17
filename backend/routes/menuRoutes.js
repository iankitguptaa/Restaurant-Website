const express = require('express');
const { FoodItem, Restaurant } = require('../models');
const { validateMenuPayload } = require('../middleware/validationMiddleware');

const router = express.Router();

// GET /api/menu
router.get('/', async (req, res, next) => {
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

    return res.json(enriched);
  } catch (err) {
    return next(err);
  }
});

// POST /api/menu
router.post('/', validateMenuPayload, async (req, res, next) => {
  try {
    const item = await FoodItem.create(req.body);
    const plain = item.toObject();
    return res.status(201).json({
      ...plain,
      id: plain.id_string || plain._id.toString(),
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
