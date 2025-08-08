import mongoose from "mongoose";
import dotenv from "dotenv/config";

const url = process.env.MONGO_URI;


export async function Connection(){
    try {
        await mongoose.connect(url)
        console.log("mongodb connected")
    } catch (error) {
        console.log("not connected",error)
    }
}

export default Connection;