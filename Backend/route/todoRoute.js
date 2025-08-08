import express from  "express"
import { addTodo, getAll, deleteTask } from "../controller/todoController.js"
import { hasToken } from "../middleware/hasToken.js"

export const todoRoute = express.Router()

todoRoute.post("/addTodo",hasToken,addTodo);
todoRoute.get("/getAll", hasToken, getAll);
todoRoute.delete('/delete',hasToken, deleteTask);

export default todoRoute;