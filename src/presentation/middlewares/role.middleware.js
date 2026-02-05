module.exports = (roles = []) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: 'Non authentifié' });

  const allowedRoles = Array.isArray(roles) ? roles : [roles];
  if (!allowedRoles.includes(req.user.role)) {
    return res.status(403).json({ error: 'Accès refusé' });
  }

  next();
};
