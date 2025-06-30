import { Request, Response, Router } from "express";
import { registerUser, updateUser, fetchUserByUserId } from "../controller/user.controller";
import { upload } from "../utils/multer";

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
 *         multipart/form-data:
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
 *               - pinCode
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
 *               profilePhoto:
 *                 type: string
 *                 format: binary
 *               designation:
 *                 type: string
 *               city:
 *                 type: string
 *               pinCode:
 *                 type: number
 *               state:
 *                 type: string
 *               country:
 *                 type: string
 *               socialLinks:
 *                 type: array
 *                 items:
 *                   type: string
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

router.post("/register", upload.single("profilePhoto") ,(req: Request, res: Response) => {
    registerUser(req, res)
})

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
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - userId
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
 *               profilePhoto:
 *                 type: string
 *                 format: binary
 *               designation:
 *                 type: string
 *               city:
 *                 type: string
 *               pinCode:
 *                 type: number
 *               state:
 *                 type: string
 *               country:
 *                 type: string
 *               socialLinks:
 *                 type: array
 *                 items:
 *                   type: string
 *               dob:
 *                 type: string
 *                 format: date
 *               gender:
 *                 type: string
 *                 enum: [male, female, other]
 *     responses:
 *       200:
 *         description: User updated successfully
 *       404:
 *         description: User not found
 */

router.put("/update-user", upload.single("profilePhoto"), (req: Request, res: Response) => {
    updateUser(req, res)
})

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
router.get("/user-details/:userName", (req: Request, res: Response) => {
    fetchUserByUserId(req, res)
})

export default router;