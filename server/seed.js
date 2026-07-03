require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const connectDB = require('./config/db');

const seedUsers = async () => {
    console.log('Connecting to DB...');
    await connectDB();
    console.log('DB Connected.');

    try {
        console.log('Clearing Users...');
        await User.deleteMany();
        console.log('Users Cleared.');

        console.log('Creating Admin...');
        const adminUser = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'admin123',
            role: 'admin',
            plan: 'pro'
        });
        console.log('Admin Created.');

        console.log('Creating User...');
        const normalUser = await User.create({
            name: 'Demo User',
            email: 'user@example.com',
            password: 'user123',
            role: 'user',
            plan: 'free'
        });
        console.log('User Created.');

        console.log('Data Imported!');
        console.log(`Admin - Email: ${adminUser.email}, Password: admin123`);
        console.log(`User  - Email: ${normalUser.email}, Password: user123`);
        process.exit();
    } catch (error) {
        console.error('Error with data import:');
        console.error(error);
        process.exit(1);
    }
};

seedUsers();
