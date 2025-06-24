import { Router } from "express";
import { registerUser, updateUser , fetchUserByUserId} from "../controller/user.controller";

const router = Router();

// -----------------------------------------------------------------------------------REGISTER
/**
 * @swagger
 * tags:
 *   name: User
 *   description: User management APIs
 */

/**
 * @swagger
 * /register:
 *   post:
 *     summary: Register a new user
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - userName
 *               - firstName
 *               - lastName
 *               - email
 *               - phoneNo
 *               - city
 *               - state
 *               - country
 *               - dob
 *               - gender
 *             properties:
 *               userId:
 *                 type: number
 *               userName:
 *                 type: string
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               email:
 *                 type: string
 *               phoneNo:
 *                 type: number
 *               city:
 *                 type: string
 *               state:
 *                 type: string
 *               country:
 *                 type: string
 *               dob:
 *                 type: string
 *                 format: date
 *               gender:
 *                 type: string
 *                 enum: [male, female, other]
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Validation error or user exists
 */
router.post("/register",registerUser)

// -----------------------------------------------------------------------------------------UPDATE
/**
 * @swagger
 * /update-user:
 *   put:
 *     summary: Update user information
 *     tags: [User]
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
 *                 type: string
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               email:
 *                 type: string
 *               phoneNo:
 *                 type: number
 *     responses:
 *       200:
 *         description: User updated successfully
 *       404:
 *         description: User not found
 */
router.put("/update-user",updateUser)

// -----------------------------------------------------------------------------------------FETCH
/**
 * @swagger
 * /user-details/{userName}:
 *   get:
 *     summary: Fetch user by username
 *     tags: [User]
 *     parameters:
 *       - in: path
 *         name: userName
 *         required: true
 *         schema:
 *           type: string
 *         description: Username of the user
 *     responses:
 *       200:
 *         description: User found
 *       404:
 *         description: User not found
 */
router.get("/user-details/:userName", fetchUserByUserId)

export default router;