const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        if (!process.env.MONGO_URI) {
            console.warn("⚠️ MONGO_URI not found in .env, skipping database connection.");
            return;
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ MongoDB Database Connected!");
    } catch (error) {
        console.error("❌ Database Connection Failed:\n", error);
    }
};

module.exports = { connectDB };
