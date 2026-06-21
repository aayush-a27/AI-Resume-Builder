import { env } from '../../config/env.js';
import { ApiError } from '../../utils/ApiError.js';
import { uploadRepository } from './upload.repository.js';
export const uploadService = {
  image:async(file)=>{
    if(!file) throw new ApiError(400,'An image file is required');
    if(!env.cloudinary.cloudName) throw new ApiError(503,'Image upload service is not configured');
    const result=await uploadRepository.uploadBuffer(file.buffer);
    return {url:result.secure_url,publicId:result.public_id,width:result.width,height:result.height};
  },
};
