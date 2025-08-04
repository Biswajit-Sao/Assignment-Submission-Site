import express from "express"
import { adminDesbord, adminLogin, allStudent, allTeacher, changePasswordTeacher, createTecher, deleteStudent, deleteTecher, studentChangePassword, sudentVerify } from "../controller/adminConteroller.js";
import authAdmin from "../middleware/authAdmin.js";
import upload from "../middleware/multer.js";

const adminRouter=express.Router();

adminRouter.post("/login",adminLogin)
adminRouter.post("/addtecher",upload.single("image"),authAdmin,createTecher)
adminRouter.post("/student/:studentId",authAdmin,sudentVerify)

adminRouter.get("/allstudent",authAdmin,allStudent)
adminRouter.get("/allteacher",authAdmin,allTeacher);
adminRouter.post("/deleteteacher/:teacherId",authAdmin,deleteTecher);
adminRouter.post("/changetecherpassword/:teacherId",authAdmin,changePasswordTeacher)

adminRouter.post("/studentdelete/:studentId",authAdmin,deleteStudent)
adminRouter.post("/changepassword/:studentId",authAdmin,studentChangePassword);

adminRouter.get("/admindesbord",authAdmin,adminDesbord);

export default adminRouter;