import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { router } from '../server/src/routes.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(router);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(error.name === 'ValidationError' ? 400 : 500).json({
    message: 'Something went wrong',
    details: error.message
  });
});

let connection;
async function connectDatabase() {
  if (mongoose.connection.readyState === 1) return;
  if (!connection) connection = mongoose.connect(process.env.MONGO_URI);
  await connection;
}

export default async function handler(req, res) {
  await connectDatabase();
  return app(req, res);
}
