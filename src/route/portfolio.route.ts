import { Request, Response, Router } from "express";
import { portfolioController, updatePortfolio, fetchPortfolioById } from "../controller/portfolio.controller";
import { uploadProjectImages } from "../utils/multer";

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
 *         multipart/form-data:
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
 *               tagline:
 *                 type: string
 *               about:
 *                 type: string
 *               skills:
 *                 type: array
 *                 items:
 *                   type: string
 *               languages:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     language:
 *                       type: string
 *                     proficiency:
 *                       type: string
 *                       enum: [normal, good, very-good, excelent]
 *               experience:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     jobTitle:
 *                       type: string
 *                     company:
 *                       type: string
 *                     location:
 *                       type: string
 *                     startDate:
 *                       type: string
 *                       format: date
 *                     endDate:
 *                       type: string
 *                       format: date
 *                     description:
 *                       type: string
 *               education:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     collage:
 *                       type: string
 *                     course:
 *                       type: string
 *                     fieldOfStudy:
 *                       type: string
 *                     startDate:
 *                       type: string
 *                       format: date
 *                     endDate:
 *                       type: string
 *                       format: date
 *                     grade:
 *                       type: string
 *                     location:
 *                       type: string
 *               certifications:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                     institute:
 *                       type: string
 *                     issueDate:
 *                       type: string
 *                       format: date
 *               projects:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - name
 *                     - description
 *                     - technologies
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
 *                     projectImages:
 *                       type: array
 *                       items:
 *                         type: string
 *     responses:
 *       200:
 *         description: Portfolio created successfully
 *       400:
 *         description: Missing required fields or already exists
 */

router.post("/create-portfolio",uploadProjectImages.array("projectImages",10) ,(req: Request, res: Response) => {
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
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *             properties:
 *               userId:
 *                 type: number
 *               title:
 *                 type: string
 *               tagline:
 *                 type: string
 *               about:
 *                 type: string
 *               skills:
 *                 type: array
 *                 items:
 *                   type: string
 *               languages:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     language:
 *                       type: string
 *                     proficiency:
 *                       type: string
 *                       enum: [normal, good, very-good, excelent]
 *               experience:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     jobTitle:
 *                       type: string
 *                     company:
 *                       type: string
 *                     location:
 *                       type: string
 *                     startDate:
 *                       type: string
 *                       format: date
 *                     endDate:
 *                       type: string
 *                       format: date
 *                     description:
 *                       type: string
 *               education:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     collage:
 *                       type: string
 *                     course:
 *                       type: string
 *                     fieldOfStudy:
 *                       type: string
 *                     startDate:
 *                       type: string
 *                       format: date
 *                     endDate:
 *                       type: string
 *                       format: date
 *                     grade:
 *                       type: string
 *                     location:
 *                       type: string
 *               certifications:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                     institute:
 *                       type: string
 *                     issueDate:
 *                       type: string
 *                       format: date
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
 *                     projectImages:
 *                       type: array
 *                       items:
 *                         type: string
 *     responses:
 *       200:
 *         description: Portfolio updated successfully
 *       404:
 *         description: Portfolio not found
 */

router.put("/update-portfolio",uploadProjectImages.array("projectImages",10) , (req: Request, res: Response) => {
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
