import { authRepository } from './auth.repository.js';
import { ApiError } from '../../utils/ApiError.js';
import { generateToken } from '../../utils/generateToken.js';

const session = (user) => ({ user: user.toJSON(), token: generateToken(user.id) });
export const authService = {
  register: async (payload) => {
    if (await authRepository.findByEmail(payload.email)) throw new ApiError(409, 'An account with this email already exists');
    return session(await authRepository.createUser(payload));
  },
  login: async ({ email, password }) => {
    const user = await authRepository.findByEmail(email, true);
    if (!user || !(await user.comparePassword(password))) throw new ApiError(401, 'Invalid email or password');
    return session(user);
  },
};
