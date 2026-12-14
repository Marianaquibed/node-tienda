const { all } = require('./query');

module.exports = {
  all: () => all('SELECT * FROM team'),
};