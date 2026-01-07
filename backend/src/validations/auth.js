import { body } from 'express-validator';

export const registerValidation = [
  body('name', 'Name is required').not().isEmpty(),
  body('email', 'Please include a valid email').isEmail(),
  body(
    'password',
    'Please enter a password with 6 or more characters'
  ).isLength({ min: 6 }),
];

export const loginValidation = [
  body('email', 'Please include a valid email').isEmail(),
  body('password', 'Password is required').exists(),
];

export const updateProfileValidation = [
  body('name', 'Name is required').optional().not().isEmpty(),
  body('email', 'Please include a valid email').optional().isEmail(),
  body('password', 'Please enter a password with 6 or more characters')
    .optional()
    .isLength({ min: 6 }),
];
