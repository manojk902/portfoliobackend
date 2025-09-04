import { Request, Response, Router } from "express";
import { cvController, updateCv, fetchCvById, fetchDefaultCvInfoSet, updateDefaultCvInfoId, updateCvInfoSet, deleteCvInfoSet, fetchSingleCvInfoSet } from "../controller/cv.controller";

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

/**
 * @swagger
 * /defaultCv/{userName}:
 *   get:
 *     summary: Fetch default CV Info for a user
 *     description: >
 *       Returns the default CV info object along with its template name and cvInfoId 
 *       for the given user, based on the value stored in `templateInfo.cvInfoId`.
 *     tags:
 *       - CV
 *     parameters:
 *       - in: path
 *         name: userName
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique username of the user whose default CVInfo should be fetched.
 *     responses:
 *       200:
 *         description: Successfully fetched default CV info.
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
 *                   example: CvInfo found successfully
 *                 fetchedCvInfo:
 *                   type: object
 *                   properties:
 *                     templateName:
 *                       type: string
 *                       example: "ModernTemplate"
 *                     cvInfoId:
 *                       type: string
 *                       example: "uuid-12345"
 *                     defaultCvInfo:
 *                       type: object
 *                       properties:
 *                         cvInfoId:
 *                           type: string
 *                           example: "uuid-12345"
 *                         firstName:
 *                           type: string
 *                           example: "Mukesh"
 *                         lastName:
 *                           type: string
 *                           example: "Kumar"
 *                         email:
 *                           type: string
 *                           example: "mukesh@example.com"
 *       402:
 *         description: Default CV info not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: CvInfo not found
 *       403:
 *         description: userName param missing.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: required
 *                 message:
 *                   type: string
 *                   example: userName required in param
 *       400:
 *         description: Server error occurred.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: SERVER ERROR
 */
router.get("/defaultCv/:userName",(req:Request, res:Response)=>{
    fetchDefaultCvInfoSet(req, res)
})


/**
 * @swagger
 * /updateDefaultCvId:
 *   put:
 *     summary: Update default CV Info ID for a user
 *     description: >
 *       Sets the `templateInfo.cvInfoId` field for a given user, making that CVInfo
 *       the default in their profile.
 *     tags:
 *       - CV
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - cvInfoId
 *             properties:
 *               userId:
 *                 type: integer
 *                 example: 101
 *               templateName:
 *                 type: string
 *                 example: Cv1
 *               cvInfoId:
 *                 type: string
 *                 example: "uuid-12345"
 *     responses:
 *       200:
 *         description: Successfully updated default CV Info ID.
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
 *                   example: Default cvInfo updated successfully
 *                 updatedCvInfoId:
 *                   type: object
 *                   description: Updated CV document from MongoDB
 *                   properties:
 *                     userId:
 *                       type: integer
 *                       example: 101
 *                     templateInfo:
 *                       type: object
 *                       properties:
 *                         templateName:
 *                           type: string
 *                           example: "defaultCv"
 *                         cvInfoId:
 *                           type: string
 *                           example: "uuid-12345"
 *       403:
 *         description: Validation error (invalid/missing inputs).
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: validation_error
 *                 message:
 *                   type: string
 *                   example: invalid cvInfoValidation inputes
 *       404:
 *         description: User or CVInfo not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: User or cvInfoId not found
 *       500:
 *         description: Server error occurred.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: SERVER ERROR
 */
router.put("/updateDefaultCvId",(req:Request, res:Response)=>{
    updateDefaultCvInfoId(req, res)
})


/**
 * @swagger
 * /updateCvInfoSet:
 *   put:
 *     summary: Update a CV info set for a user
 *     description: Updates a specific CV information set by `cvInfoId` for the given `userId`.
 *     tags:
 *       - CV Info
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - cvInfoId
 *               - updateCvInfoSet
 *             properties:
 *               userId:
 *                 type: integer
 *                 example: 123
 *               cvInfoId:
 *                 type: string
 *                 example: "e7a1b4c2-3456-7890-abcd-1234567890ef"
 *               updateCvInfoSet:
 *                 type: object
 *                 description: Fields to update in the CV info set. All fields optional.
 *                 properties:
 *                   firstName:
 *                     type: string
 *                     example: "John"
 *                   lastName:
 *                     type: string
 *                     example: "Doe"
 *                   email:
 *                     type: string
 *                     example: "john.doe@example.com"
 *                   phoneNo:
 *                     oneOf:
 *                       - type: string
 *                       - type: number
 *                     example: "+1234567890"
 *                   dob:
 *                     type: string
 *                     format: date
 *                     example: "1990-05-20"
 *                   gender:
 *                     type: string
 *                     example: "Male"
 *                   profilePhoto:
 *                     type: string
 *                     example: "https://example.com/photo.jpg"
 *                   designation:
 *                     type: string
 *                     example: "Software Engineer"
 *                   socialLinks:
 *                     type: array
 *                     items:
 *                       type: string
 *                     example: ["https://linkedin.com/in/johndoe", "https://github.com/johndoe"]
 *                   address:
 *                     type: object
 *                     properties:
 *                       street:
 *                         type: string
 *                         example: "123 Main St"
 *                       city:
 *                         type: string
 *                         example: "New York"
 *                       state:
 *                         type: string
 *                         example: "NY"
 *                       zip:
 *                         type: string
 *                         example: "10001"
 *                   sections:
 *                     type: array
 *                     description: CV sections like education, experience, skills, etc.
 *                     items:
 *                       type: object
 *                       properties:
 *                         name:
 *                           type: string
 *                           example: "Experience"
 *                         data:
 *                           type: string
 *                           example: "Worked as a developer for 5 years"
 *     responses:
 *       200:
 *         description: CV info set updated successfully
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
 *                   example: cvInfo updated successfully
 *                 updatedCvInfo:
 *                   $ref: '#/components/schemas/CvInfo'
 *       403:
 *         description: Validation error
 *       404:
 *         description: User or cvInfo not found
 *       500:
 *         description: Server error
 */
router.put("/updateCvInfoSet",(req:Request, res:Response)=>{
    updateCvInfoSet(req, res)
})


/**
 * @swagger
 * /deleteCvInfoSet:
 *   delete:
 *     summary: Delete a specific cvInfo for a user
 *     description: Deletes a cvInfo by its `cvInfoId` for a given `userId`. Returns the remaining cvInfo list. 
 *       If the cvInfo is set as the default, it cannot be deleted until another cvInfo is marked as default.
 *     tags:
 *       - CV Info
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - cvInfoId
 *             properties:
 *               userId:
 *                 type: integer
 *                 example: 101
 *               cvInfoId:
 *                 type: string
 *                 example: "cv_123456"
 *     responses:
 *       200:
 *         description: cvInfo deleted successfully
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
 *                   example: cvInfo deleted successfully
 *                 updatedCv:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       cvInfoId:
 *                         type: string
 *                         example: cv_987654
 *                       title:
 *                         type: string
 *                         example: Frontend Developer CV
 *                       description:
 *                         type: string
 *                         example: Focused on React.js and frontend skills
 *       400:
 *         description: Unable to delete default CV or invalid input
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Unable to delete default CV. Please change the default CV first.
 *       403:
 *         description: Validation error in request body
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: validation_error
 *                 message:
 *                   type: string
 *                   example: invalid cvInfo inputs
 *       404:
 *         description: User or cvInfo not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: not-found
 *                 message:
 *                   type: string
 *                   example: User or cvInfo not found
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Server error
 */

router.delete("/deleteCvInfoSet",(req:Request, res:Response)=>{
    deleteCvInfoSet(req, res)
})


/**
 * @swagger
 * /getSingleCv/{userName}/{cvInfoId}:
 *   get:
 *     summary: Get a single CV info by userName and cvInfoId
 *     description: Returns a specific CV object from the user's `cvInfo` array.
 *     tags:
 *       - CV
 *     parameters:
 *       - in: path
 *         name: userName
 *         required: true
 *         schema:
 *           type: string
 *         description: The username of the user
 *       - in: path
 *         name: cvInfoId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the CV info object
 *     responses:
 *       200:
 *         description: Single CV object found successfully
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
 *                   example: Single CV found successfully
 *                 singleCv:
 *                   type: object
 *                   properties:
 *                     cvInfoId:
 *                       type: string
 *                       example: "cv12345"
 *                     title:
 *                       type: string
 *                       example: "Frontend Developer Resume"
 *                     description:
 *                       type: string
 *                       example: "Updated resume with latest projects"
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *       400:
 *         description: Missing required parameters
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: required
 *                 message:
 *                   type: string
 *                   example: userName and cvInfoId are required
 *       404:
 *         description: CV not found for this user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: not-found
 *                 message:
 *                   type: string
 *                   example: CV not found for this user
 *       500:
 *         description: Server error
 */
router.get("/getSingleCv/:userName/:cvInfoId", (req:Request, res:Response)=>{
        fetchSingleCvInfoSet(req, res)
});

export default router;
