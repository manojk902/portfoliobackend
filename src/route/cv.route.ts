import { Router } from "express";
import { cvController, updateCv, fetchCvById } from "../controller/cv.controller";

const router = Router();

// Create
router.post("/create-cv", cvController);

// Update
router.put("/update-cv", updateCv);

// fetch
router.get("/cv-details/:userName", fetchCvById)

export default router;
