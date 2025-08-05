import { AsyncLocalStorage } from "async_hooks";
import mongoose from "mongoose";


const connectDb = async () => {
    try {
        const connect = await mongoose.connect(`${process.env.CONNECTION_STRING}`)
        console.log(`MongoDB connected: ${connect.connection.host}, ${connect.connection.name}`);
        
    } catch (error) {
        console.error(`MongoDB connection error: ${error}`);
        console.log(process.env.CONNECTION_STRING);
        process.exit(1);
    }
}

export default connectDb;
