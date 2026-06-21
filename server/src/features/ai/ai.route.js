import { Router } from 'express';
import { body } from 'express-validator';
import { validate } from '../../middleware/validateMiddleware.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { generateSummary } from './ai.controller.js';
const router=Router();
router.post('/summary',[
  body('personal').optional().isObject(),
  body('experience').optional().isArray({max:20}),
  body('skills').optional().isArray({max:50}),
],validate,asyncHandler(generateSummary));
export default router;
