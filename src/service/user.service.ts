import UserModel,{IUser} from "../model/user.model";

export const createUser = async (userData:Partial<IUser>)=>{
    const user = new UserModel(userData);
    return await user.save();
}

export const findUserByUserId =async (userId:number)=>{
    return await UserModel.findOne({userId})
}

export const updateUserByUserId = async (userId:number, updateData: Partial<any>)=>{
    return await UserModel.findOneAndUpdate({userId}, updateData,{
        new: true,
        runValidators: true
    })
}