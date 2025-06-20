import { Router } from "express";
import { Default } from "../controller/default.controller";

const router = Router();

router.get("/",Default)

export default router;