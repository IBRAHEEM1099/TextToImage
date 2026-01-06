import mongoose from 'mongoose';
import { config } from 'dotenv';
config();

const testConnection = async () => {
  try {
    console.log('Attempting to connect to MongoDB...');
    console.log('MONGODB_URL:', process.env.MONGODB_URL ? 'Exists' : 'Missing');
    
    // Check if the connection string has the correct format
    if (!process.env.MONGODB_URL) {
      console.error('MONGODB_URL is not defined in .env');
      return;
    }
    
    await mongoose.connect(process.env.MONGODB_URL, {
      dbName: "AIImage",
    });
    
    console.log("MongoDB connected successfully!");
    mongoose.connection.close();
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
    console.error("Error code:", error.code);
  }
};

testConnection();