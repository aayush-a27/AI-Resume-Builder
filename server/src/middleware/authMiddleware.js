import { ApiError } from '../utils/ApiError.js';
import { verifyToken } from '../utils/generateToken.js';
import { userRepository } from '../features/user/user.repository.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) throw new ApiError(401, 'Authentication required');
  try {
    const payload = verifyToken(header.slice(7));
    const user = await userRepository.findById(payload.sub);
    if (!user) throw new ApiError(401, 'User no longer exists');
    req.user = user;
    next();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(401, 'Invalid or expired token');
  }
});
