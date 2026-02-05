const UserRepositoryImpl = require('./infrastructure/database/repositories/UserRepositoryImpl');
const BcryptHasher = require('./infrastructure/security/BcryptHasher');
const RegisterUserUseCase = require('./application/usecases/auth/RegisterUser.usecase');

const userRepository = new UserRepositoryImpl();
const passwordHasher = new BcryptHasher();

const registerUserUseCase = new RegisterUserUseCase(
  userRepository,
  passwordHasher
);
