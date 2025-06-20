import {z} from 'zod'

// users validator------------------------------------------
export const userValidationSchema = z.object({
    userId : z.number(),
    firstName : z.string().min(1),
    lastName : z.string().min(1),
    email : z.string().email(),
    phoneNo : z.number(),
    profilePhoto : z.string().optional().default(''),
    designation : z.string().optional().default(''),
    city : z.string().min(1),
    state : z.string().min(1),
    country : z.string().min(1),
    socialLinks : z.array(z.string()).optional().default([]),
    dob : z.coerce.date(),
    gender : z.enum(['male','female','other'])
})


// portfolio validator-------------------------------------
