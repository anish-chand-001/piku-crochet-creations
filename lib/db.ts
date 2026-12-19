/**
 * MongoDB connection utility for Next.js App Router
 * Handles connection caching for serverless environments
 */
import mongoose from 'mongoose';

type MongooseCache = {
  conn: mongoose.Connection | null;
  promise: Promise<mongoose.Connection> | null;
};

// Extend global namespace for type safety
declare global {
  // Allow global mongoose cache for serverless environments
  // eslint-disable-next-line no-var
  var __mongoose: MongooseCache | undefined;
}

const globalMongoose: MongooseCache = global.__mongoose || (global.__mongoose = {
  conn: null,
  promise: null,
});

/**
 * Connects to MongoDB with caching for serverless environments
 * Reuses connection across warm invocations to prevent connection exhaustion
 */
export async function connectDB(): Promise<mongoose.Connection> {
  // Return cached connection if already connected
  if (globalMongoose.conn && mongoose.connection.readyState === 1) {
    return globalMongoose.conn;
  }

  // Return existing connection promise if one is in progress
  if (globalMongoose.promise) {
    return globalMongoose.promise;
  }

  // Build MongoDB URI from environment
  const mongoUri = process.env.MONGODB_URI || (
    process.env.NODE_ENV !== 'production'
      ? 'mongodb://localhost:27017/crochet'
      : null
  );

  if (!mongoUri) {
    const error = new Error('MONGODB_URI is not configured');
    console.error('MongoDB connection error:', error.message, {
      hasMongoUri: Boolean(process.env.MONGODB_URI),
      nodeEnv: process.env.NODE_ENV,
    });
    throw error;
  }

  // Establish new connection
  globalMongoose.promise = mongoose.connect(mongoUri).then((mongooseInstance) => {
    console.log('MongoDB connected:', mongoUri.includes('mongodb+srv') ? 'MongoDB Atlas' : 'Local MongoDB');
    return mongooseInstance.connection;
  }).catch((error: Error) => {
    console.error('MongoDB connection error:', error.message);
    // Reset promise on failure to allow retry
    globalMongoose.promise = null;
    throw error;
  });

  globalMongoose.conn = await globalMongoose.promise;
  return globalMongoose.conn;
}

/**
 * Disconnects from MongoDB (useful for cleanup in tests or serverless shutdown)
 */
export async function disconnectDB(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    globalMongoose.conn = null;
    globalMongoose.promise = null;
    console.log('MongoDB disconnected');
  }
}

/**
 * Gets the current database connection state (0 = disconnected, 1 = connected, 2 = connecting, 3 = hasPendingOperations)
 */
export function getConnectionState(): number {
  return mongoose.connection.readyState;
}

/**
 * Types helper for Mongoose models
 */
export type MongooseDocument<T> = mongoose.Document & T;