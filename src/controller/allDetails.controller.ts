import { Request, Response } from "express";
import { findAllDetails } from "../service/allDetails.service";

export const allDetailsController = async (req: Request, res: Response) => {
    try {
        const { userName } = req.params;
        if (!userName) {
            return res.status(403).json({ status: "required", message: "userName required in param" })
        }
        const fetcheAllDetails = await findAllDetails(userName);
        const {userDetail, portfolioDetail, cvDetail} = fetcheAllDetails
        if (userDetail && portfolioDetail && cvDetail) {
            return res.status(200).json({ status: "success", message: "All Details found successfully!", fetcheAllDetails })
        } else {
            return res.status(402).json({ status: "error", message: " not found any details", fetcheAllDetails })
        }

    } catch (error) {
        return res.status(400).json({ status: "error", message: "SERVER ERROR", error })

    }
}