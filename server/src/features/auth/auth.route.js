import { Router } from 'express';
import { register, login, me } from './auth.controller.js';
import { registerValidation, loginValidation } from './auth.validation.js';
import { validate } from '../../middleware/validateMiddleware.js';
import { protect } from '../../middleware/authMiddleware.js';
import { asyncHandler } from '../../utils/asyncHandler.js';

const router=Router();
/** @route POST /api/v1/auth/register @access Public */
router.post('/register',registerValidation,validate,asyncHandler(register));
/** @route POST /api/v1/auth/login @access Public */
router.post('/login',loginValidation,validate,asyncHandler(login));
/** @route GET /api/v1/auth/me @access Private */
router.get('/me',protect,asyncHandler(me));
export default router;
