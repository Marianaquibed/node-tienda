module.exports = async function page(res, route, view, title, data = {}) {
  const body = await new Promise((ok, ko) => res.render(view, data, (e, b) => (e ? ko(e) : ok(b))));
  res.render('layout', { ...data, body, title, route });
};