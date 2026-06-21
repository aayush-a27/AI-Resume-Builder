import { Router } from 'express';
import { protect } from '../../middleware/authMiddleware.js';
import { validate } from '../../middleware/validateMiddleware.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { createResume,listResumes,getResume,updateResume,deleteResume } from './resume.controller.js';
import { idValidation,listValidation,resumeValidation } from './resume.validation.js';
const router=Router();
router.use(protect);
/** @route GET /api/v1/resumes @access Private */
router.get('/',listValidation,validate,asyncHandler(listResumes));
router.post('/',resumeValidation,validate,asyncHandler(createResume));
router.get('/:id',idValidation,validate,asyncHandler(getResume));
router.patch('/:id',[...idValidation,...resumeValidation],validate,asyncHandler(updateResume));
router.delete('/:id',idValidation,validate,asyncHandler(deleteResume));
export default router;
