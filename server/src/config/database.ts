import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const MONGODB_URI = process.env.DB_CLUSTER_URL || "";

if (!MONGODB_URI) {
    throw new Error(
        'Please define MONGODB_URI or DB_CLUSTER_URL in your environment variables'
    );
}

// MongoDB connection options
const options = {
    autoIndex: true, // Don't build indexes
    maxPoolSize: 10, // Maintain up to 10 socket connections
    serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
    socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
    family: 4, // Use IPv4, skip trying IPv6
};

// Cache the connection to prevent multiple connections
interface MongooseCache {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
}

declare global {
    var mongoose: MongooseCache | undefined;
}

let cached: MongooseCache = global.mongoose || { conn: null, promise: null };

if (!global.mongoose) {
    global.mongoose = cached;
}

/**
 * Connect to MongoDB database
 * @returns Promise<typeof mongoose>
 */
async function connectDB(): Promise<typeof mongoose> {
    // If already connected, return cached connection
    if (cached.conn) {
        return cached.conn;
    }

    // If connection is in progress, wait for it
    if (cached.promise) {
        return cached.promise;
    }

    // Create new connection promise
    cached.promise = mongoose
        .connect(MONGODB_URI, options)
        .then((mongoose) => {
            console.log('MongoDB connected successfully');
            console.log(`Connected to: ${mongoose.connection.name}`);
            return mongoose;
        })
        .catch((error) => {
            console.error('MongoDB connection error:', error);
            cached.promise = null; // Clear promise on error
            throw error;
        });

    try {
        cached.conn = await cached.promise;
        return cached.conn;
    } catch (error) {
        cached.promise = null;
        throw error;
    }
}

/**
 * Disconnect from MongoDB database
 * @returns Promise<void>
 */
async function disconnectDB(): Promise<void> {
    if (cached.conn) {
        await mongoose.disconnect();
        cached.conn = null;
        cached.promise = null;
        console.log('MongoDB disconnected');
    }
}

// Handle connection events
mongoose.connection.on('connected', () => {
    console.log('Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
    console.error('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected from MongoDB');
});

// Handle app termination
process.on('SIGINT', async () => {
    await disconnectDB();
    process.exit(0);
});

process.on('SIGTERM', async () => {
    await disconnectDB();
    process.exit(0);
});

export { connectDB, disconnectDB };
export default connectDB;
