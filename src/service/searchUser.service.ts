import UserModel from "../model/user.model";

// ---------------------------------------------------------------------------------SEARCH USER
export const searchUsers = async (query :{name?:string, email?:string})=>{
    const {name, email} = query;
    const filters : any ={};
    if(name){
        filters.$or=[
            {firstName :{ $regex:name, $options: 'i'}},
            {lastName : { $regex:name, $options: 'i'}}
        ]
    }
    if(email){
        filters.email= {$regex:email, $options:'i'}
    }

    return await UserModel.find(filters)
}