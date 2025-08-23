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

const experienceSchema = z.object({
  jobTitle: z.string().optional(),
  company: z.string().optional(),
  location: z.string().optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  description: z.string().optional(),
});

const educationSchema = z.object({
  collage: z.string().optional(),
  course: z.string().optional(),
  fieldOfStudy: z.string().optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  grade: z.string().optional(),
  location: z.string().optional(),
});

const certificationSchema = z.object({
  name: z.string().optional(),
  institute: z.string().optional(),
  issueDate: z.coerce.date().optional(),
});

const languageSchema = z.object({
  language: z.string().optional(),
  proficiency: z.enum(["normal", "good", "very-good", "excelent"]).optional(),
});

const awardSchema = z.object({
  title: z.string().optional(),
  issuer: z.string().optional(),
  date: z.coerce.date().optional(),
  description: z.string().optional(),
});

export const projectValidationSchema = z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  url: z.string().optional(),
  technologies: z.array(z.string()).default([]).optional(),
  projectImages: z.array(z.string()).default([]).optional(),
});

// ---------------------------------------------------------------------- CVInfo VALIDATION

export const cvInfoSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  cvInfoId: z.string().optional(),
  isDefault: z.boolean().optional(),
  lastName: z.string().optional(),
  email: z.string().email("Invalid email").optional(),
  phoneNo: z
    .coerce
    .string()
    .regex(/^[6-9]\d{9}$/, "Invalid phone number, must be 10 digits starting with 6-9").optional(),
  profilePhoto: z.string().optional(),
  designation: z.string().optional(),
  city: z.string().optional(),
  pinCode: z.coerce.number().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  socialLinks: z.array(z.string()).optional().default([]).optional(),
  dob: z.coerce.date().optional(),
  gender: z.enum(["male", "female", "other"]).optional(),
  summary: z.string().optional(),
  experience: z.array(experienceSchema).optional().default([]).optional(),
  education: z.array(educationSchema).optional().default([]).optional(),
  skills: z.array(z.string()).optional().default([]).optional(),
  projects: z.array(projectValidationSchema).default([]).optional(),
  certifications: z.array(certificationSchema).optional().default([]).optional(),
  languages: z.array(languageSchema).optional().default([]).optional(),
  achievements: z.array(z.string()).optional().default([]).optional(),
  interests: z.array(z.string()).optional().default([]).optional(),
  awards: z.array(awardSchema).optional().default([]).optional(),
});

// ---------------------------------------------------------------------- PARENT CV VALIDATION

export const cvValidationSchema = z.object({
  userId: z.coerce.number().min(1, "userId is required"),
  userName: z.string().min(1, "User name is required"),
  cvTemplateId: z.string().min(1, "cvTemplateId is required"),
  cvInfo: z.array(cvInfoSchema).optional(),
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