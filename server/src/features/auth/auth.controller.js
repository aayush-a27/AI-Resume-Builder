import { ApiResponse } from '../../utils/ApiResponse.js';
import { authService } from './auth.service.js';
export const register = async (req,res) => res.status(201).json(new ApiResponse(await authService.register(req.body),'Account created'));
export const login = async (req,res) => res.json(new ApiResponse(await authService.login(req.body),'Signed in'));
export const me = async (req,res) => res.json(new ApiResponse(req.user));
