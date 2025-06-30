import { Request, Response, Router } from "express";
import { Default } from "../controller/default.controller";

const router = Router();

router.get("/",(req:Request, res:Response)=>{
    Default( res)
})

export default router;