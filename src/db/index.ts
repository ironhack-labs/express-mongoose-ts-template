
import mongoose from "mongoose";

// ℹ️ Mongoose (ODM) handles the connection to MongoDB and provides schema-based modeling.
async function connectDB(): Promise<void> {
  // ℹ️ Check if a database connection already exists. Prevents duplicate connections on serverless deployments.
  if (mongoose.connection.readyState === 1) {
    return;
  }

  // ℹ️ Get the MongoDB connection string from environment variables.
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is not set");
  }

  try {
    const response = await mongoose.connect(uri);
    const dbName = response.connections[0].name;

    console.log(`Connected to Mongo! Database name: "${dbName}"`);
  } catch (error) {
    throw error;
  }
}

export default connectDB;
