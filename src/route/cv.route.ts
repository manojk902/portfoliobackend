import { Request, Response, Router } from "express";
import { cvController, updateCv, fetchCvById } from "../controller/cv.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: CV
 *   description: CV management APIs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Address:
 *       type: object
 *       properties:
 *         city:
 *           type: string
 *         pinCode:
 *           type: number
 *         state:
 *           type: string
 *         country:
 *           type: string
 *     SummarySection:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           enum: [Summary]
 *         data:
 *           type: string
 *     Skills:
 *       type: object
 *       properties:
 *         skill: { type: string }
 *         rating:
 *           type: number
 *           enum: [1, 2, 3, 4, 5]
 *     SkillsSection:
 *       type: object
 *       properties:
 *         name: { type: string, enum: [Skills] }
 *         data:
 *           type: array
 *           items: { $ref: '#/components/schemas/Skills' }
 *     AchievementsSection:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           enum: [Achievement]
 *         data:
 *           type: array
 *           items:
 *             type: string
 *     InterestsSection:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           enum: [Interest]
 *         data:
 *           type: array
 *           items:
 *             type: string
 *     Project:
 *       type: object
 *       properties:
 *         name: { type: string }
 *         description: { type: string }
 *         url: { type: string }
 *         technologies:
 *           type: array
 *           items: { type: string }
 *         projectImages:
 *           type: array
 *           items: { type: string }
 *     ProjectSection:
 *       type: object
 *       properties:
 *         name: { type: string, enum: [Project] }
 *         data:
 *           type: array
 *           items: { $ref: '#/components/schemas/Project' }
 *     Experience:
 *       type: object
 *       properties:
 *         jobTitle: { type: string }
 *         company: { type: string }
 *         location: { type: string }
 *         startDate: { type: string, format: date-time }
 *         endDate: { type: string, format: date-time }
 *         description: { type: string }
 *     ExperienceSection:
 *       type: object
 *       properties:
 *         name: { type: string, enum: [Experience] }
 *         data:
 *           type: array
 *           items: { $ref: '#/components/schemas/Experience' }
 *     Education:
 *       type: object
 *       properties:
 *         college: { type: string }
 *         course: { type: string }
 *         fieldOfStudy: { type: string }
 *         startDate: { type: string, format: date-time }
 *         endDate: { type: string, format: date-time }
 *         grade: { type: string }
 *         location: { type: string }
 *     EducationSection:
 *       type: object
 *       properties:
 *         name: { type: string, enum: [Education] }
 *         data:
 *           type: array
 *           items: { $ref: '#/components/schemas/Education' }
 *     Certification:
 *       type: object
 *       properties:
 *         name: { type: string }
 *         institute: { type: string }
 *         issueDate: { type: string, format: date-time }
 *     CertificationSection:
 *       type: object
 *       properties:
 *         name: { type: string, enum: [Certification] }
 *         data:
 *           type: array
 *           items: { $ref: '#/components/schemas/Certification' }
 *     Languages:
 *       type: object
 *       properties:
 *         language: { type: string }
 *         proficiency:
 *           type: string
 *           enum: [normal, good, very-good, excellent]
 *     LanguagesSection:
 *       type: object
 *       properties:
 *         name: { type: string, enum: [Language] }
 *         data:
 *           type: array
 *           items: { $ref: '#/components/schemas/Languages' }
 *     Award:
 *       type: object
 *       properties:
 *         title: { type: string }
 *         issuer: { type: string }
 *         date: { type: string, format: date-time }
 *         description: { type: string }
 *     AwardSection:
 *       type: object
 *       properties:
 *         name: { type: string, enum: [Award] }
 *         data:
 *           type: array
 *           items: { $ref: '#/components/schemas/Award' }
 *     CvInfo:
 *       type: object
 *       required: [firstName]
 *       properties:
 *         isDefault: { type: boolean }
 *         cvInfoId: { type: string }
 *         firstName: { type: string }
 *         lastName: { type: string }
 *         email: { type: string }
 *         phoneNo:
 *           oneOf:
 *             - type: string
 *             - type: number
 *         dob: { type: string, format: date-time }
 *         gender: { type: string }
 *         profilePhoto: { type: string }
 *         designation: { type: string }
 *         socialLinks:
 *           type: array
 *           items: { type: string }
 *         address: { $ref: '#/components/schemas/Address' }
 *         sections:
 *           type: array
 *           items:
 *             oneOf:
 *               - $ref: '#/components/schemas/SummarySection'
 *               - $ref: '#/components/schemas/SkillsSection'
 *               - $ref: '#/components/schemas/AchievementsSection'
 *               - $ref: '#/components/schemas/InterestsSection'
 *               - $ref: '#/components/schemas/ProjectSection'
 *               - $ref: '#/components/schemas/ExperienceSection'
 *               - $ref: '#/components/schemas/EducationSection'
 *               - $ref: '#/components/schemas/CertificationSection'
 *               - $ref: '#/components/schemas/LanguagesSection'
 *               - $ref: '#/components/schemas/AwardSection'
 *         createdAt: { type: string, format: date-time }
 *         updatedAt: { type: string, format: date-time }
 *     CV:
 *       type: object
 *       required: [userId, userName, cvInfo]
 *       properties:
 *         userId: { type: integer }
 *         userName: { type: string }
 *         cvTemplateId: { type: string, default: defaultCv }
 *         cvInfo:
 *           type: array
 *           items: { $ref: '#/components/schemas/CvInfo' }
 *
 * /create-cv:
 *   post:
 *     summary: Create or update a CV
 *     description: Creates a new CV if it does not exist, otherwise appends CV info for the given user.
 *     tags: [CV]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CV'
 *     responses:
 *       200:
 *         description: CV created or updated successfully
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
 *                 cv:
 *                   $ref: '#/components/schemas/CV'
 *       400:
 *         description: Missing required fields
 *       403:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/create-cv", (req: Request, res: Response) => {
  cvController(req, res);
});


/**
 * @swagger
 * /update-cv:
 *   put:
 *     summary: Update an existing CV
 *     tags: [CV]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *             properties:
 *               userId:
 *                 type: number
 *               summary:
 *                 type: string
 *               experience:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     jobTitle:
 *                       type: string
 *                     company:
 *                       type: string
 *                     location:
 *                       type: string
 *                     startDate:
 *                       type: string
 *                       format: date
 *                     endDate:
 *                       type: string
 *                       format: date
 *                     description:
 *                       type: string
 *               education:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     collage:
 *                       type: string
 *                     course:
 *                       type: string
 *                     fieldOfStudy:
 *                       type: string
 *                     startDate:
 *                       type: string
 *                       format: date
 *                     endDate:
 *                       type: string
 *                       format: date
 *                     grade:
 *                       type: string
 *                     location:
 *                       type: string
 *               skills:
 *                 type: array
 *                 items:
 *                   type: string
 *               certifications:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                     institute:
 *                       type: string
 *                     issueDate:
 *                       type: string
 *                       format: date
 *               languages:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     language:
 *                       type: string
 *                     proficiency:
 *                       type: string
 *                       enum: [normal, good, very-good, excelent]
 *               interests:
 *                 type: array
 *                 items:
 *                   type: string
 *               achievements:
 *                 type: array
 *                 items:
 *                   type: string
 *               awards:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     title:
 *                       type: string
 *                     issuer:
 *                       type: string
 *                     date:
 *                       type: string
 *                       format: date
 *                     description:
 *                       type: string
 *               projects:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                     description:
 *                       type: string
 *                     url:
 *                       type: string
 *                     technologies:
 *                       type: array
 *                       items:
 *                         type: string
 *                     projectImages:
 *                       type: array
 *                       items:
 *                         type: string
 *     responses:
 *       200:
 *         description: CV updated successfully
 *       404:
 *         description: CV not found
 */

router.put("/update-cv", (req: Request, res: Response) => {
    updateCv(req, res)
});

/**
 * @swagger
 * /cv-details/{userName}:
 *   get:
 *     summary: Get a CV by username
 *     tags: [CV]
 *     parameters:
 *       - in: path
 *         name: userName
 *         required: true
 *         schema:
 *           type: string
 *         description: The user's unique username
 *     responses:
 *       200:
 *         description: CV found
 *       404:
 *         description: CV not found
 */
router.get("/cv-details/:userName", (req: Request, res: Response) => {
    fetchCvById(req, res)
});

export default router;
