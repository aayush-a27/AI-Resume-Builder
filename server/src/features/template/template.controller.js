import { ApiResponse } from '../../utils/ApiResponse.js';
import { templateService } from './template.service.js';
export const listTemplates=async(_req,res)=>res.json(new ApiResponse(await templateService.list()));
