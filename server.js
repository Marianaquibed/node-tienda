const db = require('./db');

app.get('/product', async (req, res) => {
  const [filas] = await db.query('SELECT * FROM product');
  res.render('product/product', { products: filas });
});