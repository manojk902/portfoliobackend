import { Request, Response } from 'express'
import { portfolioValidationSchema } from '../validators/data.validator'
import { createPortfolio, updatePortfolioByUserId, findPortfolioByUserName } from '../service/portfolio.service'

// ----------------------------------------------------------------------------------CREATE PORTFOLIO
export const portfolioController = async (req: Request, res: Response) => {
    try {
        const parsed = portfolioValidationSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(403).json({
                status: "validation_error",
                message: "invalid portfolio inputes",
                errors: parsed.error.format()
            })
        }

        // check for userId
        const { userName } = req.body;
        if (!userName) {
            return res.status(400).json({ status: "required", message: "User name is required" })
        }

        // check portfolio exist
        const portfolioExist = await findPortfolioByUserName(userName);
        if (portfolioExist) {
            return res.status(201).json({ status: "exist", message: "Portfolio already exist" })
        }

        // create new portfolio
        const portfolio = await createPortfolio(req.body)
        return res.status(200).json({ status: "success", message: "Portfolio created successfully!", portfolio })

    } catch (error) {
        return res.status(500).json({ status: "error", message: "Server error", error })
    }
}

// -----------------------------------------------------------------------------------------UPDATE PORTFOLIO
export const updatePortfolio = async (req: Request, res: Response) => {
    try {
        const { userId } = req.body;
        const updateData = req.body;

        if (!userId) {
            return res.status(400).json({ status: "required", message: "UserId is required in body" })
        }

        const updatedPortfolio = await updatePortfolioByUserId(userId, updateData);
        if (!updatedPortfolio) {
            return res.status(404).json({ status: "not-found", message: "Portfolio not found" })
        }
        return res.status(200).json({ status: "success", message: "Portfolio updated successfully", updatedPortfolio })
    } catch (error) {
        return res.status(500).json({ status: "error", message: "Server error", error })
    }
}

// ----------------------------------------------------------------------------------------PORTFOLIO DETAILS BY ID
export const fetchPortfolioById = async (req: Request, res: Response) => {
    try {
        const { userName } = req.params;
        if (!userName) {
            return res.status(403).json({ status: "required", message: "userName required in param" })
        }
        const fetchedPortfolio = await findPortfolioByUserName(userName);
        if (fetchedPortfolio) {
            return res.status(200).json({ status: "success", message: "Portfolio found successfully!", fetchedPortfolio })
        } else {
            return res.status(402).json({ status: "error", message: "Portfolio not found!", fetchedPortfolio })
        }
    } catch (error) {
        return res.status(400).json({ status: "error", message: "SERVER ERROR", error })

    }
}