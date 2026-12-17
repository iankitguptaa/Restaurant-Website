const express = require('express');
const { User } = require('../models');
const { validateAuthPayload } = require('../middleware/validationMiddleware');

const router = express.Router();

// POST /api/auth/register
router.post('/register', validateAuthPayload(true), async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const normalizedEmail = String(email).trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const user = await User.create({ name, email: normalizedEmail, password });
    return res.status(201).json({
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (err) {
    return next(err);
  }
});

// POST /api/auth/login
router.post('/login', validateAuthPayload(false), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail, password });
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    return res.json({
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
