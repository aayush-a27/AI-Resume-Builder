import { resumeRepository } from './resume.repository.js';
import { ApiError } from '../../utils/ApiError.js';
export const resumeService = {
  create:(owner,payload)=>resumeRepository.create(owner,payload),
  list:async(owner,{page=1,limit=20})=>{
    const safeLimit=Math.min(Number(limit)||20,50);const skip=(Math.max(Number(page)||1,1)-1)*safeLimit;
    const [items,total]=await Promise.all([resumeRepository.list(owner,skip,safeLimit),resumeRepository.count(owner)]);
    return {items,meta:{page:Number(page),limit:safeLimit,total,pages:Math.ceil(total/safeLimit)}};
  },
  get:async(id,owner)=>{const item=await resumeRepository.findOwned(id,owner);if(!item)throw new ApiError(404,'Resume not found');return item;},
  update:async(id,owner,payload)=>{const item=await resumeRepository.updateOwned(id,owner,payload);if(!item)throw new ApiError(404,'Resume not found');return item;},
  remove:async(id,owner)=>{const item=await resumeRepository.deleteOwned(id,owner);if(!item)throw new ApiError(404,'Resume not found');},
};
