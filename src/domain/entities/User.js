class User {
  constructor({ id, name, email, passwordHash, role = 'USER', isActive = true }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.passwordHash = passwordHash;
    this.role = role;
    this.isActive = isActive;
  }

  static createNew({ name, email, passwordHash }) {
    return new User({
      name,
      email,
      passwordHash,
      role: 'USER',
      isActive: true,
    });
  }

  deactivate() {
    this.isActive = false;
  }

  isAdmin() {
    return this.role === 'ADMIN';
  }
}

module.exports = User;
