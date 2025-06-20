import { Request, Response } from 'express'
import { createUser, findUserByUserId, updateUserByUserId } from '../service/user.service'
import { userValidationSchema } from '../validators/data.validator';


// create user------------------------------------------------------------
export const registerUser = async (req: Request, res: Response) => {
    try {
        const parsed = userValidationSchema.safeParse(req.body)
        if (!parsed.success) {
            return res.status(403).json({
                status: "validation_error",
                message: "invalid user inputes",
                errors: parsed.error.format()
            })
        }

        const { userId } = req.body;

        // ✅ Check for required fields
        if (!userId) {
            return res.status(400).json({ status: "required", message: "User ID is required in body" });
        }

        // ✅ Check if user already exists
        const existing = await findUserByUserId(userId);
        if (existing) {
            return res.status(400).json({ status: "exist", message: "User already exists" });
        }

        // ✅ Create new user
        const user = await createUser(req.body);
        return res.status(201).json({ status: "success", message: "User created successfully!", user });

    } catch (error) {
        return res.status(500).json({ status: "error", message: "Server error", error });
    }
};

// update user---------------------------------------------------------------------------
export const updateUser = async (req: Request, res: Response) => {
    try {
        const { userId } = req.body;
        const updateData = req.body;

        if (!userId) {
            return res.status(400).json({ status: "required", message: "userId is required in body" });
        }

        const updatedUser = await updateUserByUserId(userId, updateData)
        if (!updatedUser) {
            return res.status(404).json({ status: "not-found", message: "User not found" })
        }

        return res.status(200).json({ status: "success", message: "User updated successfully!", user: updatedUser })
    } catch (error) {
        return res.status(500).json({ status: "error", message: "Server error", error });

    }
}