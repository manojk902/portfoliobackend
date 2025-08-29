import { Request, Response, Router } from "express";
import { searchUsersController } from "../controller/searchUser.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: SearchUser
 *   description: Search for users by name or email
 */
/**
 * @swagger
 * /search-user:
 *   get:
 *     summary: Search users by multiple fields or return all users
 *     tags: [SearchUser]
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         required: false
 *         description: Search by user's first or last name (partial match)
 *       - in: query
 *         name: email
 *         schema:
 *           type: string
 *         required: false
 *         description: Search by user's email (partial match)
 *       - in: query
 *         name: userName
 *         schema:
 *           type: string
 *         required: false
 *         description: Search by username (partial match)
 *       - in: query
 *         name: designation
 *         schema:
 *           type: string
 *         required: false
 *         description: Search by designation (partial match)
 *       - in: query
 *         name: city
 *         schema:
 *           type: string
 *         required: false
 *         description: Search by city (partial match)
 *       - in: query
 *         name: state
 *         schema:
 *           type: string
 *         required: false
 *         description: Search by state (partial match)
 *       - in: query
 *         name: country
 *         schema:
 *           type: string
 *         required: false
 *         description: Search by country (partial match)
 *       - in: query
 *         name: gender
 *         schema:
 *           type: string
 *           enum: [male, female, other]
 *         required: false
 *         description: Search by gender
 *     responses:
 *       200:
 *         description: Users found (or all users if no query provided)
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
 *                   example: User(s) found
 *                 searchedUser:
 *                   type: array
 *                   items:
 *                     type: object
 *                     description: User object
 *       404:
 *         description: No user found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: not-found
 *                 message:
 *                   type: string
 *                   example: User not found
 *       500:
 *         description: Server error
 */

router.get("/search-user", (req: Request, res: Response) => {
    searchUsersController(req, res)
});

export default router;
