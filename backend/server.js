
import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import path from 'path';

import authRoutes from './routes/auth.routes.js';
import appRoutes from './routes/app.routes.js';
import adminRoutes from './routes/admin.routes.js';

import { errorHandler } from './middleware/error.js';

const app = express();

// Security
app.use(
    helmet({
        crossOriginResourcePolicy: {
            policy: 'cross-origin'
        }
    })
);

// Middleware
const allowedOrigins = [
  'http://localhost:5173',
  'https://safecard-frontend.onrender.com'
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));

app.use(express.json());
app.use(morgan('dev'));

// Static uploads
app.use('/uploads', express.static(path.resolve('uploads')));

// Rate limiting
app.use('/api', rateLimit({
    windowMs: 900000,
    limit: 300
}));

// Health check (without database)
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'API is running'
    });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api', appRoutes);
app.use('/api/admin', adminRoutes);

// Error handler
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API listening on ${PORT}`);
});
