import {Request, Response} from 'express'
import { portfolioValidationSchema } from '../validators/data.validator'
import { createPortfolio, updatePortfolioByUserId , findPortfolioByUserId} from '../service/portfolio.service'

export const portfolioController = async(req:Request, res:Response)=>{
    try {
        const parsed = portfolioValidationSchema.safeParse(req.body);
        if(!parsed.success){
            return res.status(403).json({
                status: "validation_error",
                message: "invalid portfolio inputes",
                errors: parsed.error.format()
            })
        }

        // check for userId
        const {userId} = req.body;
        if(!userId){
            return res.status(400).json({status:"required", message:"User id is required"})
        }
        
        // check portfolio exist
        const portfolioExist = await findPortfolioByUserId(userId);
        if(portfolioExist){
            return res.status(200).json({status:"exist", message:"Portfolio already exist"})
        }

        // create new portfolio
        const portfolio =await createPortfolio(req.body)
        return res.status(200).json({status:"success", message:"Portfolio created successfully!", portfolio})

    } catch (error) {
        return res.status(500).json({status:"error", message:"Server error", error})
    }
}


export const updatePortfolio = async (req:Request, res:Response)=>{
    try {
        const {userId} = req.body;
        const updateData = req.body;

        if(!userId){
            return res.status(400).json({status:"required", message:"UserId is required in body"})
        }

        const  updatedPortfolio = await updatePortfolioByUserId(userId, updateData);
        if(!updatedPortfolio){
            return res.status(404).json({status:"not-found", message:"Portfolio not found"})
        }
        return res.status(200).json({status:"success", message:"Portfolio updated successfully", updatedPortfolio})
    } catch (error) {
        return res.status(500).json({status:"error", message:"Server error", error})
    }
}