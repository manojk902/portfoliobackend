import mongoose, { Document, Schema } from "mongoose";
import { IProject } from "./portfolio.model";
import { v4 as uuidv4 } from "uuid";

// --- Interfaces ---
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
  fieldOfStudy: string;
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
  proficiency: "normal" | "good" | "very-good" | "excelent";
}

export interface Award {
  title: string;
  issuer: string;
  date: Date;
  description: string;
}

export interface CvInfo {
  firstName: string;
  lastName?: string;
  email?: string;
  phoneNo?: string | number;
  profilePhoto?: string;
  designation?: string;
  city?: string;
  pinCode?: number;
  state?: string;
  country?: string;
  socialLinks?: string[];
  dob?: Date;
  gender?: string;
  summary?: string;
  isDefault?: boolean;
  cvInfoId?: string;
  experience?: Experience[];
  education?: Education[];
  skills?: string[];
  certifications?: Certification[];
  languages?: Languages[];
  achievements?: string[];
  interests?: string[];
  projects?: IProject[];
  awards?: Award[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ICV extends Document {
  userId: number;
  userName: string;
  cvTemplateId: string;
  cvInfo: CvInfo[];
}

// --- Sub-schema for CvInfo ---
const cvInfoSchema = new Schema<CvInfo>(
  {
    firstName: { type: String  },
    lastName: { type: String, default:"" },
    email: { type: String, default:"" },
    phoneNo: { type: Schema.Types.Mixed, default:"" }, // string | number
    profilePhoto: { type: String , default:""},
    designation: { type: String, default:"" },
    city: { type: String, default:"" },
    pinCode: { type: Number, default: null },
    state: { type: String , default:""},
    country: { type: String , default:""},
    socialLinks: { type: [String], default: [] },
    dob: { type: Date, default:null },
    gender: { type: String, default:"" },
    summary: { type: String, default:"" },
    isDefault:{type:Boolean, default:false},
    cvInfoId:{type:String, default:uuidv4()},

    experience: [
      {
        jobTitle: { type: String, default:""  },
        company: { type: String, default:""  },
        location: { type: String, default:""  },
        startDate: { type: Date, default:""  },
        endDate: { type: Date, default:""  },
        description: { type: String, default:""  },
      },
    ],

    education: [
      {
        collage: { type: String, default:""  },
        course: { type: String, default:""  },
        fieldOfStudy: { type: String, default:""  },
        startDate: { type: Date, default:""  },
        endDate: { type: Date, default:""  },
        grade: { type: String, default:""  },
        location: { type: String, default:""  },
      },
    ],

    skills: { type: [String], default: [] },

    certifications: [
      {
        name: { type: String , default:""},
        institute: { type: String , default:""},
        issueDate: { type: Date, default:"" },
      },
    ],

    languages: [
      {
        language: { type: String, default:""  },
        proficiency: {
          type: String,
          enum: ["normal", "good", "very-good", "excelent"],
          default:"normal"
        },
      },
    ],

    interests: { type: [String], default: [] },
    achievements: { type: [String], default: [] },

    awards: [
      {
        title: { type: String, default:"" },
        issuer: { type: String , default:""},
        date: { type: Date , default:""},
        description: { type: String , default:""},
      },
    ],

    projects: [
      {
        name: { type: String, default:""  },
        description: { type: String, default:""  },
        url: { type: String, default: "" },
        technologies: { type: [String], default: [] },
        projectImages: { type: [String], default: [] },
      },
    ],
  },
  { timestamps: true } // createdAt & updatedAt per CV
);

// --- Main Schema ---
const cvSchema: Schema<ICV> = new Schema(
  {
    userId: { type: Number, unique: true, required:true  },
    userName: { type: String, required:true, unique: true, lowercase: true },
    cvTemplateId: { type: String, required:true },

    cvInfo: [cvInfoSchema], // array of CVs
  },
  { timestamps: true } // createdAt & updatedAt per user doc
);

const CVModel = mongoose.model<ICV>("CV", cvSchema);
export default CVModel;
