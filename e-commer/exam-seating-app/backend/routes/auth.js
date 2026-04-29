const express = require('express');
const { body } = require('express-validator');
const { login, register } = require('../controllers/authController');
const validate = require('../middleware/validate');

const router = express.Router();

router.post('/login', [
  body('username').optional().isString().trim(),
  body('email').optional().isEmail().withMessage('Please provide a valid email'),
  body('identifier').optional().isString().trim(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body().custom((value, { req }) => {
    if (!req.body.username && !req.body.email && !req.body.identifier) {
      throw new Error('Username, email, or identifier is required');
    }
    return true;
  })
], validate, login);

router.post('/register', [
  body('username').isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], validate, register);

module.exports = router;