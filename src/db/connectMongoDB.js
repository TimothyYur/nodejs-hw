// src/db/connectMongoDB.js
import mongoose from 'mongoose';
import { setServers } from 'node:dns/promises';
import { Note } from '../models/note.js';

setServers(['1.1.1.1', '8.8.8.8']);

export const connectMongoDB = async () => {
  try {
    const mongoUrl = process.env.MONGO_URL;
    await mongoose.connect(mongoUrl);
    console.log('✅ MongoDB connection established successfully');
    await Note.syncIndexes();
  } catch (error) {
    console.error('❌ Failed to connect to MongoDB:', error.message);
    process.exit(1);
  }
};
