import mongoose,{Schema, Document} from "mongoose";
import { string } from "zod";

export interface IMessage extends Document{
    senderName : string;
    senderEmail : string;
    message:string;
    portfolioOwnerEmail : string;
    createdAt:Date;
}

const MessageSchema:Schema = new Schema<IMessage>({
    senderName :{
        type:String,
        required : true,
        trim:true,
        lowercase:true
    },
    senderEmail:{
        type:String,
        required:true,
        trim:true,
        lowercase:true
    },
    message:{
        type:String,
        required:true,
        trim:true
    },
    portfolioOwnerEmail:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        default:"mukesh.scroffice@gmail.com"
    },
},{
    timestamps:true
})

const MessageModel = mongoose.model<IMessage>('Message', MessageSchema)
export default MessageModel;