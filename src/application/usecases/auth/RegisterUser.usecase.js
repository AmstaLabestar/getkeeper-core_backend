class RegisterUserUseCase {
  constructor(userRepository, passwordHasher) {
    this.userRepository = userRepository;
    this.passwordHasher = passwordHasher;
  }

  async execute({ name, email, password }) {
    const passwordHash = await this.passwordHasher.hash(password);

    const user = User.createNew({ name, email });

    const savedUser = await UserModel.create({
      ...user,
      passwordHash,
    });

    return savedUser;
  }
}
