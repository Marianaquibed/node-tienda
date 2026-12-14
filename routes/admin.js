const router = require('express').Router();
const db = require('../db');
const page = require('../helpers/page');
const onlyAdmin = require('../middleware/onlyAdmin');
const products = require('../services/products');
const team = require('../services/team');

router.use(onlyAdmin);

router.get('/', async (req, res) =>
  page(res, 'admin', 'admin/index', 'Admin', { team: await team.all(), products: await products.all() }));

router.post('/product', async (req, res) => {
  await db.query('INSERT INTO product (name, photo, price) VALUES (?, ?, ?)', [req.body.name, req.body.photo, +req.body.price]);
  res.redirect('/admin');
});

router.post('/team', async (req, res) => {
  await db.query('INSERT INTO team (name, photo, designation) VALUES (?, ?, ?)', [req.body.name, req.body.photo, req.body.designation]);
  res.redirect('/admin');
});

router.post('/:table/:id/delete', async (req, res) => {
  if (!['product', 'team'].includes(req.params.table)) return res.status(404).send('No existe');
  await db.query(`DELETE FROM ${req.params.table} WHERE id = ?`, [+req.params.id]);
  res.redirect('/admin');
});

module.exports = router;