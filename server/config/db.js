const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
    try {
        let uri = process.env.MONGO_URI;
        let isInMemory = false;

        if (!uri) {
            console.log("MONGO_URI not specified. Using MongoDB Memory Server...");
            const mongoServer = await MongoMemoryServer.create();
            uri = mongoServer.getUri();
            global.__MONGO_MEMORY_SERVER__ = mongoServer;
            isInMemory = true;
        } else {
            // Try connecting to the specified URI (e.g. localhost) with a quick timeout.
            // If it's a local address and the service isn't running, it will fail fast.
            try {
                const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
                console.log(`MongoDB Connected: ${conn.connection.host}`);
                return;
            } catch (err) {
                if (uri.includes('localhost') || uri.includes('127.0.0.1')) {
                    console.log("Local MongoDB not available. Starting MongoDB Memory Server fallback...");
                    const mongoServer = await MongoMemoryServer.create();
                    uri = mongoServer.getUri();
                    global.__MONGO_MEMORY_SERVER__ = mongoServer;
                    isInMemory = true;
                } else {
                    // If it's a remote URI (like Atlas) and fails, propagate the error.
                    throw err;
                }
            }
        }

        const conn = await mongoose.connect(uri);
        console.log(`MongoDB Connected (In-Memory): ${conn.connection.host}`);

        // Seed users if using Mongo Memory Server
        if (isInMemory) {
            try {
                const User = require('../models/User');
                const userCount = await User.countDocuments();
                if (userCount === 0) {
                    console.log("Seeding default demo users to In-Memory Database...");
                    await User.create({
                        name: 'Admin User',
                        email: 'admin@example.com',
                        password: 'admin123',
                        role: 'admin',
                        plan: 'pro'
                    });
                    await User.create({
                        name: 'Demo User',
                        email: 'user@example.com',
                        password: 'user123',
                        role: 'user',
                        plan: 'free'
                    });
                    console.log("Demo users seeded successfully.");
                    console.log("Admin credentials -> Email: admin@example.com, Password: admin123");
                    console.log("User credentials -> Email: user@example.com, Password: user123");
                }
            } catch (seedErr) {
                console.error("Failed to seed in-memory database:", seedErr);
            }
        }
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;

