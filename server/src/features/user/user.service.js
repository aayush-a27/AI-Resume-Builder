import { userRepository } from './user.repository.js';
import { ApiError } from '../../utils/ApiError.js';
export const userService = {
  getProfile: async (id) => {
    const user = await userRepository.findById(id);
    if (!user) throw new ApiError(404, 'User not found');
    return user;
  },
  updateProfile: (id, payload) => userRepository.updateById(id, payload),
};
