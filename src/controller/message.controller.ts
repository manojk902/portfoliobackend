import { Request, Response } from "express";
import { messageValidationSchema } from "../validators/data.validator";
import { createMessage } from "../service/message.service";
import MessageModel from "../model/message.model";
import { sendMessageNotificationEmail } from "../service/mail.service";

// -----------------------------------------------------------------------------------------CREATE MESSAGE CONTROLLER
export const messageController = async (req: Request, res: Response) => {
    try {
        const parsed = messageValidationSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(403).json({
                status: "Validation error",
                message: "Invalid message inputs",
                errors: parsed.error.format()
            })
        }
        const { senderName, senderEmail, message, portfolioOwnerEmail } = req.body;
       
        const savedData = await createMessage(req.body);

        // Send mail to portfolio owner
        await sendMessageNotificationEmail(portfolioOwnerEmail, senderEmail,senderName, message )

        return res.status(200).json({ status: "success", message: "Message saved and send notification successfully", savedData })
    } catch (error) {
        return res.status(500).json({ status: "error", message: "SERVER_ERROR", error })
    }
}

// ------------------------------------------------------------------------------------------FETCH MESSAGE
export const fetchMessageController = async (req: Request, res: Response) => {
    try {
        const messages = await MessageModel.find();
        if (messages) {
            return res.status(200).json({ status: "success", message: "messages fetched successfully", messages })
        } else {
            return res.status(404).json({ status: "not-found", message: "messages not found", messages })
        }
    } catch (error) {
        return res.status(500).json({status:"error", message:"SERVER ERROR", error})
    }

}