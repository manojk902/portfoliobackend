import { Router } from "express";
import { allDetailsController } from "../controller/allDetails.controller";

const router = Router();

// fett all details
router.get("/all-details/:userName",allDetailsController);

export default router;