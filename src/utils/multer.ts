import multer from "multer";

// Set disk storage destination and fileName for profile
// const storage = multer.diskStorage({
//     destination:`uploads/`,
//     filename:(req, file, cb)=>{
//         const uniqueName = Date.now()+"-"+file.originalname;
//         cb(null, uniqueName)
//     }
// })

// Cloudinary storage for profile photos
const storage = multer.memoryStorage();


// Set disk storage destination and fileName for project umages
// const projectImageStorage = multer.diskStorage({
//   destination: "uploads/projectImages/",
//   filename: (req, file, cb) => {
//     const uniqueName = Date.now() + "-" + file.originalname;
//     cb(null, uniqueName);
//   },
// });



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