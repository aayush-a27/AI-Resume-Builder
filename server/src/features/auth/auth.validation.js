import { body } from 'express-validator';
export const registerValidation = [
  body('name').trim().isLength({min:2,max:80}).withMessage('Name must be 2–80 characters'),
  body('email').isEmail().normalizeEmail().withMessage('A valid email is required'),
  body('password').isLength({min:8,max:128}).withMessage('Password must be at least 8 characters'),
];
export const loginValidation = [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
];
