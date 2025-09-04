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

// ---------------- Address ----------------
export const addressSchema = z.object({
  city: z.string(),
  pinCode: z.number(),
  state: z.string(),
  country: z.string(),
});

// ----------------------------------------------------------------------CV VALIDATION
export const summarySectionSchema = z.object({
  name: z.literal("Summary"),
  data: z.string(),
});

export const skillsSchema = z.object({
  skill: z.string(),
  rating: z.number().min(1).max(5)
});
export const skillsSectionSchema = z.object({
  name: z.literal("Skill"),
  data: z.array(skillsSchema),
});

export const achievementsSectionSchema = z.object({
  name: z.literal("Achievement"),
  data: z.array(z.string()),
});

export const interestsSectionSchema = z.object({
  name: z.literal("Interest"),
  data: z.array(z.string()),
});

export const projectSchema = z.object({
  name: z.string(),
  description: z.string(),
  url: z.string(),
  technologies: z.array(z.string()).default([]),
  projectImages: z.array(z.string()).default([]),
});
export const projectSectionSchema = z.object({
  name: z.literal("Project"),
  data: z.array(projectSchema),
});

export const experienceSchema = z.object({
  jobTitle: z.string(),
  company: z.string(),
  location: z.string(),
  startDate: z.union([z.date(), z.string()]),
  endDate: z.union([z.date(), z.string()]),
  description: z.string(),
});
export const experienceSectionSchema = z.object({
  name: z.literal("Experience"),
  data: z.array(experienceSchema),
});

export const educationSchema = z.object({
  college: z.string(),
  course: z.string(),
  fieldOfStudy: z.string(),
  startDate: z.union([z.date(), z.string()]),
  endDate: z.union([z.date(), z.string()]),
  grade: z.string(),
  location: z.string(),
});
export const educationSectionSchema = z.object({
  name: z.literal("Education"),
  data: z.array(educationSchema),
});

export const certificationSchema = z.object({
  name: z.string(),
  institute: z.string(),
  issueDate: z.union([z.date(), z.string()]),
});
export const certificationSectionSchema = z.object({
  name: z.literal("Certification"),
  data: z.array(certificationSchema),
});

export const languagesSchema = z.object({
  language: z.string(),
  proficiency: z.enum(["normal", "good", "very-good", "excellent"]).default("normal"),
});
export const languagesSectionSchema = z.object({
  name: z.literal("Language"),
  data: z.array(languagesSchema),
});

export const awardSchema = z.object({
  title: z.string(),
  issuer: z.string(),
  date: z.union([z.date(), z.string()]),
  description: z.string(),
});
export const awardSectionSchema = z.object({
  name: z.literal("Award"),
  data: z.array(awardSchema),
});

export const templateInfo = z.object({
  templateName : z.string().default("defaultCv"),
  cvInfoId:z.string().optional()
})

// ---------------- Section Union ----------------
export const sectionSchema = z.discriminatedUnion("name", [
  summarySectionSchema,
  skillsSectionSchema,
  achievementsSectionSchema,
  interestsSectionSchema,
  projectSectionSchema,
  experienceSectionSchema,
  educationSectionSchema,
  certificationSectionSchema,
  languagesSectionSchema,
  awardSectionSchema,
]);


// ----------------------------------------------------------------------------CV INFO
export const cvInfoSchema = z.object({
  cvInfoId: z.string().optional(),
  firstName: z.string(),
  lastName: z.string().optional(),
  email: z.string().email().optional(),
  phoneNo: z.union([z.string(), z.number()]).optional(),
  dob: z.union([z.date(), z.string()]).optional(),
  gender: z.string().optional(),
  profilePhoto: z.string().optional(),
  designation: z.string().optional(),
  socialLinks: z.array(z.string()).optional(),
  address: addressSchema.optional(),
  sections: z.array(sectionSchema).optional(),
  createdAt: z.union([z.date(), z.string()]).optional(),
  updatedAt: z.union([z.date(), z.string()]).optional(),
});

// ------------------------------------------------------------------------MAIN ICVSCHEMA
export const cvValidationSchema = z.object({
  userId: z.number(),
  userName: z.string(),
  templateInfo: templateInfo.optional(),
  cvInfo: z.array(cvInfoSchema),
});

// -------------------------------------------------------------------------PORTFOLIO VALIDATORS

export const portfolioValidationSchema = z.object({
  userId: z.coerce.number().min(1, "User id is required"),
  userName: z.string().min(1, "User name is required"),
  title: z.string().min(1, "Title is required"),
  tagline: z.string().optional(),
  about: z.string().min(1, "About is required"),
  languages: z.array(languagesSchema).optional().default([]),
  experience: z.array(experienceSchema).optional().default([]),
  education: z.array(educationSchema).optional().default([]),
  certifications: z.array(certificationSchema).optional().default([]),
  skills: z.array(z.string()).default([]),
  projects: z.array(projectSchema).default([]),
})


// --------------------------------------------------------------------------MESSAGE VALIDATORS
export const messageValidationSchema = z.object({
  senderName: z.string().min(1, "Please enter your full name"),
  senderEmail: z.string().min(1, "Please enter your email "),
  message: z.string().min(1, "Write you message"),
  portfolioOwnerEmail: z.string().min(1, "Portfolio's owner email")
})

// -------------------------------------------------------------------------CV INFO PAYLOAD
export const cvInfoIdValidationSchema = z.object({
  userId: z.coerce.number().min(1, "User id is required"),
  templateName: z.string().optional(),
  cvInfoId: z.string().min(1, "cvInfoId is required")
})

// -------------------------------------------------------------------------CV INFO SET UPDATE
export const cvInfoSetUpdateSchema = z.object({
  userId: z.coerce.number().min(1, "User id is required"),
  cvInfoId: z.string().min(1, "cvInfoId is required"),
  updateCvInfoSet: cvInfoSchema.partial()
});