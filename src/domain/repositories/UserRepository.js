class UserRepository {
  async save(user) {
    throw new Error('METHOD_NOT_IMPLEMENTED');
  }

  async findById(id) {
    throw new Error('METHOD_NOT_IMPLEMENTED');
  }

  async findByEmail(email) {
    throw new Error('METHOD_NOT_IMPLEMENTED');
  }

  async findAll() {
    throw new Error('METHOD_NOT_IMPLEMENTED');
  }

  async findPage({ limit, offset }) {
    throw new Error('METHOD_NOT_IMPLEMENTED');
  }

  async delete(id) {
    throw new Error('METHOD_NOT_IMPLEMENTED');
  }
}

module.exports = UserRepository;
