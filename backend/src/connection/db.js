import mongoose from "mongoose";

// TODO: Connection to the MonogDB database
const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`Connected to MongoDB: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.error(`Failed to connect to MongoDB:`, error.message);
        process.exit(1);
    }
};

export default connectDB;