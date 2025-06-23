import { Router } from "express";
import { registerUser, updateUser , fetchUserByUserId} from "../controller/user.controller";

const router = Router();

// register
router.post("/register",registerUser)

// update
router.put("/update-user",updateUser)

// fetch
router.get("/user-details/:userName", fetchUserByUserId)

export default router;