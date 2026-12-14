const router = require('express').Router();
const bcrypt = require('bcryptjs');
const db = require('../db');
const { get } = require('../services/query');
const page = require('../helpers/page');

const parseRoles = r => (typeof r === 'string' ? JSON.parse(r) : r); // MySQL puede devolver el JSON ya convertido

router.get('/login', (req, res) => page(res, 'app_login', 'security/login', 'Log in!'));
router.post('/login', async (req, res) => {
  const u = await get('SELECT * FROM `user` WHERE email = ?', [req.body.email]);
  if (!u || !bcrypt.compareSync(req.body.password, u.password))
    return page(res, 'app_login', 'security/login', 'Log in!', { error: 'Credenciales inválidas.', last_username: req.body.email });
  req.session.user = { id: u.id, email: u.email, roles: parseRoles(u.roles) };
  res.redirect('/');
});

router.get('/register', (req, res) => page(res, 'app_register', 'security/register', 'Register'));
router.post('/register', async (req, res) => {
  const { email, password, agreeTerms } = req.body;
  const fail = msg => page(res, 'app_register', 'security/register', 'Register', { error: msg, last_username: email });
  if (!email || !password || password.length < 6) return fail('Email y contraseña (mínimo 6 caracteres) obligatorios.');
  if (!agreeTerms) return fail('Debes aceptar los términos.');
  if (await get('SELECT id FROM `user` WHERE email = ?', [email])) return fail('Ya existe una cuenta con ese email.');
  await db.query('INSERT INTO `user` (email, roles, password) VALUES (?, ?, ?)', [email, '[]', bcrypt.hashSync(password, 10)]);
  res.redirect('/login');
});

router.get('/logout', (req, res) => { req.session.user = null; res.redirect('/'); });

module.exports = router;