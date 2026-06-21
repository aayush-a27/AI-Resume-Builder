import { Router } from 'express';
import { protect } from '../../middleware/authMiddleware.js';
import { uploadImage } from '../../middleware/uploadMiddleware.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { uploadImageController } from './upload.controller.js';
const router=Router();
router.post('/image',protect,uploadImage.single('image'),asyncHandler(uploadImageController));
export default router;
