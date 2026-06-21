import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/resumind';

async function fixDB() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to DB');

  const userSchema = new mongoose.Schema({ resumes: [mongoose.Schema.Types.Mixed] }, { strict: false });
  const User = mongoose.model('User', userSchema, 'users');

  const resumeSchema = new mongoose.Schema({ owner: mongoose.Schema.Types.ObjectId }, { strict: false });
  const Resume = mongoose.model('Resume', resumeSchema, 'resumes');

  // Pull all null values
  await User.updateMany({}, { $pull: { resumes: null } });
  console.log('Removed null values from user resumes array');

  // Find all resumes and sync them to their owner
  const resumes = await Resume.find({});
  for (const resume of resumes) {
    if (resume.owner) {
      await User.updateOne(
        { _id: resume.owner },
        { $addToSet: { resumes: resume._id } }
      );
    }
  }
  console.log('Synced valid resume IDs to users');

  await mongoose.disconnect();
}

fixDB().catch(console.error);
