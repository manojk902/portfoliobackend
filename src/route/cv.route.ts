import { Request, Response, Router } from "express";
import { cvController, updateCv, fetchCvById, fetchDefaultCvInfoSet } from "../controller/cv.controller";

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
 *           example: Delhi
 *         pinCode:
 *           type: integer
 *           example: 110001
 *         state:
 *           type: string
 *           example: Delhi
 *         country:
 *           type: string
 *           example: India
 *
 *     SummarySection:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: Summary
 *         data:
 *           type: string
 *           example: Motivated software engineer with 5 years of experience.
 *
 *     Skill:
 *       type: object
 *       properties:
 *         skill:
 *           type: string
 *           example: JavaScript
 *         rating:
 *           type: integer
 *           enum: [1,2,3,4,5]
 *           example: 5
 *     SkillSection:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: Skill
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Skill'
 *
 *     AchievementSection:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: Achievement
 *         data:
 *           type: array
 *           items:
 *             type: string
 *           example: ["Best Employee 2023", "Open Source Contributor"]
 *
 *     InterestSection:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: Interest
 *         data:
 *           type: array
 *           items:
 *             type: string
 *           example: ["Reading", "Traveling"]
 *
 *     Project:
 *       type: object
 *       properties:
 *         name: { type: string, example: Portfolio Website }
 *         description: { type: string, example: A personal portfolio website }
 *         url: { type: string, example: https://mukesh.dev }
 *         technologies:
 *           type: array
 *           items: { type: string }
 *           example: ["React", "Tailwind"]
 *         projectImages:
 *           type: array
 *           items: { type: string }
 *           example: ["https://example.com/proj1.png"]
 *     ProjectSection:
 *       type: object
 *       properties:
 *         name: { type: string, example: Project }
 *         data:
 *           type: array
 *           items: { $ref: '#/components/schemas/Project' }
 *
 *     Experience:
 *       type: object
 *       properties:
 *         jobTitle: { type: string, example: Backend Developer }
 *         company: { type: string, example: TechCorp }
 *         location: { type: string, example: Bangalore }
 *         startDate: { type: string, format: date, example: 2021-01-01 }
 *         endDate: { type: string, format: date, example: 2023-06-30 }
 *         description: { type: string, example: Worked on scalable APIs. }
 *     ExperienceSection:
 *       type: object
 *       properties:
 *         name: { type: string, example: Experience }
 *         data:
 *           type: array
 *           items: { $ref: '#/components/schemas/Experience' }
 *
 *     Education:
 *       type: object
 *       properties:
 *         college: { type: string, example: IIT Delhi }
 *         course: { type: string, example: B.Tech }
 *         fieldOfStudy: { type: string, example: Computer Science }
 *         startDate: { type: string, format: date, example: 2015-08-01 }
 *         endDate: { type: string, format: date, example: 2019-05-15 }
 *         grade: { type: string, example: 8.5 CGPA }
 *         location: { type: string, example: Delhi }
 *     EducationSection:
 *       type: object
 *       properties:
 *         name: { type: string, example: Education }
 *         data:
 *           type: array
 *           items: { $ref: '#/components/schemas/Education' }
 *
 *     Certification:
 *       type: object
 *       properties:
 *         name: { type: string, example: AWS Certified Developer }
 *         institute: { type: string, example: Amazon }
 *         issueDate: { type: string, format: date, example: 2022-02-01 }
 *     CertificationSection:
 *       type: object
 *       properties:
 *         name: { type: string, example: Certification }
 *         data:
 *           type: array
 *           items: { $ref: '#/components/schemas/Certification' }
 *
 *     Language:
 *       type: object
 *       properties:
 *         language: { type: string, example: English }
 *         proficiency:
 *           type: string
 *           enum: [normal, good, very-good, excellent]
 *           example: excellent
 *     LanguageSection:
 *       type: object
 *       properties:
 *         name: { type: string, example: Language }
 *         data:
 *           type: array
 *           items: { $ref: '#/components/schemas/Language' }
 *
 *     Award:
 *       type: object
 *       properties:
 *         title: { type: string, example: Hackathon Winner }
 *         issuer: { type: string, example: Google }
 *         date: { type: string, format: date, example: 2021-11-15 }
 *         description: { type: string, example: Won Google Hackathon }
 *     AwardSection:
 *       type: object
 *       properties:
 *         name: { type: string, example: Award }
 *         data:
 *           type: array
 *           items: { $ref: '#/components/schemas/Award' }
 *
 *     CvInfo:
 *       type: object
 *       required: [firstName]
 *       properties:
 *         isDefault: { type: boolean, example: true }
 *         firstName: { type: string, example: Mukesh }
 *         lastName: { type: string, example: Kumar }
 *         email: { type: string, example: mukesh@example.com }
 *         phoneNo: { type: string, example: "9876543210" }
 *         dob: { type: string, format: date, example: 1998-05-10 }
 *         gender: { type: string, example: Male }
 *         profilePhoto: { type: string, example: https://example.com/photo.jpg }
 *         designation: { type: string, example: Software Engineer }
 *         socialLinks:
 *           type: array
 *           items: { type: string }
 *           example: ["https://linkedin.com/in/mukesh", "https://github.com/mukesh"]
 *         address:
 *           $ref: '#/components/schemas/Address'
 *         sections:
 *           type: array
 *           items:
 *             oneOf:
 *               - $ref: '#/components/schemas/SummarySection'
 *               - $ref: '#/components/schemas/SkillSection'
 *               - $ref: '#/components/schemas/AchievementSection'
 *               - $ref: '#/components/schemas/InterestSection'
 *               - $ref: '#/components/schemas/ProjectSection'
 *               - $ref: '#/components/schemas/ExperienceSection'
 *               - $ref: '#/components/schemas/EducationSection'
 *               - $ref: '#/components/schemas/CertificationSection'
 *               - $ref: '#/components/schemas/LanguageSection'
 *               - $ref: '#/components/schemas/AwardSection'
 *
 *     CV:
 *       type: object
 *       required: [userId, userName, cvInfo]
 *       properties:
 *         userId: { type: integer, example: 123 }
 *         userName: { type: string, example: mukesh123 }
 *         templateInfo:
 *           type: object
 *           properties:
 *             templateName: { type: string, example: defaultCv }
 *             cvInfoId: { type: string, example: uuid-1234 }
 *         cvInfo:
 *           type: array
 *           items: { $ref: '#/components/schemas/CvInfo' }
 */

/**
 * @swagger
 * /create-cv:
 *   post:
 *     summary: Create or Update a CV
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
 *                   example: cv is created successfully!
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



router.get("/defaultCv/:userName",(req:Request, res:Response)=>{
    fetchDefaultCvInfoSet(req, res)
})

export default router;
