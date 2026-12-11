// Standalone Express Server for OTP Service & Production Hosting

import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import {
  handleSendOtpRequest,
  handleVerifyOtpRequest,
  handleHealthRequest
} from './otpController.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend development
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// API Endpoints
app.post('/api/send-otp', handleSendOtpRequest);
app.post('/api/verify-otp', handleVerifyOtpRequest);
app.get('/api/otp-health', handleHealthRequest);

// Serve static frontend in production
const distPath = path.resolve(__dirname, '../dist');
app.use(express.static(distPath));

// Fallback to index.html for client-side routing (Express 5 compatible)
app.use((req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'Endpoint not found' });
  }
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) {
      res.status(200).send('Portfolio API Server is running. Run `npm run build` to build the frontend.');
    }
  });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`[Backend OTP Server] Running on http://localhost:${PORT}`);
    console.log(`[Backend OTP Server] API endpoints available at /api/send-otp and /api/verify-otp`);
  });
}

export default app;
