import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();
const client = new MongoClient(process.env.MONGO_URI);

export async function connectDB() {
  try {
    await client.connect();
    console.log("✅ MongoDB connected");
    return client.db(process.env.DB_NAME); // uses DB_NAME from env
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
  }
}




