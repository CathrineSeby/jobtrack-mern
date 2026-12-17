import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { router } from './routes.js';

const app = express();
app.use(cors()); app.use(express.json()); app.use('/api', router);
app.use((error, _req, res, _next) => { console.error(error); res.status(error.name === 'ValidationError' ? 400 : 500).json({ message: 'Something went wrong', details: error.message }); });
const port = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'test') mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/jobtrack').then(() => app.listen(port, () => console.log(`API listening on ${port}`))).catch(error => { console.error('MongoDB connection failed:', error.message); process.exit(1); });
export default app;
