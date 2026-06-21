import { Resume } from './resume.model.js';
import { User } from '../user/user.model.js';

export const resumeRepository = {
  create: async (owner, payload) => {
    const data = { ...payload, owner };
    if (!data._id) delete data._id;
    if (!data.id) delete data.id;
    
    const resume = await Resume.create(data);
    await User.findByIdAndUpdate(owner, { $push: { resumes: resume._id } });
    return resume;
  },
  list: async (owner, skip = 0, limit = 20) => {
    const user = await User.findById(owner).populate({
      path: 'resumes',
      options: { sort: { updatedAt: -1 }, skip, limit },
    });
    return user ? user.resumes : [];
  },
  count: async (owner) => {
    const user = await User.findById(owner);
    return user ? user.resumes.length : 0;
  },
  findOwned: (id, owner) => Resume.findOne({ _id: id, owner }),
  updateOwned: (id, owner, payload) => Resume.findOneAndUpdate({ _id: id, owner }, payload, { new: true, runValidators: true }),
  deleteOwned: async (id, owner) => {
    const resume = await Resume.findOneAndDelete({ _id: id, owner });
    if (resume) {
      await User.findByIdAndUpdate(owner, { $pull: { resumes: id } });
    }
    return resume;
  },
};
