import mongoose,{Schema, Document} from 'mongoose';

export interface IUser extends Document{
    userId:number,
    userName:string,
    firstName:string,
    lastName:string,
    email:string,
    phoneNo:string | number, // Phone number can be stored as string or number
    profilePhoto:string,
    designation:string,
    city:string,
    pinCode:number,
    state:string,
    country:string,
    socialLinks:string[],
    dob:Date,
    gender:string,
    createdAt:Date,
    updatedAt:Date,
}

const UserSchema: Schema = new Schema<IUser>(
  {
    userId: {
      type: Number,
      required: true,
      unique: true,
    },
    userName:{
      type:String,
      required:true,
      trim:true,
      unique: true,
      lowercase: true
    },
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phoneNo: {
      type: String, // Phone number can be stored as string or number
      required: true,
      unique: true,
      match: [/^[6-9]\d{9}$/, "Invalid phone number, must be 10 digits starting with 6, 7, 8, or 9"],
    },
    profilePhoto: {
      type: String,
      default: '',
    },
    designation: {
      type: String,
      default: '',
    },
    city: {
      type: String,
      required:true,
    },
    pinCode: {
      type:Number,
      required:true,
    },
    state: {
      type: String,
      required:true,
    },
    country: {
      type: String,
      required:true,
    },
    socialLinks: {
      type: [String],
      default: [],
    },
    dob: {
      type: Date,
      required: true,
    },
    gender: {
      type: String,
      enum: ['male', 'female', 'other'],
      required: true,
    },
  },
  {
    timestamps: true, // auto-manage createdAt & updatedAt
  }
);

const UserModel = mongoose.model<IUser>('User', UserSchema)

export default UserModel;