import { Request, Response } from "express";
import UserModel from "../model/user.model";
import { findPortfolioByUserName } from "../service/portfolio.service";
import { findCvByUserName } from "../service/cv.service";
import { equal } from "assert";

export const getAllUsersDetailsController = async (req: Request, res: Response) => {
    try {
        const {name, email, designation, city, state, country, sortBy="createdAt", sortOrder = "desc"} = req.query;

        // Filters
        const filters : any={};
        if (name){
            filters.$or= [
                {firstName:{ $regex : name, $options:"i"}},
                {lastName : { $regex : name, $options:"i"}}
            ]
        }
        if(email){
            filters.email = {$regex:email, $options:"i"}
        }
        if(designation){
            filters.designation = {$regex:designation, $options:"i"}
        }
        if(city){
            filters.city = {$regex:city, $options:"i"}
        }
        if(state){
            filters.state = {$regex:state, $options:"i"}
        }
       if(country){
            filters.country = {$regex:country, $options:"i"}
        }
        if(country){
            filters.country = {$regex:country, $options:"i"}
        }

        // Sort
        const sort : any ={};
        sort[sortBy as string] = sortOrder === "asc" ? 1 : -1;

        const allUsers = await UserModel.find(filters).sort(sort);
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