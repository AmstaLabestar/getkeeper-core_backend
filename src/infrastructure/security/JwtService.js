const jwt = require('jsonwebtoken');

class JwtService {
  constructor(
    secret = process.env.JWT_SECRET,
    expiresIn = process.env.JWT_EXPIRES_IN || '1d'
  ) {
    this.secret = secret;
    this.expiresIn = expiresIn;
  }

  generate(payload) {
    return jwt.sign(payload, this.secret, { expiresIn: this.expiresIn });
  }

  verify(token) {
    try {
      return jwt.verify(token, this.secret);
    } catch (err) {
      return null; // token invalide
    }
  }
}

module.exports = new JwtService();
