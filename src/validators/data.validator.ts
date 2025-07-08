import { z } from 'zod'

//--------------------------------------------------------------------------USER VALIDATORS
export const userValidationSchema = z.object({
  userId: z.coerce.number().min(1, "User id is required"),
  userName: z.string().min(1, "User name is required"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email().min(1, "Email is required"),
  phoneNo: z.coerce.string().regex(/^[6-9]\d{9}$/, "Invalid phone number, must be 10 digits starting with 6, 7, 8, or 9"),
  profilePhoto: z.string().optional().default(''),
  designation: z.string().optional().default(''),
  city: z.string().min(1, "City is required"),
  pinCode: z.coerce.number().min(1, "Pin code is required"),
  state: z.string().min(1, "State is required"),
  country: z.string().min(1, "Country is required"),
  socialLinks: z.array(z.string()).optional().default([]),
  dob: z.coerce.date(),
  gender: z.enum(['male', 'female', 'other'])
})

// ---------------------------------------------------------------------COMMON IN CV and PORTFOLIO
const experienceSchema = z.object({
  jobTitle: z.string().min(1, "jobTitle is required"),
  company: z.string().min(1, "company name is required"),
  location: z.string().min(1, "location is required"),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  description: z.string().min(1, "description is required"),
});

const educationSchema = z.object({
  collage: z.string().min(1, "collage is required"),
  course: z.string().min(1, "course is required"),
  fieldOfStudy: z.string().min(1, "fieldOfStudy is required"),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  grade: z.string().min(1, "grade is required"),
  location: z.string().min(1, "location is required"),
});

const certificationSchema = z.object({
  name: z.string().min(1, "name is required"),
  institute: z.string().min(1, "institute is required"),
  issueDate: z.coerce.date(),
});

const languageSchema = z.object({
  language: z.string().min(1, "language is required"),
  proficiency: z.enum(["normal", "good", "very-good", "excelent"]),
});

const awardSchema = z.object({
  title: z.string().min(1, "title is required"),
  issuer: z.string().min(1, "issuer is required"),
  date: z.coerce.date(),
  description: z.string().min(1, "description is require"),
});

export const projectValidationSchema = z.object({
  name: z.string().min(1, "Project name is required"),
  description: z.string().min(1, "Project description is required"),
  url: z.string().optional(),
  technologies: z.array(z.string()).default([]),
  projectImages: z.array(z.string()).default([]),
})

// ----------------------------------------------------------------------CV VALIDATORS

export const cvValidationSchema = z.object({
  userId: z.coerce.number().min(1, "userId is must required"),
  userName: z.string().min(1, "User name is required"),
  summary: z.string().min(1, "summary is required"),
  achievements: z.array(z.string()).optional(),
  experience: z.array(experienceSchema).optional().default([]),
  education: z.array(educationSchema).optional().default([]),
  skills: z.array(z.string()).optional().default([]),
  projects: z.array(projectValidationSchema).default([]),
  certifications: z.array(certificationSchema).optional().default([]),
  languages: z.array(languageSchema).optional().default([]),
  interests: z.array(z.string()).optional().default([]),
  awards: z.array(awardSchema).optional().default([]),
});



// -------------------------------------------------------------------------PORTFOLIO VALIDATORS

export const portfolioValidationSchema = z.object({
  userId: z.coerce.number().min(1, "User id is required"),
  userName: z.string().min(1, "User name is required"),
  title: z.string().min(1, "Title is required"),
  tagline: z.string().optional(),
  about: z.string().min(1, "About is required"),
  languages: z.array(languageSchema).optional().default([]),
  experience: z.array(experienceSchema).optional().default([]),
  education: z.array(educationSchema).optional().default([]),
  certifications: z.array(certificationSchema).optional().default([]),
  skills: z.array(z.string()).default([]),
  projects: z.array(projectValidationSchema).default([]),
})


// --------------------------------------------------------------------------MESSAGE VALIDATORS
export const messageValidationSchema = z.object({
  senderName: z.string().min(1, "Please enter your full name"),
  senderEmail: z.string().min(1, "Please enter your email "),
  message: z.string().min(1, "Write you message"),
  portfolioOwnerEmail: z.string().min(1, "Portfolio's owner email")
})