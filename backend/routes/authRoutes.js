const express = require('express');
const { login, signup } = require('../controllers/authController');
const validate = require('../middleware/validate');
const { loginSchema, signupSchema } = require('../validators/authValidators');
const router = express.Router();

router.post('/login', validate(loginSchema), login);
router.post('/signup', validate(signupSchema), signup);

module.exports = router;
