import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config();

const connectDB = async ()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGODB_CONNECTION as string)
        if(conn){
            console.log("Connected to MongoDB and connection name is ", conn.connection.name)
        }
    } catch (error) {
        console.error("Mongodb connection error", error);
        process.exit(1);
    }
}

export default connectDB;