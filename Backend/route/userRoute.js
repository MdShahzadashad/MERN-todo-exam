import express from  "express"
import { Registration, Login } from "../controller/userController.js"
import hasToken from "../middleware/hasToken.js"


export const route = express.Router()

route.post("/registration", Registration)
route.post('/login', Login)

export default route;