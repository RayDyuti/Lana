import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect("mongodb+srv://root:root@completedatabase.hbj1w.mongodb.net/?retryWrites=true&w=majority&appName=completedatabase");
        console.log("DB connected:", conn.connection.host);
    } catch (error) {
        console.error("DB connection error:", error.message);
    }
};
