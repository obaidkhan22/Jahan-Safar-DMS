import mongoose from "mongoose";
import config from "./config.js";



export async function connectDB(){
    try {
        await mongoose.connect(config.MONGO_URL)
        console.log("Successfully connected to Mongodb server...")
        
    } catch (error) {
        console.log(`Error connecting to Mongodb server...`,error)
    }
}