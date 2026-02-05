const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');
const { z } = require('zod');
const validate = require('../middlewares/validate.middleware');
const rateLimit = require('../middlewares/rateLimit.middleware');

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

const authLimiter = rateLimit({ windowMs: 60 * 1000, max: 10 });

router.post('/login', authLimiter, validate(loginSchema), AuthController.login.bind(AuthController));
router.post('/register', authLimiter, validate(registerSchema), AuthController.register.bind(AuthController));

module.exports = router;
