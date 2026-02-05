// src/presentation/middlewares/validate.middleware.js
module.exports = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (err) {
    const issues = err?.issues || err?.errors;
    if (Array.isArray(issues)) {
      return res.status(400).json({ error: issues.map(e => e.message) });
    }
    return res.status(400).json({ error: 'Validation error' });
  }
};
