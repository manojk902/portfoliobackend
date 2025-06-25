import { Request, Response, Router } from "express";
import { getAllUsersDetailsController } from "../controller/allUsersDetails.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: AllUsers
 *     description: Fetch all users with their full details
 */

/**
 * @swagger
 * /all-users-details:
 *   get:
 *     summary: Get all users with full details (user, portfolio, CV)
 *     tags: [AllUsers]
 *     responses:
 *       200:
 *         description: List of all users with their details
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
 *                   example: All users details founded!
 *                 allDetails:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       userName:
 *                         type: string
 *                       userDetail:
 *                         type: object
 *                       portfolioDetails:
 *                         type: object
 *                       cvDetails:
 *                         type: object
 */
router.get("/all-users-details", (req:Request, res:Response)=>{
getAllUsersDetailsController(req, res)
} );

export default router;
