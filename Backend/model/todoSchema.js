import dotenv from "dotenv/config"
import mongoose from "mongoose"

const todoschema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Person",
        required: true,
    },

    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }


})

export default mongoose.model('todo', todoschema);
