import mongoose from 'mongoose';

export const connectDB = async (retries = 5, delay = 3000) => {
    for (let i = 1; i <= retries; i++) {
        try {
            const conn = await mongoose.connect(process.env.MONGO_URI);
            console.log(`MongoDB connected: ${conn.connection.host}`);
            return;
        } catch (error) {
            console.error(`MongoDB connection attempt ${i}/${retries} failed: ${error.message}`);
            if (i === retries) {
                console.error('All retries exhausted — exiting');
                process.exit(1);
            }
            console.log(`Retrying in ${delay / 1000}s...`);
            await new Promise(res => setTimeout(res, delay));
        }
    }
};