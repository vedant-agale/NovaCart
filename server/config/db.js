import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        // mongoose.connect() database se connection banata hai
        const conn = await mongoose.connect(process.env.MONGO_URI);

        console.log(`MongoDB Connected Successfully: ${conn.connection.host}`);
    } catch (error) {
        console.error(`MongoDB Connection Error: ${error.message}`);
        // Agar database connect na ho, toh server ko forcefully rok do (Exit Code 1 = Error)
        process.exit(1); 
    }
};

export default connectDB;