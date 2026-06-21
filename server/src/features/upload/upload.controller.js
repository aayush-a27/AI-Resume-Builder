import { ApiResponse } from '../../utils/ApiResponse.js';
import { uploadService } from './upload.service.js';
export const uploadImageController=async(req,res)=>res.status(201).json(new ApiResponse(await uploadService.image(req.file),'Image uploaded'));
