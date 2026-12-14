const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();

// ---------- Configuración ----------
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: 'cambia-esto', resave: false, saveUninitialized: true }));
app.use(require('./middleware/locals'));

// ---------- Rutas ----------
app.use('/', require('./routes/page'));
app.use('/', require('./routes/auth'));
app.use('/api/productos', require('./routes/api'));
app.use('/cart', require('./routes/cart'));
app.use('/admin', require('./routes/admin'));

// ---------- Errores ----------
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Error del servidor: ' + err.message);
});

// ---------- Arrancar ----------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));