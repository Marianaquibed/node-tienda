const router = require('express').Router();
const page = require('../helpers/page');
const products = require('../services/products');
const team = require('../services/team');

router.get('/', async (req, res) => page(res, 'index', 'page/index', 'Pet Shop', { team: await team.all(), products: await products.all() }));
router.get('/about', async (req, res) => page(res, 'about', 'page/about', 'About', { team: await team.all() }));
router.get('/service', (req, res) => page(res, 'service', 'page/service', 'Service'));
router.get('/product', async (req, res) => page(res, 'product', 'product/product', 'Products', { products: await products.all() }));
router.get('/price', (req, res) => page(res, 'price', 'page/price', 'Price'));
router.get('/team', async (req, res) => page(res, 'team', 'page/team', 'Team', { team: await team.all() }));
router.get('/testimonial', (req, res) => page(res, 'testimonial', 'page/testimonial', 'Testimonial'));
router.get('/blog', (req, res) => page(res, 'blog', 'blog/blog', 'Blog'));
router.get('/detail', (req, res) => page(res, 'detail', 'blog/detail', 'Detail'));
router.get('/contact', (req, res) => page(res, 'contact', 'page/contact', 'Contact'));

module.exports = router;