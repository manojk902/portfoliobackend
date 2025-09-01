import { Request, Response } from 'express'
import { portfolioValidationSchema } from '../validators/data.validator'
import { createPortfolio, updatePortfolioByUserId, findPortfolioByUserName } from '../service/portfolio.service'
import { uploadToCloudinary } from '../utils/cloudinaryUpload';

// ----------------------------------------------------------------------------------CREATE PORTFOLIO
export const portfolioController = async (req: Request, res: Response) => {
    try {
        const { userName, projects, education, languages, experience, certifications, skills } = req.body;

        const parsedProjects = typeof projects === "string" ? JSON.parse(projects) : projects;
        const parsedEducation = typeof education === "string" ? JSON.parse(education) : education;
        const parsedLanguages = typeof languages === "string" ? JSON.parse(languages) : languages;
        const parsedExperience = typeof experience === "string" ? JSON.parse(experience) : experience;
        const parsedCertification = typeof certifications === "string" ? JSON.parse(certifications) : certifications;
        const parsedSkills = typeof skills === "string" ? JSON.parse(skills) : skills;

        const parsed = portfolioValidationSchema.safeParse({
            ...req.body,
            userId: Number(req.body.userId),
            projects: parsedProjects,
            education: parsedEducation,
            languages: parsedLanguages,
            experience: parsedExperience,
            certifications: parsedCertification,
            skills: parsedSkills,
        });

        if (!parsed.success) {
            return res.status(403).json({
                status: "validation_error",
                message: "Invalid portfolio inputs",
                errors: parsed.error.format(),
            });
        }

        if (!userName) {
            return res.status(400).json({ status: "required", message: "User name is required" });
        }

        const portfolioExist = await findPortfolioByUserName(userName);
        if (portfolioExist) {
            return res.status(201).json({ status: "exist", message: "Portfolio already exists" });
        }

        const files = req.files as Express.Multer.File[];
        let imageUrls: string[] = [];

        if (files && files.length > 0) {
            const uploaded = await Promise.all(
                files.map((file) => uploadToCloudinary(file.buffer, "project_images"))
            );
            imageUrls = uploaded.map((img) => img.secure_url);
        }

        if (parsedProjects?.length > 0 && imageUrls.length > 0) {
            parsedProjects[0].projectImages = [
                ...(parsedProjects[0].projectImages || []),
                ...imageUrls,
            ];
        }

        const portfolio = await createPortfolio({
            ...req.body,
            projects: parsedProjects,
        });

        return res.status(200).json({
            status: "success",
            message: "Portfolio created successfully!",
            portfolio,
        });
    } catch (error) {
        return res.status(500).json({ status: "error", message: "Server error", error });
    }
};



// -----------------------------------------------------------------------------------------UPDATE PORTFOLIO
export const updatePortfolio = async (req: Request, res: Response) => {
    try {
        const { userId, projects, education, languages, experience, certifications, skills } = req.body;
        if (!userId) {
            return res.status(400).json({ status: "required", message: "UserId is required in body" });
        }

        const parsedProjects = typeof projects === "string" ? JSON.parse(projects) : projects;
        const parsedEducation = typeof education === "string" ? JSON.parse(education) : education;
        const parsedLanguages = typeof languages === "string" ? JSON.parse(languages) : languages;
        const parsedExperience = typeof experience === "string" ? JSON.parse(experience) : experience;
        const parsedCertification = typeof certifications === "string" ? JSON.parse(certifications) : certifications;
        const parsedSkills = typeof skills === "string" ? JSON.parse(skills) : skills;

        const parsed = portfolioValidationSchema.safeParse({
            ...req.body,
            userId: Number(req.body.userId),
            projects: parsedProjects,
            education: parsedEducation,
            languages: parsedLanguages,
            experience: parsedExperience,
            certifications: parsedCertification,
            skills: parsedSkills,
        });

        if (!parsed.success) {
            return res.status(403).json({
                status: "validation_error",
                message: "Invalid portfolio inputs",
                errors: parsed.error.format(),
            });
        }

        const files = req.files as Express.Multer.File[];
        let imageUrls: string[] = [];

        if (files && files.length > 0) {
            const uploaded = await Promise.all(
                files.map((file) => uploadToCloudinary(file.buffer, "project_images"))
            );
            imageUrls = uploaded.map((img) => img.secure_url);
        }

        if (parsedProjects?.length > 0 && imageUrls.length > 0) {
            parsedProjects[0].projectImages = [
                ...(parsedProjects[0].projectImages || []),
                ...imageUrls,
            ];
        }


        const updatedPortfolio = await updatePortfolioByUserId(userId, {
            ...req.body,
            userId: Number(req.body.userId),
            projects: parsedProjects,
            education: parsedEducation,
            languages: parsedLanguages,
            experience: parsedExperience,
            certifications: parsedCertification,
            skills: parsedSkills
        });

        if (!updatedPortfolio) {
            return res.status(404).json({ status: "not-found", message: "Portfolio not found" });
        }

        return res.status(200).json({
            status: "success",
            message: "Portfolio updated successfully",
            updatedPortfolio,
        });
    } catch (error) {
        return res.status(500).json({ status: "error", message: "Server error", error });
    }
};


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