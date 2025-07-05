import { Request, Response, Router } from "express";
import { cvController, updateCv, fetchCvById } from "../controller/cv.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: CV
 *   description: CV management APIs
 */

/**
 * @swagger
 * /create-cv:
 *   post:
 *     summary: Create a new CV
 *     tags: [CV]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - userName
 *               - summary
 *               - experience
 *               - education
 *               - skills
 *               - languages
 *               - achievements
 *             properties:
 *               userId:
 *                 type: number
 *               userName:
 *                 type: string
 *               summary:
 *                 type: string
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
 *               skills:
 *                 type: array
 *                 items:
 *                   type: string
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
 *               interests:
 *                 type: array
 *                 items:
 *                   type: string
 *               achievements:
 *                 type: array
 *                 items:
 *                   type: string
 *               awards:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     title:
 *                       type: string
 *                     issuer:
 *                       type: string
 *                     date:
 *                       type: string
 *                       format: date
 *                     description:
 *                       type: string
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
 *         description: CV created successfully
 *       400:
 *         description: Validation failed or already exists
 */

router.post("/create-cv", (req: Request, res: Response) => {
    cvController(req, res)
});

/**
 * @swagger
 * /update-cv:
 *   put:
 *     summary: Update an existing CV
 *     tags: [CV]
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
 *               summary:
 *                 type: string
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
 *               skills:
 *                 type: array
 *                 items:
 *                   type: string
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
 *               interests:
 *                 type: array
 *                 items:
 *                   type: string
 *               achievements:
 *                 type: array
 *                 items:
 *                   type: string
 *               awards:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     title:
 *                       type: string
 *                     issuer:
 *                       type: string
 *                     date:
 *                       type: string
 *                       format: date
 *                     description:
 *                       type: string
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
 *         description: CV updated successfully
 *       404:
 *         description: CV not found
 */

router.put("/update-cv", (req: Request, res: Response) => {
    updateCv(req, res)
});

/**
 * @swagger
 * /cv-details/{userName}:
 *   get:
 *     summary: Get a CV by username
 *     tags: [CV]
 *     parameters:
 *       - in: path
 *         name: userName
 *         required: true
 *         schema:
 *           type: string
 *         description: The user's unique username
 *     responses:
 *       200:
 *         description: CV found
 *       404:
 *         description: CV not found
 */
router.get("/cv-details/:userName", (req: Request, res: Response) => {
    fetchCvById(req, res)
});

export default router;
