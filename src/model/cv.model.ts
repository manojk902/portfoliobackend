import mongoose, { Document, Schema } from "mongoose";
import { IProject } from "./portfolio.model";
import { string } from "zod";

export interface Experience {
    jobTitle: string;
    company: string;
    location: string;
    startDate: Date;
    endDate: Date;
    description: string;
}

export interface Education {
    collage: string;
    course: string;
    feildOfStudy: string;
    startDate: Date;
    endDate: Date;
    grade: string;
    location: string;
}

export interface Certification {
    name: string;
    institute: string;
    issueDate: Date;
}

export interface Languages {
    language: string;
    proficiency: string;
}

export interface Award {
    title: string;
    issuer: string;
    date: Date;
    description: string;
}

export interface ICV extends Document {
    userId: number;
    userName: string;
    summary: string;
    experience: Experience[];
    education: Education[];
    skills: string[];
    certifications: Certification[];
    languages: Languages[];
    achievements: string[];
    interests: string[];
    projects: IProject[];
    awards: Award[];
    createdAt: Date;
    updatedAt: Date;
}

const cvSchema: Schema<ICV> = new Schema(
    {
        userId: {
            type: Number,
            unique: true,
            required: true,
        },
        userName: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },
        summary: {
            type: String,
            required: true
        },
        experience: [
            {
                jobTitle: {
                    type: String,
                    required: true
                },
                company: {
                    type: String,
                    required: true
                },
                location: {
                    type: String,
                    required: true
                },
                startDate: {
                    type: Date,
                    required: true
                },
                endDate: {
                    type: Date,
                    required: true
                },
                description: {
                    type: String,
                    required: true
                },
            },
        ],
        education: [
            {
                collage: {
                    type: String,
                    required: true
                },
                course: {
                    type: String,
                    required: true
                },
                fieldOfStudy: {
                    type: String,
                    required: true
                },
                startDate: {
                    type: Date,
                    required: true
                },
                endDate: {
                    type: Date,
                    required: true
                },
                grade: {
                    type: String,
                    required: true
                },
                location: {
                    type: String,
                    required: true
                },
            },
        ],
        skills: {
            type: [String],
            required: true,
            default: [],
        },
        certifications: [
            {
                name: {
                    type: String,
                },
                institute: {
                    type: String,
                },
                issueDate: {
                    type: Date,
                },
            },
        ],
        languages: [
            {
                language: {
                    type: String,
                    required: true
                },
                proficiency: {
                    type: String,
                    enum: ["normal", "good", "very-good", "excelent"],
                    required: true
                },
            },
        ],
        interests: {
            type: [String],
        },
        achievements: {
            type: [String],
            required: true,
            default: []
        },
        awards: [
            {
                title: {
                    type: String,
                },
                issuer: {
                    type: String,
                },
                date: {
                    type: Date
                },
                description: {
                    type: String
                },
            },
        ],
        projects: [
            {
                name: {
                    type: String,
                    required: true,
                },
                description: {
                    type: String,
                    required: true,
                },
                url: {
                    type: String,
                    required: false,
                    default: ""
                },
                technologies: {
                    type: [String],
                    required: true,
                    default: [],
                },
                projectImages: {
                    type: [String],
                    required: false,
                    default: [],
                },
            },
        ],
    },
    {
        timestamps: true, // automatically adds createdAt and updatedAt
    }
)

const CVModel = mongoose.model<ICV>('CV', cvSchema);
export default CVModel;