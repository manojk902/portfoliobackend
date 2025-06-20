import { Router } from "express";
import { registerUser, updateUser } from "../controller/user.controller";

const router = Router();

// register
router.post("/register",registerUser)

// update
router.put("/update-user",updateUser)

export default router;