import express from "express";
import { allTecher, login, register } from "../controller/userConteroller.js";
import authUser from "../middleware/authUser.js";

const userRouter=express.Router();

userRouter.post("/register",register)
userRouter.post("/login",login)
userRouter.get("/alltecher",authUser,allTecher)

export default userRouter;