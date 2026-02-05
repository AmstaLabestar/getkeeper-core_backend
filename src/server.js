require('dotenv').config();
const express = require('express');
const helmet = require('helmet');       // sécurité headers
const cors = require('cors');           // autoriser frontend
const morgan = require('morgan');       // logs HTTP
const { initDB } = require('./infrastructure/database');
const authRoutes = require('./presentation/routes/auth.routes');
const usersRoutes = require('./presentation/routes/users.routes');
const UserRepositoryImpl = require('./infrastructure/database/repositories/UserRepositoryImpl');
const User = require('./domain/entities/User');
const bcrypt = require('bcrypt');

const app = express();

// Middleware global
app.use(helmet());
const corsOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || corsOrigins.length === 0) return callback(null, true);
    if (corsOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('CORS not allowed'));
  },
}));
app.use(express.json());
app.use(morgan('combined'));  // logs pro

// Routes de test
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Routes API
app.use('/auth', authRoutes);
app.use('/users', usersRoutes);

// Init DB et serveur
const PORT = process.env.PORT || 3000;

const seedAdmin = async () => {
  if (process.env.SEED_ADMIN !== 'true') return;

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME || 'Admin';

  if (!email || !password) {
    console.warn(' SEED_ADMIN activé mais ADMIN_EMAIL/ADMIN_PASSWORD manquants');
    return;
  }

  const userRepo = new UserRepositoryImpl();
  const existing = await userRepo.findByEmail(email);
  if (existing) return;

  const passwordHash = await bcrypt.hash(password, 10);
  const admin = User.createNew({ name, email, passwordHash });
  admin.role = 'ADMIN';

  await userRepo.save(admin);
  console.log(' Admin seed créé');
};

initDB()
  .then(async () => {
    try {
      await seedAdmin();
    } catch (err) {
      console.error(' Admin seed error:', err);
    }
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error(' Failed to start server:', err);
    process.exit(1); // shutdown si DB fail
  });
