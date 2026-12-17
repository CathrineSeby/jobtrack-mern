import express from 'express';
import mongoose from 'mongoose';
import { Application } from './model.js';

export const router = express.Router();
const statuses = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected'];

export function validateBody(body) {
  const errors = {};
  if (!body.company?.trim()) errors.company = 'Company is required';
  if (!body.role?.trim()) errors.role = 'Role is required';
  if (body.status && !statuses.includes(body.status)) errors.status = 'Choose a valid status';
  for (const field of ['appliedDate', 'followUpDate']) {
    if (body[field] && Number.isNaN(Date.parse(body[field]))) errors[field] = 'Use a valid date';
  }
  return errors;
}

router.get('/health', (_req, res) => res.json({ ok: true }));
router.get('/applications', async (req, res, next) => {
  try {
    const query = {};
    if (req.query.status && statuses.includes(req.query.status)) query.status = req.query.status;
    if (req.query.search) query.$or = [{ company: new RegExp(req.query.search, 'i') }, { role: new RegExp(req.query.search, 'i') }];
    const items = await Application.find(query).sort({ updatedAt: -1 });
    res.json(items);
  } catch (error) { next(error); }
});
router.post('/applications', async (req, res, next) => {
  try {
    const errors = validateBody(req.body); if (Object.keys(errors).length) return res.status(400).json({ errors });
    const item = await Application.create(req.body); res.status(201).json(item);
  } catch (error) { next(error); }
});
router.put('/applications/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid application id' });
    const errors = validateBody(req.body); if (Object.keys(errors).length) return res.status(400).json({ errors });
    const item = await Application.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: 'Application not found' }); res.json(item);
  } catch (error) { next(error); }
});
router.delete('/applications/:id', async (req, res, next) => {
  try { if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid application id' }); const item = await Application.findByIdAndDelete(req.params.id); if (!item) return res.status(404).json({ message: 'Application not found' }); res.status(204).end(); } catch (error) { next(error); }
});
