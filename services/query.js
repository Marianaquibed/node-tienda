const db = require('../db');

const all = async (sql, params = []) => (await db.query(sql, params))[0];
const get = async (sql, params = []) => (await all(sql, params))[0];

module.exports = { all, get };