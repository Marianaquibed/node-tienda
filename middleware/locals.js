const cart = require('../services/cart');

const routes = { index: '/', about: '/about', service: '/service', product: '/product', price: '/price',
  team: '/team', testimonial: '/testimonial', blog: '/blog', detail: '/detail', contact: '/contact',
  app_cart: '/cart', app_login: '/login', app_register: '/register', app_logout: '/logout', admin: '/admin' };

module.exports = (req, res, next) => {
  res.locals.user = req.session.user || null;
  res.locals.totalItems = cart.totalItems(req);
  res.locals.url = name => routes[name];
  res.locals.fmt = (n, d, dec, th) => Number(n).toFixed(d).replace('.', dec).replace(/\B(?=(\d{3})+(?!\d))/g, th);
  res.locals.team = []; res.locals.products = []; res.locals.error = null; res.locals.last_username = '';
  next();
};