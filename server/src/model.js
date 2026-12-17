import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true, maxlength: 80 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  location: { type: String, trim: true, maxlength: 80, default: 'Remote' },
  status: { type: String, enum: ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected'], default: 'Saved' },
  appliedDate: { type: Date },
  followUpDate: { type: Date },
  notes: { type: String, trim: true, maxlength: 1000, default: '' }
}, { timestamps: true });

export const Application = mongoose.model('Application', applicationSchema);
