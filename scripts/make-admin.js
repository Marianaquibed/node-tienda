const db = require('../db');
const email = process.argv[2];
db.run('UPDATE `user` SET roles = ? WHERE email = ?', ['["ROLE_ADMIN"]', email])
  .then(r => console.log(r.affectedRows ? `${email} ahora es ROLE_ADMIN` : 'No existe ese usuario'))
  .catch(e => console.error('Error:', e.message))
  .finally(() => process.exit(0));