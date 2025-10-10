import { Request, Response, Router } from "express";
import { searchUsersController } from "../controller/searchUser.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: SearchUser
 *   description: Search for users across multiple fields
 */
/**
 * @swagger
 * /search-user:
 *   get:
 *     summary: Search users across multiple fields (name, email, username, etc.)
 *     tags: [SearchUser]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         required: false
 *         description: "Search term to match against multiple fields (firstName, lastName, email, userName, designation, city, state, country, gender)"
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *         required: false
 *         description: "Maximum number of users to return (default: 10)"
 *     responses:
 *       200:
 *         description: "User(s) found"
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
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 651e8f3a4a8c7d1d2f7b1234
 *                       firstName:
 *                         type: string
 *                         example: John
 *                       lastName:
 *                         type: string
 *                         example: Doe
 *                       email:
 *                         type: string
 *                         example: john.doe@example.com
 *                       userName:
 *                         type: string
 *                         example: johndoe
 *                       city:
 *                         type: string
 *                         example: New York
 *                       country:
 *                         type: string
 *                         example: USA
 *                       gender:
 *                         type: string
 *                         example: male
 *       404:
 *         description: "No users found"
 *       500:
 *         description: "Server error"
 */

router.get("/search-user", (req: Request, res: Response) => {
  searchUsersController(req, res);
});

export default router;
