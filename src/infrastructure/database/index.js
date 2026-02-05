const sequelize = require('../../config/database');
const User = require('./models/User');
// const Badge = require('./models/Badge');
// const Door = require('./models/Door');
// const AccessRule = require('./models/AccessRule');
// const Event = require('./models/Event');

const initDB = async () => {
  try {
    await sequelize.authenticate();
    console.log(' Database connection OK');

    // ALTER pour dev, sync:false en prod
    const syncOptions = process.env.NODE_ENV === 'production' 
      ? { force: false } 
      : { alter: true };

    await sequelize.sync(syncOptions);
    console.log('✅ Tables synchronized');
  } catch (error) {
    console.error(' DB initialization error:', error);
    throw error; // force server shutdown
  }
};

module.exports = { sequelize, initDB, User };
