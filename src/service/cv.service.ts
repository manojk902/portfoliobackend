import CVModel, { ICV } from "../model/cv.model";
import { v4 as uuidv4 } from "uuid";

export const createCv = async (cvData: Partial<ICV>) => {
    const cv = new CVModel(cvData);
    return await cv.save();
}

export const updateCvInfo = async (userName: string, cvInfo: Partial<ICV>) => {
  const pushData: any = {};

  for (const key in cvInfo) {
    const value = cvInfo[key as keyof ICV];

    if (Array.isArray(value)) {
      // attach uuid to each item
      const withIds = value.map((item: any) => ({
        cvInfoId: uuidv4(),
        ...item,
      }));

      pushData[key] = { $each: withIds };
    }
  }

  return await CVModel.findOneAndUpdate(
    { userName },
    { $push: pushData },
    { new: true }
  );
};


export const findCvByUserName = async (userName: string) => {
    return await CVModel.findOne({ userName })
}

export const updateCvByUserId = async (userId: Number, updateData: Partial<any>) => {
    return await CVModel.findOneAndUpdate({ userId }, updateData, {
        new: true,
        runValidators: true
    })
}