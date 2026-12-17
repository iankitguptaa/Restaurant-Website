const express = require('express');
const { Order } = require('../models');
const { validateOrderPayload } = require('../middleware/validationMiddleware');

const router = express.Router();

// GET /api/orders
router.get('/', async (req, res, next) => {
  try {
    const { userId } = req.query;
    const filter = userId ? { userId: String(userId) } : {};
    const orders = await Order.find(filter).sort({ date: -1 }).lean();
    return res.json(orders);
  } catch (err) {
    return next(err);
  }
});

// POST /api/orders
router.post('/', validateOrderPayload, async (req, res, next) => {
  try {
    const { userId, total } = req.body;
    const order = await Order.create({
      order_id: `ORD-${Date.now()}`,
      total,
      items: req.parsedOrderItems,
      userId: String(userId),
    });

    return res.status(201).json(order.toObject());
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
