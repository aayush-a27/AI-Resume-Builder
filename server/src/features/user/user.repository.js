import { User } from './user.model.js';
export const userRepository = {
  create: (payload) => User.create(payload),
  findById: (id) => User.findById(id),
  findByEmail: (email, withPassword = false) => User.findOne({ email }).select(withPassword ? '+password' : ''),
  updateById: (id, payload) => User.findByIdAndUpdate(id, payload, { new: true, runValidators: true }),
};
