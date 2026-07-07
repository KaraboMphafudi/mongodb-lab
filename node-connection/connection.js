const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME || 'employeeDB';

const client = new MongoClient(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

let isConnected = false;

async function connectDB() {
    try {
        if (!isConnected) {
            await client.connect();
            isConnected = true;
            console.log('✅ Connected to MongoDB successfully!');
        }
        return client.db(dbName);
    } catch (error) {
        console.error('❌ MongoDB connection error:', error);
        throw error;
    }
}

function getDB() {
    if (!isConnected) {
        throw new Error('Database not connected. Call connectDB() first.');
    }
    return client.db(dbName);
}

async function closeDB() {
    if (isConnected) {
        await client.close();
        isConnected = false;
        console.log('✅ MongoDB connection closed.');
    }
}

module.exports = { connectDB, getDB, closeDB };
