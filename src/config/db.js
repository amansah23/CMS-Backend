const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI;
        if (!uri) throw new Error("MONGO_URI environment variable is not set");

        console.log("Connecting to MongoDB...");
        await mongoose.connect(uri, {
            tls: true,
            // Temporarily allow invalid certs for debugging TLS issues. Remove in production.
            tlsInsecure: true,
            serverSelectionTimeoutMS: 10000,
        });

        console.log("Database Connected");
    } catch (err) {
        console.error("MongoDB connection error:", err);
        // keep process alive for nodemon to restart; exit if you prefer to stop on error
        process.exit(1);
    }
};

module.exports = connectDB;