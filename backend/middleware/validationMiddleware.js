/**
 * Request body validation middlewares for auth, menu, and order routes.
 */
function validateAuthPayload(requireName = false) {
  return (req, res, next) => {
    const { name, email, password } = req.body || {};
    if (requireName && (!name || !String(name).trim())) {
      return res.status(400).json({ error: 'Name is required' });
    }
    if (!email || !String(email).trim()) {
      return res.status(400).json({ error: 'Email is required' });
    }
    if (!password || !String(password)) {
      return res.status(400).json({ error: 'Password is required' });
    }
    return next();
  };
}

function validateMenuPayload(req, res, next) {
  const { name, price } = req.body || {};
  if (!name || !String(name).trim()) {
    return res.status(400).json({ error: 'Dish name is required' });
  }
  const numericPrice = Number(price);
  if (Number.isNaN(numericPrice) || numericPrice < 0) {
    return res.status(400).json({ error: 'Valid non-negative price is required' });
  }
  return next();
}

function validateOrderPayload(req, res, next) {
  const { userId, total, items } = req.body || {};
  if (!userId) {
    return res.status(400).json({ error: 'User ID is required' });
  }
  const parsedItems = Array.isArray(items)
    ? items
    : typeof items === 'string'
    ? (() => {
        try {
          return JSON.parse(items);
        } catch {
          return [];
        }
      })()
    : [];

  if (!Array.isArray(parsedItems) || parsedItems.length === 0) {
    return res.status(400).json({ error: 'Order must contain at least one item' });
  }
  if (Number.isNaN(Number(total)) || Number(total) < 0) {
    return res.status(400).json({ error: 'Valid order total is required' });
  }
  req.parsedOrderItems = parsedItems;
  return next();
}

module.exports = {
  validateAuthPayload,
  validateMenuPayload,
  validateOrderPayload,
};
