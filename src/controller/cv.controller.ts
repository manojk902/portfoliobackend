import { Request, Response } from 'express'
import { cvInfoIdValidationSchema, cvInfoSetUpdateSchema, cvValidationSchema } from '../validators/data.validator'
import { createCv, deleteCvInfoSetService, findCvByUserName, findCvByUserNameAndCvInfoId, findDefaultCvInfoSet, updateCvByUserId, updateCvInfo, updateCvInfoSetService, updateDefaultCvInfoIdService } from '../service/cv.service'

// ------------------------------------------------------------------------------CREATE CV
export const cvController = async (req: Request, res: Response) => {
    try {
        const parsed = cvValidationSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(403).json({
                status: "validation_error",
                message: "invalid cv inputes",
                errors: parsed.error.format()
            })
        }
        const { userName, ...cvInfo } = req.body;

        // check for userId
        if (!userName) {
            return res.status(400).json({ status: "required", message: "userName is required" })
        }

        // check for cv exist
        const cvExist = await findCvByUserName(userName);
        if (cvExist) {
            const updatedCv = await updateCvInfo(userName, cvInfo);

            return res.status(200).json({
                status: "updated",
                message: "cv info appended successfully!",
                cv: updatedCv
            });
        }

        // create new cv
        const cv = await createCv(req.body)
        return res.status(200).json({ status: "success", message: "cv is created successfully!", cv })
    } catch (error) {
        return res.status(500).json({ status: "error", message: "Server error", error })
    }
}


// ------------------------------------------------------------------------------------UPDATE CV
export const updateCv = async (req: Request, res: Response) => {
    try {
        const { userId } = req.body;
        const updateData = req.body;

        if (!userId) {
            return res.status(400).json({ status: "required", message: "UserId is required in body" })
        }

        const updatedCv = await updateCvByUserId(userId, updateData);
        if (!updatedCv) {
            return res.status(404).json({ status: "not-found", message: "CV not found" })
        }
        return res.status(200).json({ status: "success", message: "CV updated successfully", updatedCv })
    } catch (error) {
        return res.status(500).json({ status: "error", message: "Server error", error })
    }
}

// -----------------------------------------------------------------------------------------FETCH CV BY ID
export const fetchCvById = async (req: Request, res: Response) => {
    try {
        const { userName } = req.params;
        if (!userName) {
            return res.status(403).json({ status: "required", message: "userName required in param" })
        }
        const fetchedCv = await findCvByUserName(userName);
        if (fetchedCv) {
            return res.status(200).json({ status: "success", message: "Cv found successfully!", fetchedCv })
        } else {
            return res.status(402).json({ status: "error", message: "Cv not found!", fetchedCv })
        }
    } catch (error) {
        return res.status(400).json({ status: "error", message: "SERVER ERROR", error })

    }
}

// -----------------------------------------------------------------------FETCH CV INFO SET BY USERNAME & CVINFOID
export const fetchDefaultCvInfoSet = async (req: Request, res: Response) => {
    try {
        const { userName } = req.params;
        if (!userName) {
            return res.status(403).json({ status: "required", message: "userName required in param" })
        }

        const fetchedCvInfo = await findDefaultCvInfoSet(userName);
        if (fetchedCvInfo) {
            return res.status(200).json({ status: "success", message: "CvInfo found successfully", fetchedCvInfo })
        } else {
            return res.status(402).json({ status: "error", message: "CvInfo not found" })
        }
    } catch (error) {
        return res.status(400).json({ status: "error", message: "SERVER ERROR", error })
    }
}

// -------------------------------------------------------------------------SET CV INFO ID FOR DEFAULT CV
export const updateDefaultCvInfoId = async (req: Request, res: Response) => {
    try {
        const parsed = cvInfoIdValidationSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(403).json({
                status: "validation_error",
                message: "invalid cvInfoValidation inputes",
                errors: parsed.error.format()
            })
        }
        const { userId, templateName, cvInfoId } = req.body;
        const updatedCvInfoId = await updateDefaultCvInfoIdService(userId, templateName, cvInfoId)
        if (!updatedCvInfoId) {
            return res.status(404).json({
                status: "error",
                message: "User or cvInfoId not found",
            });
        }

        return res.status(200).json({
            status: "success",
            message: "Default cvInfo updated successfully",
            updatedCvInfoId,
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "SERVER ERROR",
            error,
        });
    }
}

// -------------------------------------------------------------------------UPDATE CV INFO SET 
export const updateCvInfoSet = async (req: Request, res: Response) => {
    try {
        const parsed = cvInfoSetUpdateSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(403).json({
                status: "Validation_error",
                message: "invalid cvInfoSet update inputs",
                errors: parsed.error.format()
            })
        }

        const { userId, cvInfoId, updateCvInfoSet } = req.body;
        const updatedCvInfoSet = await updateCvInfoSetService(userId, cvInfoId, updateCvInfoSet);
        if (!updatedCvInfoSet) {
            return res.status(404).json({
                status: "error",
                message: "User or cvInfo not found",
            });
        }
        return res.status(200).json({
            status: "success",
            message: "cvInfo updated successfully",
            updatedCvInfo: updatedCvInfoSet,
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "SERVER ERROR",
            error,
        });
    }
}

// ------------------------------------------------------------------------- DELETE CV INFO SET
export const deleteCvInfoSet = async (req: Request, res: Response) => {
    try {
        const parsed = cvInfoIdValidationSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(403).json({
                status: "Validation_error",
                message: "invalid cvInfoSet update inputs",
                errors: parsed.error.format()
            })
        }

        const { userId, cvInfoId } = req.body;
        const updatedCv = await deleteCvInfoSetService(userId, cvInfoId);
        if (!updatedCv) {
            return res.status(404).json({
                status: "error",
                message: "User or CvInfoSet not found"
            })
        }

        return res.status(200).json({
            status: "success",
            message: "cvInfoSet deleted successfully",
            updatedCv
        })
    } catch (error:string | any) {
        return res.status(500).json({
            status: "error",
            message: error.message || "SERVER ERROR",
            error,
        });
    }
}

// -------------------------------------------------------------------------- FETCH SINGLE CV INFO SET
export const fetchSingleCvInfoSet = async (req: Request, res: Response) => {
  try {
    const { userName, cvInfoId } = req.params;

    if (!userName || !cvInfoId) {
      return res.status(400).json({
        status: "required",
        message: "userName and cvInfoId are required",
      });
    }

    const singleCv = await findCvByUserNameAndCvInfoId(userName, cvInfoId);

    if (!singleCv) {
      return res.status(404).json({
        status: "not-found",
        message: "CV not found for this user",
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Single CV found successfully",
      singleCv,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Server error",
      error,
    });
  }
};
