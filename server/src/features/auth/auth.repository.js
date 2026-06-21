import { userRepository } from '../user/user.repository.js';
export const authRepository = {
  createUser: userRepository.create,
  findByEmail: (email, withPassword = false) => userRepository.findByEmail(email, withPassword),
};
