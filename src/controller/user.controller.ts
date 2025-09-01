import { Request, Response } from 'express'
import { createUser, findUserByUserName, updateUserByUserId } from '../service/user.service'
import { userValidationSchema } from '../validators/data.validator';
import { createCv } from '../service/cv.service';
import { v4 as uuidv4 } from "uuid";
import { uploadToCloudinary } from '../utils/cloudinaryUpload';


// --------------------------------------------------------------------------------------CREATE USER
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

        const { userName } = req.body;
        const userData = req.body
        const imageFile = req.file;

        if (imageFile) {
            const cloudinaryResult = await uploadToCloudinary(imageFile.buffer, "profile_photos")
            userData.profilePhoto = cloudinaryResult.secure_url;
        }

        // ✅ Check for required fields
        if (!userName) {
            return res.status(400).json({ status: "required", message: "User Name is required in body" });
        }

        // ✅ Check if user already exists
        const existing = await findUserByUserName(userName);
        if (existing) {
            return res.status(400).json({ status: "exist", message: "User already exists" });
        }

        // ✅ Create new user
        const user = await createUser(userData);
        const cvInfoId = uuidv4();

        await createCv({
            userId: user.userId,
            userName: user.userName,
            templateInfo: {
                templateName:"defaultCv",
                cvInfoId:cvInfoId
            },
            cvInfo: [{
                cvInfoId:cvInfoId,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                phoneNo: user.phoneNo,
                designation:user.designation,
                dob: user.dob,
                gender: user.gender,
                profilePhoto:user.profilePhoto
            }]
        })
        return res.status(201).json({ status: "success", message: "User created successfully!", user });

    } catch (error) {
        return res.status(500).json({ status: "error", message: "Server error", error });
    }
};

// ------------------------------------------------------------------------------------------UPDATE USER
export const updateUser = async (req: Request, res: Response) => {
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
        const updateData = req.body;
        const imageFile = req.file;
        if (imageFile) {
            const cloudinaryResult = await uploadToCloudinary(imageFile.buffer, "profile_photos")
            updateData.profilePhoto = cloudinaryResult.secure_url;
        }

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


// --------------------------------------------------------------------------------------FETCH USER BY ID
export const fetchUserByUserId = async (req: Request, res: Response) => {
    try {
        const { userName } = req.params;
        if (!userName) {
            return res.status(403).json({ status: "required", message: "userName required in param" })
        }
        const fetchedUsed = await findUserByUserName(userName);
        if (fetchedUsed) {
            return res.status(200).json({ status: "success", message: "User found successfully!", fetchedUsed })
        } else {
            return res.status(402).json({ status: "error", message: "User not found!", fetchedUsed })
        }


    } catch (error) {
        return res.status(400).json({ status: "error", message: "SERVER ERROR", error })

    }
}