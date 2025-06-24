import { Request, Response } from "express";
import UserModel from "../model/user.model";
import { findPortfolioByUserName } from "../service/portfolio.service";
import { findCvByUserName } from "../service/cv.service";

export const getAllUsersDetailsController = async (req: Request, res: Response) => {
    try {
        const allUsers = await UserModel.find();
        const allDetails = await Promise.all(
            allUsers.map(async (user) => {
                const userName = user.userName;
                console.log("username->", userName)
                const [portfolioDetails, cvDetails] = await Promise.all([
                    findPortfolioByUserName(userName),
                    findCvByUserName(userName)
                ])
                return{
                    userName,
                    userDetail:user,
                    portfolioDetails,
                    cvDetails
                }
            })
        )
        if(allDetails ){
            return res.status(200).json({status:"success", message:"All users details founded!", allDetails})
        }else{
            return res.status(403).json({status:"not-found", message:"NOT FOUND : All users detaild not found"})
        }
    } catch (error) {
        return res.status(500).json({ status:"error", message:"SERVER ERROR"})
    }
}