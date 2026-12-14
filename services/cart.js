const products = require('./products');

const cart = {
  get: req => req.session.cart || (req.session.cart = {}),
  add(req, id) { const c = this.get(req); if (!(id in c)) c[id] = 1; },
  update(req, id, qty) { const c = this.get(req); if (qty <= 0) delete c[id]; else c[id] = qty; },
  remove(req, id) { delete this.get(req)[id]; },
  totalItems: req => Object.values(cart.get(req)).reduce((a, b) => a + b, 0),
  item: (req, p) => ({ ...products.toArray(p), quantity: cart.get(req)[p.id] || 0 }),
};

module.exports = cart;