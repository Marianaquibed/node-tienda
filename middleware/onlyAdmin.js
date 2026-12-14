module.exports = (req, res, next) => {
  if (!req.session.user) return res.redirect('/login');
  if (!req.session.user.roles.includes('ROLE_ADMIN')) return res.status(403).send('403 - Acceso denegado');
  next();
};