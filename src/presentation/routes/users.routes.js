const express = require('express');
const router = express.Router();
const UserController = require('../controllers/UserController');
const { createUserSchema, updateUserSchema } = require('../validators/user.schema');
const validate = require('../middlewares/validate.middleware'); // middleware Zod
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

// Toutes les routes User protégées
router.use(authMiddleware);

// GET all users (ADMIN only)
router.get('/', roleMiddleware('ADMIN'), UserController.getAll.bind(UserController));

// GET by id (ADMIN only)
router.get('/:id', roleMiddleware('ADMIN'), UserController.getById.bind(UserController));

// CREATE user (ADMIN only)
router.post('/', roleMiddleware('ADMIN'), validate(createUserSchema), UserController.create.bind(UserController));

// UPDATE user (ADMIN only)
router.put('/:id', roleMiddleware('ADMIN'), validate(updateUserSchema), UserController.update.bind(UserController));

// DELETE user (ADMIN only)
router.delete('/:id', roleMiddleware('ADMIN'), UserController.delete.bind(UserController));

module.exports = router;
