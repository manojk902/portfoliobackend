import UserModel,{IUser} from "../model/user.model";

export const createUser = async (userData:Partial<IUser>)=>{
    const user = new UserModel(userData);
    return await user.save();
}

export const findUserByUserName =async (userName:string)=>{
    return await UserModel.findOne({userName})
}

export const updateUserByUserId = async (userId:number, updateData: Partial<any>)=>{
    return await UserModel.findOneAndUpdate({userId}, updateData,{
        new: true,
        runValidators: true
    })
}