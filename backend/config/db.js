import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
        global.isMongoConnected = true;
    } catch (error) {
        console.error(`❌ MongoDB Connection Error: ${error.message}`);
        console.log("⚠️ Running in 'Local Fallback Mode' (JSON storage).");
        global.isMongoConnected = false;
    }
};

export default connectDB;
