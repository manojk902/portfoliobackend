import { Request, Response, Router } from "express";
import { portfolioController, updatePortfolio, fetchPortfolioById } from "../controller/portfolio.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Portfolio
 *   description: Portfolio management APIs
 */

/**
 * @swagger
 * /create-portfolio:
 *   post:
 *     summary: Create a new portfolio
 *     tags: [Portfolio]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - userName
 *               - title
 *               - about
 *               - skills
 *               - projects
 *             properties:
 *               userId:
 *                 type: number
 *               userName:
 *                 type: string
 *               title:
 *                 type: string
 *               about:
 *                 type: string
 *               skills:
 *                 type: array
 *                 items:
 *                   type: string
 *               projects:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - name
 *                     - description
 *                     - technologies
 *                     - images
 *                   properties:
 *                     name:
 *                       type: string
 *                     description:
 *                       type: string
 *                     url:
 *                       type: string
 *                     technologies:
 *                       type: array
 *                       items:
 *                         type: string
 *                     images:
 *                       type: array
 *                       items:
 *                         type: string
 *     responses:
 *       200:
 *         description: Portfolio created successfully
 *       400:
 *         description: Missing required fields or already exists
 */
router.post("/create-portfolio", (req: Request, res: Response) => {
    portfolioController(req, res)
});

/**
 * @swagger
 * /update-portfolio:
 *   put:
 *     summary: Update an existing portfolio
 *     tags: [Portfolio]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *             properties:
 *               userId:
 *                 type: number
 *               title:
 *                 type: string
 *               about:
 *                 type: string
 *               skills:
 *                 type: array
 *                 items:
 *                   type: string
 *               projects:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                     description:
 *                       type: string
 *                     url:
 *                       type: string
 *                     technologies:
 *                       type: array
 *                       items:
 *                         type: string
 *                     images:
 *                       type: array
 *                       items:
 *                         type: string
 *     responses:
 *       200:
 *         description: Portfolio updated successfully
 *       404:
 *         description: Portfolio not found
 */
router.put("/update-portfolio", (req: Request, res: Response) => {
    updatePortfolio(req, res)
});

/**
 * @swagger
 * /portfolio-details/{userName}:
 *   get:
 *     summary: Get a portfolio by username
 *     tags: [Portfolio]
 *     parameters:
 *       - in: path
 *         name: userName
 *         required: true
 *         schema:
 *           type: string
 *         description: The user's unique username
 *     responses:
 *       200:
 *         description: Portfolio found successfully
 *       404:
 *         description: Portfolio not found
 */
router.get("/portfolio-details/:userName", (req: Request, res: Response) => {
    fetchPortfolioById(req, res)
});

export default router;
