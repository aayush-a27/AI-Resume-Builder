import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { listTemplates } from './template.controller.js';
const router=Router();
router.get('/',asyncHandler(listTemplates));
export default router;
