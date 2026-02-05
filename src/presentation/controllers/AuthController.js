const UserRepositoryImpl = require('../../infrastructure/database/repositories/UserRepositoryImpl');
const User = require('../../domain/entities/User');
const bcrypt = require('bcrypt');
const jwtService = require('../../infrastructure/security/JwtService');

const userRepo = new UserRepositoryImpl();

class AuthController {
  // POST /auth/login
  async login(req, res) {
    const { email, password } = req.body;
    const user = await userRepo.findByEmail(email);
    if (!user) return res.status(401).json({ error: 'Email ou mot de passe incorrect' });

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) return res.status(401).json({ error: 'Email ou mot de passe incorrect' });

    const token = jwtService.generate({ id: user.id, role: user.role });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  }

  // POST /auth/register
  async register(req, res) {
    const { name, email, password } = req.body;

    const existing = await userRepo.findByEmail(email);
    if (existing) return res.status(409).json({ error: 'Email déjà utilisé' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = User.createNew({ name, email, passwordHash });

    const savedUser = await userRepo.save(user);
    res.status(201).json({
      id: savedUser.id,
      name: savedUser.name,
      email: savedUser.email,
      role: savedUser.role,
    });
  }
}

module.exports = new AuthController();
