import mongoose, {Schema, Document} from "mongoose";

interface IProject{
    name: string;
    description : string;
    url: string;
    technologies : string[];
    images: string[];
}

export interface IPortfolio extends Document {
    userId : number;
    userName:string;
    title : string;
    about : string;
    skills : string[];
    projects: IProject[];
    createdAt : Date;
    updatedAt : Date;
}

const portfolioSchema: Schema = new Schema<IPortfolio>(
  {
    userId: {
      type: Number,
      unique:true,
      required: true,
    },
    userName:{
      type:String,
      required:true,
      unique:true,
      lowercase: true
    },
    title: {
      type: String,
      required: true,
    },
    about: {
      type: String,
      required: true,
    },
    skills: {
      type: [String],
      required:true,
      default: [],
    },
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
          default:""
        },
        technologies: {
          type: [String],
          required:true,
          default: [],
        },
        images: {
          type: [String],
          required:true,
          default: [],
        },
      },
    ],
  },
  {
    timestamps: true, // ✅ adds createdAt & updatedAt automatically
  }
);

const PortfolioModel = mongoose.model<IPortfolio>('Portfolio',portfolioSchema)
export default PortfolioModel;
