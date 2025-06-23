import { Router } from "express";
import { portfolioController, updatePortfolio , fetchPortfolioById} from "../controller/portfolio.controller";

const router = Router();

// create
router.post("/create-portfolio",portfolioController);

// update
router.put("/update-portfolio",updatePortfolio);

// fetch
router.get("/portfolio-details/:userName", fetchPortfolioById)

export default router;