import CVModel, { ICV } from "../model/cv.model";

export const createCv = async (cvData: Partial<ICV>) => {
    const cv = new CVModel(cvData);
    return await cv.save();
}

export const findCvByUserName = async (userName: string) => {
    return await CVModel.findOne({ userName })
}

export const updateCvByUserId = async (userId: Number, updateData: Partial<any>) => {
    return await CVModel.findOneAndUpdate({ userId }, updateData, {
        new: true,
        runValidators: true
    })
}