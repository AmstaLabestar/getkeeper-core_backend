const UserRepository = require('../../../domain/repositories/UserRepository');
const User = require('../../../domain/entities/User');
const UserModel = require('../models/User');

class UserRepositoryImpl extends UserRepository {

  async save(user) {
    let persistedUser;

    if (user.id) {
      // Update existing
      const [updatedRows, [updatedUser]] = await UserModel.update(
        {
          name: user.name,
          email: user.email,
          passwordHash: user.passwordHash,
          role: user.role,
          isActive: user.isActive,
        },
        {
          where: { id: user.id },
          returning: true,
        }
      );
      persistedUser = updatedUser;
    } else {
      // Create new
      persistedUser = await UserModel.create({
        name: user.name,
        email: user.email,
        passwordHash: user.passwordHash,
        role: user.role,
        isActive: user.isActive,
      });
    }

    return this.toDomain(persistedUser);
  }

  async findById(id) {
    const user = await UserModel.findByPk(id);
    if (!user) return null;
    return this.toDomain(user);
  }

  async findByEmail(email) {
    const user = await UserModel.scope('withPassword').findOne({ where: { email } });
    if (!user) return null;
    return this.toDomain(user);
  }

  async findAll() {
    const users = await UserModel.findAll();
    return users.map(this.toDomain);
  }

  async findPage({ limit, offset }) {
    const result = await UserModel.findAndCountAll({
      limit,
      offset,
      order: [['createdAt', 'DESC']],
    });

    return {
      count: result.count,
      rows: result.rows.map(this.toDomain),
    };
  }

  async delete(id) {
    return await UserModel.destroy({ where: { id } });
  }

  toDomain(userModel) {
    return new User({
      id: userModel.id,
      name: userModel.name,
      email: userModel.email,
      passwordHash: userModel.passwordHash,
      role: userModel.role,
      isActive: userModel.isActive,
    });
  }
}

module.exports = UserRepositoryImpl;
