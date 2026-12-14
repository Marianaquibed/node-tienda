const router = require('express').Router();
const products = require('../services/products');

router.get('/:id', async (req, res) => {
  const p = await products.get(+req.params.id);
  if (!p) return res.status(404).json([]);
  res.json(products.toArray(p));
});

module.exports = router;