import { ApiResponse } from '../../utils/ApiResponse.js';
import { aiService } from './ai.service.js';
export const generateSummary=async(req,res)=>res.json(new ApiResponse({summary:await aiService.generateSummary(req.body)},'Summary generated'));
