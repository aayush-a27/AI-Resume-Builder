import { ApiResponse } from '../../utils/ApiResponse.js';
import { resumeService } from './resume.service.js';
export const createResume=async(req,res)=>res.status(201).json(new ApiResponse(await resumeService.create(req.user.id,req.body),'Resume created'));
export const listResumes=async(req,res)=>{const {items,meta}=await resumeService.list(req.user.id,req.query);res.json(new ApiResponse(items,'Resumes retrieved',meta));};
export const getResume=async(req,res)=>res.json(new ApiResponse(await resumeService.get(req.params.id,req.user.id)));
export const updateResume=async(req,res)=>res.json(new ApiResponse(await resumeService.update(req.params.id,req.user.id,req.body),'Resume updated'));
export const deleteResume=async(req,res)=>{await resumeService.remove(req.params.id,req.user.id);res.status(204).send();};
