import { Router } from "express";
import { portfolioController, updatePortfolio } from "../controller/portfolio.controller";

const router = Router();

router.post("/create-portfolio",portfolioController);
router.put("/update-portfolio",updatePortfolio);

export default router;