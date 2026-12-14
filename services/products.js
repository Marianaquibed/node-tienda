const { all, get } = require('./query');

module.exports = {
  all: () => all('SELECT * FROM product'),
  get: id => get('SELECT * FROM product WHERE id = ?', [id]),
  toArray: p => ({ id: p.id, name: p.name, price: p.price, photo: p.photo }),
};