import { ApiResponse } from '../../utils/ApiResponse.js';
import { userService } from './user.service.js';
export const getProfile = async (req,res) => res.json(new ApiResponse(await userService.getProfile(req.user.id)));
export const updateProfile = async (req,res) => res.json(new ApiResponse(await userService.updateProfile(req.user.id,req.body),'Profile updated'));
