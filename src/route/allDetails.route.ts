import { Router, Request, Response } from "express";
import { allDetailsController } from "../controller/allDetails.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: AllDetails
 *   description: Fetch combined data of user, portfolio, and CV
 */

/**
 * @swagger
 * /all-details/{userName}:
 *   get:
 *     summary: Get all details (User, Portfolio, CV) for a given username
 *     tags: [AllDetails]
 *     parameters:
 *       - in: path
 *         name: userName
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique username to fetch all related details
 *     responses:
 *       200:
 *         description: All details fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: All Details found successfully!
 *                 fetcheAllDetails:
 *                   type: object
 *                   properties:
 *                     userDetail:
 *                       type: object
 *                       description: User document from DB
 *                     portfolioDetail:
 *                       type: object
 *                       description: Portfolio document from DB
 *                     cvDetail:
 *                       type: object
 *                       description: CV document from DB
 *       402:
 *         description: No details found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: not found any details
 * 
 *       400:
 *         description: Server error
 */

router.get("/all-details/:userName", (req: Request, res: Response) => {
  allDetailsController(req, res);
});

export default router;
