import { Router } from "express";   
import { Request, Response } from "express";
import { fetchMessageController, messageController } from "../controller/message.controller";

const router = Router();

// -----------------------------------------------------------------------------------------CREATE MESSAGE
router.post("/create-message",(req:Request, res:Response)=>{
    messageController(req, res);
})

// -----------------------------------------------------------------------------------------FETCH MESSAGES
router.get("/fetch-messages",(req:Request, res:Response)=>{
    fetchMessageController(req, res)
})
export default router;