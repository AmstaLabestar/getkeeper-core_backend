const UserRepositoryImpl = require('../../infrastructure/database/repositories/UserRepositoryImpl');
const User = require('../../domain/entities/User');
const bcrypt = require('bcrypt');

const userRepo = new UserRepositoryImpl();

class UserController {
  toSafeUser(user) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    };
  }

  // GET /users
  async getAll(req, res) {
    try {
      const page = Number.parseInt(req.query.page, 10);
      const limitRaw = Number.parseInt(req.query.limit, 10);
      const limit = Number.isNaN(limitRaw) ? 20 : Math.min(Math.max(limitRaw, 1), 100);

      if (!Number.isNaN(page) && page > 0) {
        const offset = (page - 1) * limit;
        const result = await userRepo.findPage({ limit, offset });
        return res.json({
          page,
          limit,
          total: result.count,
          data: result.rows.map(u => this.toSafeUser(u)),
        });
      }

      const users = await userRepo.findAll();
      res.json(users.map(u => this.toSafeUser(u)));
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // GET /users/:id
  async getById(req, res) {
    try {
      const user = await userRepo.findById(req.params.id);
      if (!user) return res.status(404).json({ error: 'Utilisateur non trouve' });
      res.json(this.toSafeUser(user));
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // POST /users
  async create(req, res) {
    try {
      const { name, email, password, role } = req.body;
      const passwordHash = await bcrypt.hash(password, 10);
      const user = User.createNew({ name, email, passwordHash });
      if (role) user.role = role;

      const savedUser = await userRepo.save(user);
      res.status(201).json(this.toSafeUser(savedUser));
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // PUT /users/:id
  async update(req, res) {
    try {
      const existingUser = await userRepo.findById(req.params.id);
      if (!existingUser) return res.status(404).json({ error: 'Utilisateur non trouve' });

      const { name, email, password, role, isActive } = req.body;
      if (name) existingUser.name = name;
      if (email) existingUser.email = email;
      if (password) existingUser.passwordHash = await bcrypt.hash(password, 10);
      if (role) existingUser.role = role;
      if (typeof isActive === 'boolean') existingUser.isActive = isActive;

      const updatedUser = await userRepo.save(existingUser);
      res.json(this.toSafeUser(updatedUser));
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // DELETE /users/:id
  async delete(req, res) {
    try {
      await userRepo.delete(req.params.id);
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new UserController();
