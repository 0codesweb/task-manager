import { Router } from "express";
import { register, login } from "../controllers/user.controllers.js";

const userRouter = Router();

// register
userRouter.post("/register", register);

// login
userRouter.post("/login", login);

export default userRouter;
