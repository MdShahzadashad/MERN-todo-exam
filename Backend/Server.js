import express from "express";
import dotenv from "dotenv";
import connection  from "./connection/Connection.js";
import userRoute from "./route/userRoute.js"
import todoRoute from './route/todoRoute.js'
import cors from "cors"

const app = express();

connection()
dotenv.config();


app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))
app.use(express.json());

app.use('/user', userRoute);
app.use('/todo', todoRoute);

app.listen(process.env.PORT, () => {
    console.log("server is running on", process.env.PORT)
});
