import { z } from 'zod'

// users validator------------------------------------------
export const userValidationSchema = z.object({
    userId: z.number().min(1, "User id is required"),
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email().min(1, "Email is required"),
    phoneNo: z.number().min(1, "Phone number is required"),
    profilePhoto: z.string().optional().default(''),
    designation: z.string().optional().default(''),
    city: z.string().min(1, "City is required"),
    state: z.string().min(1, "State is required"),
    country: z.string().min(1, "Country is required"),
    socialLinks: z.array(z.string()).optional().default([]),
    dob: z.coerce.date(),
    gender: z.enum(['male', 'female', 'other'])
})


// portfolio validator-------------------------------------
export const projectValidationSchema = z.object({
    name: z.string().min(1, "Project name is required"),
    description: z.string().min(1, "Project description is required"),
    url: z.string().url().optional(),
    technologies: z.array(z.string()).default([]),
    images: z.array(z.string()).default([]),
})

export const portfolioValidationSchema = z.object({
    userId: z.number().min(1, "User id is required"),
    title: z.string().min(1, "Title is required"),
    about: z.string().min(1, "About is required"),
    skills: z.array(z.string()).default([]),
    projects: z.array(projectValidationSchema).default([]),
})