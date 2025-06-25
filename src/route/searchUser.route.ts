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
 *     summary: Search users by name or email
 *     tags: [SearchUser]
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         required: false
 *         description: Name of the user to search
 *       - in: query
 *         name: email
 *         schema:
 *           type: string
 *         required: false
 *         description: Email of the user to search
 *     responses:
 *       200:
 *         description: Users found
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
 *       403:
 *         description: Missing query parameters
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: required
 *                 message:
 *                   type: string
 *                   example: name or email is required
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
