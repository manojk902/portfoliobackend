import CVModel, { CvInfo, ICV } from "../model/cv.model";
import { v4 as uuidv4 } from "uuid";

// ---------------------------------------------------------------CREATE CV SERVICE
export const createCv = async (cvData: Partial<ICV>) => {
  const cv = new CVModel(cvData);
  return await cv.save();
}

// ---------------------------------------------------------------UPDATE CV INFO IN EXISTING CV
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

// --------------------------------------------------------------------------FIND CV BY USER NAME
export const findCvByUserName = async (userName: string) => {
  return await CVModel.findOne({ userName })
}

// --------------------------------------------------------------------------UPDATE CV BY USER ID
export const updateCvByUserId = async (userId: Number, updateData: Partial<any>) => {
  return await CVModel.findOneAndUpdate({ userId }, updateData, {
    new: true,
    runValidators: true
  })
}

// --------------------------------------------------------------------------FIND DEFAULT CV INFO SET BY USER NAME
export const findDefaultCvInfoSet = async (userName: string) => {
  const fullCv = await findCvByUserName(userName);
  const cvInfoId = fullCv?.templateInfo && 'cvInfoId' in fullCv.templateInfo ? (fullCv.templateInfo as any).cvInfoId : undefined;
  const templateName = fullCv?.templateInfo && 'templateName' in fullCv.templateInfo ? (fullCv.templateInfo as any).templateName : undefined;
  if (!cvInfoId) {
    return null;
  }

  const defaultCvInfo = fullCv?.cvInfo?.find((info: any) => info.cvInfoId === cvInfoId);
  return { templateName: templateName, cvInfoId: cvInfoId, defaultCvInfo };
}

// --------------------------------------------------------------------------UPDATE CV INFO ID FOR DEFAULT TEMPLTATE
export const updateDefaultCvInfoIdService = async (userId: number, templateName:string, cvInfoId: string) => {
  const updatedCvInfoId = await CVModel.findOneAndUpdate({
    userId,
    "cvInfo.cvInfoId": cvInfoId
  }, {
    $set: { "templateInfo.cvInfoId": cvInfoId, "templateInfo.templateName": templateName }
  }, {
    new: true,
    projection: { userId: 1, "templateInfo.cvInfoId": 1, "templateInfo.templateName":1, _id: 0 }
  }
  )
  return updatedCvInfoId;
}

// ---------------------------------------------------------------------------UPDATE CV INFO SET 
export const updateCvInfoSetService = async (
  userId: number,
  cvInfoId: string,
  updateCvInfoSet: Partial<CvInfo>
) => {
  const updatedDoc = await CVModel.findOneAndUpdate(
    { userId, "cvInfo.cvInfoId": cvInfoId },
    [
      {
        $set: {
          cvInfo: {
            $map: {
              input: "$cvInfo",
              as: "cv",
              in: {
                $cond: [
                  { $eq: ["$$cv.cvInfoId", cvInfoId] },
                  {
                    $mergeObjects: [
                      "$$cv", 
                      updateCvInfoSet, 
                      { updatedAt: new Date() } 
                    ]
                  },
                  "$$cv" 
                ]
              }
            }
          }
        }
      }
    ],
    { new: true }
  ).lean();

  return updatedDoc?.cvInfo.find((cv) => cv.cvInfoId === cvInfoId) || null;
};


// --------------------------------------------------------------------------DELETE CV INFO SET
export const deleteCvInfoSetService = async (userId: number, cvInfoId: string) => {
  const cvDoc = await CVModel.findOne({userId}).lean();
  if(!cvDoc){
    throw new Error("CV not found");
  }
  if(cvDoc?.templateInfo && cvDoc.templateInfo?.cvInfoId === cvInfoId){
    throw new Error("Cannot delete the default cvInfo set. Please change the default cvInfo set first.");
  }
  const updatedDoc = await CVModel.findOneAndUpdate(
    { userId }, 
    { $pull: { cvInfo: { cvInfoId } } }, 
    { new: true }
  ).lean();

  return updatedDoc?.cvInfo;
};

// ---------------------------------------------------------------------------GET SINGLE CV USING USERNAME AND CVINFO ID
export const findCvByUserNameAndCvInfoId = async (
  userName: string,
  cvInfoId: string
) => {
  const singleCv = await CVModel.findOne(
    {
      userName,
      "cvInfo.cvInfoId": cvInfoId, 
    },
    {
      cvInfo: { $elemMatch: { cvInfoId } }, 
    }
  ).lean();

  if (!singleCv || !singleCv.cvInfo || singleCv.cvInfo.length === 0) {
    return null;
  }

  return singleCv.cvInfo[0]; 
};
