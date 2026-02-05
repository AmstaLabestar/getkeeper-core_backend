const jwtService = require('../../infrastructure/security/JwtService');
const UserRepositoryImpl = require('../../infrastructure/database/repositories/UserRepositoryImpl');
const userRepo = new UserRepositoryImpl();

module.exports = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ error: 'Token manquant' });

  const token = authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token invalide' });

  const decoded = jwtService.verify(token);
  if (!decoded) return res.status(401).json({ error: 'Token expiré ou invalide' });

  // Récupérer l'utilisateur
  const user = await userRepo.findById(decoded.id);
  if (!user || !user.isActive) return res.status(403).json({ error: 'Utilisateur non autorisé' });

  req.user = user; // disponible dans les controllers
  next();
};
