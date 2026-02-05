// infrastructure/security/BcryptHasher.js
import bcrypt from 'bcrypt';

export class BcryptHasher {
  async hash(password) {
    return bcrypt.hash(password, 10);
  }

  async compare(password, hash) {
    return bcrypt.compare(password, hash);
  }
}
