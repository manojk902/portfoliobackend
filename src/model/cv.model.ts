import mongoose, { Document, Schema } from "mongoose";
import { v4 as uuidv4 } from "uuid";

// --- Interfaces ---
export interface Address {
  city: string,
  pinCode: number,
  state: string,
  country: string
}

export type SocialLinks = string[]
// --------------------------------------------------------------------------------SECTIONS
export type Summary = string;
export interface SummarySection {
  name: string,
  data: Summary
}

export interface Skills {
  skill: string;
  rating: number;
}
export interface SkillsSection {
  name: string,
  data: Skills[]
}

export type Achievements = string[];
export interface AchievementsSection {
  name: string,
  data: Achievements
}

export type Interests = string[];
export interface InterestsSection {
  name: string,
  data: Interests
}

export interface Project {
  name: string;
  description: string;
  url: string;
  technologies: string[];
  projectImages: string[];
}
export interface ProjectSection {
  name: string,
  data: Project[]
}

export interface Experience {
  jobTitle: string;
  company: string;
  location: string;
  startDate: Date | string;
  endDate: Date | string;
  description: string;
}
export interface ExperienceSection {
  name: string,
  data: Experience[]
}

export interface Education {
  college: string;
  course: string;
  fieldOfStudy: string;
  startDate: Date | string;
  endDate: Date | string;
  grade: string;
  location: string;
}
export interface EducationSection {
  name: string,
  data: Education[]
}

export interface Certification {
  name: string;
  institute: string;
  issueDate: Date | string;
}
export interface CertificationSection {
  name: string,
  data: Certification[]
}

export interface Languages {
  language: string;
  proficiency: "normal" | "good" | "very-good" | "excellent";
}
export interface LanguagesSection {
  name: string,
  data: Languages[]
}

export interface Award {
  title: string;
  issuer: string;
  date: Date | string;
  description: string;
}
export interface AwardSection {
  name: string,
  data: Award[]
}

export type Section = SummarySection | SkillsSection | AchievementsSection | InterestsSection | ProjectSection | ExperienceSection | EducationSection | CertificationSection | LanguagesSection | AwardSection

export interface CvInfo {
  isDefault?: boolean;
  cvInfoId?: string;
  firstName: string;
  lastName?: string;
  email?: string;
  phoneNo?: string | number;
  dob?: Date | string;
  gender?: string;
  profilePhoto?: string;
  designation?: string;
  socialLinks?: SocialLinks;
  address?: Address;

  sections?: Section[];
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface TemplateInfo {
  templateName: String;
  cvInfoId: String;
}
export type ICV = Document & {
  userId: number;
  userName: string;
  templateInfo: TemplateInfo;
  cvInfo: CvInfo[];
}

// -----------------------------------------------------------------------------SUB SCHEMAS
const AddressSchema = new Schema({
  city: String,
  pinCode: Number,
  state: String,
  country: String,
});

const SummarySectionSchema = new Schema(
  {
    name: { type: String },
    data: { type: String },
  },
  { _id: false }
);

const SkillSchema = new Schema(
  {
    skill: { type: String },
    rating: {
      type: Number,
      enum: [1, 2, 3, 4, 5],
      default: 1,
    },
  },
  { _id: false }
);
const SkillsSectionSchema = new Schema(
  {
    name: { type: String },
    data: { type: [SkillSchema] },
  },
  { _id: false }
);

const AchievementsSectionSchema = new Schema(
  {
    name: { type: String },
    data: { type: [String] },
  },
  { _id: false }
);

const InterestsSectionSchema = new Schema(
  {
    name: { type: String },
    data: { type: [String] },
  },
  { _id: false }
);

const ProjectSchema = new Schema(
  {
    name: { type: String },
    description: { type: String },
    url: { type: String },
    technologies: { type: [String], default: [] },
    projectImages: { type: [String], default: [] },
  },
  { _id: false }
);
const ProjectSectionSchema = new Schema(
  {
    name: { type: String },
    data: { type: [ProjectSchema] },
  },
  { _id: false }
);

const ExperienceSchema = new Schema(
  {
    jobTitle: { type: String },
    company: { type: String },
    location: { type: String },
    startDate: { type: Date },
    endDate: { type: Date },
    description: { type: String },
  },
  { _id: false }
);
const ExperienceSectionSchema = new Schema(
  {
    name: { type: String },
    data: { type: [ExperienceSchema] },
  },
  { _id: false }
);

const EducationSchema = new Schema(
  {
    college: { type: String },
    course: { type: String },
    fieldOfStudy: { type: String },
    startDate: { type: Date },
    endDate: { type: Date },
    grade: { type: String },
    location: { type: String },
  },
  { _id: false }
);
const EducationSectionSchema = new Schema(
  {
    name: { type: String },
    data: { type: [EducationSchema] },
  },
  { _id: false }
);


const CertificationSchema = new Schema(
  {
    name: { type: String },
    institute: { type: String },
    issueDate: { type: Date },
  },
  { _id: false }
);
const CertificationSectionSchema = new Schema(
  {
    name: { type: String },
    data: { type: [CertificationSchema] },
  },
  { _id: false }
);

const LanguagesSchema = new Schema(
  {
    language: { type: String },
    proficiency: {
      type: String,
      enum: ["normal", "good", "very-good", "excellent"],
      default: "normal",
    },
  },
  { _id: false }
);
const LanguagesSectionSchema = new Schema(
  {
    name: { type: String },
    data: { type: [LanguagesSchema] },
  },
  { _id: false }
);

const AwardSchema = new Schema(
  {
    title: { type: String },
    issuer: { type: String },
    date: { type: Date },
    description: { type: String },
  },
  { _id: false } // prevent auto _id for each award entry
);

const AwardSectionSchema = new Schema(
  {
    name: { type: String },
    data: { type: [AwardSchema] },
  },
  { _id: false }
);


const SectionSchema = new Schema(
  {
    // this "type" key helps us know which section it is
    type: {
      type: String,
      enum: [
        "Summary",
        "Skill",
        "Achievement",
        "Interest",
        "Project",
        "Experience",
        "Education",
        "Certification",
        "Language",
        "Award"
      ]
    },
    name: { type: String, required: true },
    data: { type: Schema.Types.Mixed }
  },
  { _id: false }
);

// CvInfo schema
const CvInfoSchema = new Schema(
  {
    isDefault: { type: Boolean, default: false },
    cvInfoId: { type: String, default: uuidv4() },
    firstName: { type: String, required: true },
    lastName: { type: String },
    email: { type: String },
    phoneNo: { type: Schema.Types.Mixed }, // string or number
    dob: { type: Date },
    gender: { type: String },
    profilePhoto: { type: String },
    designation: { type: String },
    socialLinks: { type: [String] },
    address: { type: AddressSchema },
    sections: { type: [SectionSchema] },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const templateInfoSchema = new Schema({
  templateName: { type: String, required: true },
  cvInfoId: { type: String, required: true }
},
  { _id: false }
)

// --------------------------------------------------------------------------MAIN SCHEMA
const ICVSchema = new Schema<ICV>(
  {
    userId: { type: Number, required: true },
    userName: { type: String, required: true },
    templateInfo: templateInfoSchema,
    cvInfo: { type: [CvInfoSchema], required: true },
  },
  { timestamps: true }
);

const CVModel = mongoose.model<ICV>("CV", ICVSchema);
export default CVModel;
