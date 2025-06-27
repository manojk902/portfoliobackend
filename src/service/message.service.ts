import MessageModel,{IMessage} from "../model/message.model";

// -------------------------------------------------------------------------------------CREATE MESSAGE
export const createMessage = async(messageData:Partial<IMessage>)=>{
    const message = new MessageModel(messageData);
    return await message.save();
}