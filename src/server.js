// main entry point of the app
// this file sets up express and starts the server

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './db.js';
import { router } from './router.js';
import { authRoutes } from './routes/auth.routes.js';
import { errorHandler } from './middleware/error.middleware.js';
import { requestLogger } from './middleware/requestLogger.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(requestLogger);

// health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

// auth routes (public)
app.use('/api/auth', authRoutes);

// all other routes
app.use('/api', router);

// centralized error handler — must be last
app.use(errorHandler);

// connect to mongodb then start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
});
