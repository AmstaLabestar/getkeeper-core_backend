const required = [
  'DB_NAME',
  'DB_USER',
  'DB_PASSWORD',
  'DB_HOST'
];

required.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(` Missing env variable: ${key}`);
  }
});

module.exports = {
  db: {
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
  }
};
