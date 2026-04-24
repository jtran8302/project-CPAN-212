import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './db.js';
import { router } from './router.js';
import { authRoutes } from './routes/auth.routes.js';
import { errorHandler } from './middleware/error.middleware.js';
import { requestLogger } from './middleware/requestLogger.js';
import { seedIfEmpty } from './seed.js';
import { protect } from './middleware/auth.middleware.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

// 🔥 Auth routes — KHÔNG cần token
app.use('/api/auth', authRoutes);

// 🔥 Tất cả route khác — CẦN token
app.use('/api', protect, router);

app.use(errorHandler);

connectDB().then(async () => {
    await seedIfEmpty();
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
});
