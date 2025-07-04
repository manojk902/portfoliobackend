import mongoose, { Schema, Document } from "mongoose";
import { Certification, Education, Experience, Languages } from "./cv.model";

export interface IProject {
  name: string;
  description: string;
  url: string;
  technologies: string[];
  projectImages: string[];
}

export interface IPortfolio extends Document {
  userId: number;
  userName: string;
  title: string;
  tagline: string;
  about: string;
  languages: Languages[];
  experience: Experience[];
  education:Education[];
  certifications:Certification[];
  skills: string[];
  projects: IProject[];
  createdAt: Date;
  updatedAt: Date;
}

const portfolioSchema: Schema = new Schema<IPortfolio>(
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
    title: {
      type: String,
      required: true,
    },
    tagline: {
      type: String,
      default: ""
    },
    about: {
      type: String,
      required: true,
    },
    skills: {
      type: [String],
      required: true,
      default: [],
    },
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
          required: true,
          default: [],
        },
      },
    ],
  },
  {
    timestamps: true, // ✅ adds createdAt & updatedAt automatically
  }
);

const PortfolioModel = mongoose.model<IPortfolio>('Portfolio', portfolioSchema)
export default PortfolioModel;
