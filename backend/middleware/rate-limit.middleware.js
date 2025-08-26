// Middleware de limitation de débit
module.exports = (req, res, next) => {
  // ...logique de rate limiting...
  next();
};
