// Middleware de gestion des erreurs
module.exports = (err, req, res, next) => {
  // ...gestion des erreurs...
  res.status(500).json({ error: err.message });
};
