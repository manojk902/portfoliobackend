import multer from "multer";

// Cloudinary storage for profile photos
const storage = multer.memoryStorage();

// Restrict file size to image only
const fileFilter = (req:Express.Request, file:Express.Multer.File, cb:multer.FileFilterCallback)=>{
    const allowedTypes = ["image/jpeg","image/jpg","image/png"];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true)
    } else {
        cb(new Error("Only .jpeg, .jpg and .png files are allowed"))
    }
}

export const uploadProfilePhoto = multer({ storage, fileFilter }).single("profilePhoto");

export const uploadProjectImages = multer({ storage, fileFilter }).array("projectImages", 5);