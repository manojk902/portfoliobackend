import { Router, Request, Response } from "express";
import { fetchMessageController, messageController } from "../controller/message.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Message
 *     description: APIs for creating and retrieving portfolio messages
 */


/**
 * @swagger
 * /create-message:
 *   post:
 *     summary: Send a message to a portfolio owner
 *     tags: [Message]
 *     description: Save a message and send a notification email to the portfolio owner.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - senderName
 *               - senderEmail
 *               - message
 *               - portfolioOwnerEmail
 *             properties:
 *               senderName:
 *                 type: string
 *                 example: "John Doe"
 *               senderEmail:
 *                 type: string
 *                 format: email
 *                 example: "john@example.com"
 *               message:
 *                 type: string
 *                 example: "Hi, I really liked your portfolio. Let's connect!"
 *               portfolioOwnerEmail:
 *                 type: string
 *                 format: email
 *                 example: "mukesh.scroffice@gmail.com"
 *     responses:
 *       200:
 *         description: Message saved and notification sent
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
 *                   example: Message saved and send notification successfully
 *                 savedData:
 *                   $ref: '#/components/schemas/Message'
 *       403:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: Validation error
 *                 message:
 *                   type: string
 *                   example: Invalid message inputs
 *       500:
 *         description: Internal server error
 */
router.post("/create-message", (req: Request, res: Response) => {
  messageController(req, res);
});

/**
 * @swagger
 * /fetch-messages:
 *   get:
 *     summary: Retrieve all messages
 *     tags: [Message]
 *     description: Fetch all messages sent through the portfolio.
 *     responses:
 *       200:
 *         description: Messages fetched successfully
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
 *                   example: messages fetched successfully
 *                 messages:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Message'
 *       404:
 *         description: No messages found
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
 *                   example: messages not found
 *       500:
 *         description: Internal server error
 */
router.get("/fetch-messages", (req: Request, res: Response) => {
  fetchMessageController(req, res);
});

export default router;
