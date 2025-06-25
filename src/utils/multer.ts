import multer from "multer";
import path from "path";

// Set disk storage destination and fileName
const storage = multer.diskStorage({
    destination:`uploads/`,
    filename:(req, file, cb)=>{
        const uniqueName = Date.now()+"-"+file.originalname;
        cb(null, uniqueName)
    }
})

// Restrict file size to image only
const fileFilter = (req:Express.Request, file:Express.Multer.File, cb:multer.FileFilterCallback)=>{
    const allowedTypes = ["image/jpeg","image/png","image/png"];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true)
    } else {
        cb(new Error("Only .jpeg, .jpg and .png files are allowed"))
    }
}

export const upload = multer({storage, fileFilter});