const router = require('express').Router();
const page = require('../helpers/page');
const products = require('../services/products');
const cart = require('../services/cart');

router.get('/', async (req, res) => {
  const found = await Promise.all(Object.keys(cart.get(req)).map(id => products.get(+id)));
  const items = found.filter(Boolean).map(p => cart.item(req, p));
  const totalCart = items.reduce((t, i) => t + i.quantity * i.price, 0);
  await page(res, 'app_cart', 'cart/index', 'Cart', { items, totalCart });
});

router.patch('/products/update', async (req, res) => {
  const id = +req.body.id, quantity = +req.body.quantity;
  const p = await products.get(id);
  if (!p) return res.status(404).json({ error: 'Product not found' });
  cart.update(req, id, quantity);
  res.json({ ...cart.item(req, p), quantity, totalItems: cart.totalItems(req) });
});

router.delete('/delete', async (req, res) => {
  const id = +req.body.id;
  if (!(await products.get(id))) return res.status(404).json({ error: 'Product not found' });
  cart.remove(req, id);
  const c = cart.get(req);
  let totalCart = 0;
  for (const k of Object.keys(c)) totalCart += c[k] * (await products.get(+k)).price;
  res.json({ id, totalCart, totalItems: cart.totalItems(req) });
});

router.get('/:id', async (req, res) => {
  const p = await products.get(+req.params.id);
  if (!p) return res.status(404).json([]);
  res.json({ ...cart.item(req, p), totalItems: cart.totalItems(req) });
});

router.post('/add/:id', async (req, res) => {
  const id = +req.params.id, p = await products.get(id);
  if (!p) return res.status(404).json([]);
  cart.add(req, id);
  res.status(201).set('Location', `/cart/${id}`).json({ ...cart.item(req, p), totalItems: cart.totalItems(req) });
});

module.exports = router;