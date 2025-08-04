import techerModel from "../model/techerModel.js";
import userModel from "../model/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      let token = jwt.sign(
        { id: process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD },
        process.env.JWT_KEY
      );
      res.json({
        success: true,
        message: "Admin Login Success Fully",
        token,
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: "Data Submited Faled",
    });
  }
};

const createTecher = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const file = req.file;
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    const techerData = new techerModel({
      name,
      email,
      password: hash,
      image: `${process.env.IMAGE_URL}/${file.filename}`,
    });
    await techerData.save();
    res.json({
      success: true,
      message: "Data Submited Success",
      techerData,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Data Submited Faled",
    });
  }
};

const sudentVerify = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { chackData } = req.body;
    if (studentId) {
      const updateData = await userModel.findByIdAndUpdate(studentId, {
        chack: chackData,
      });
      res.json({
        message: "Data Update",
        success: true,
        updateData,
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: "Data Submited Faled the Data SET",
    });
  }
};

const allStudent = async (req, res) => {
  try {
    const allData = await userModel.find({}).select("-password");
    res.json({
      success: true,
      message: "Data Fatch Success",
      allData,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Data Submited Faled",
    });
  }
};

const allTeacher = async (req, res) => {
  try {
    const teacherData = await techerModel.find({}).select("-password");
    res.json({
      success: true,
      message: "Success Data Fach",
      teacherData,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Data fatch fealde",
    });
  }
};

const deleteTecher = async (req, res) => {
  try {
    const { teacherId } = req.params;
    const deleteData = await techerModel
      .findByIdAndDelete(teacherId)
      .select("-password");
    res.json({
      success: true,
      message: "Data Deleted Success Fully",
      deleteData,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Data fatch fealde",
    });
  }
};

const changePasswordTeacher = async (req, res) => {
  try {
    const { password } = req.body;
    const { teacherId } = req.params;
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    const updateData = await techerModel.findByIdAndUpdate(teacherId, {
      password: hash,
    });
    res.json({
      success: true,
      message: "Data Update Success",
      updateData,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Data fatch fealde",
    });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const { studentId } = req.params;
    const DeleteData = await userModel.findByIdAndDelete(studentId);
    res.json({
      success: true,
      message: "Student Delete SuccessFully",
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Data fatch fealde",
    });
  }
};

const studentChangePassword = async (req, res) => {
  try {
    const { password } = req.body;
    const { studentId } = req.params;
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    const updateData = await userModel.findByIdAndUpdate(studentId, {
      password: hash,
    });
    res.json({
      success: true,
      message: "Update Success",
      updateData,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Data fatch fealde",
    });
  }
};

const adminDesbord = async (req, res) => {
  try {
    const stusentData = await userModel.find({});
    const teacherData = await techerModel.find({});
    const studentAprove = await userModel.find({ chack: true });
    const studentAproveNot = await userModel.find({ chack: false });

    res.json({
      success: true,
      stusentData,
      teacherData,
      student: stusentData.length,
      techer: teacherData.length,
      aciveStudent: studentAprove.length,
      aciveStudentData: studentAprove,
      studentAproveNot: studentAproveNot.length,
      studentAproveNotData: studentAproveNot,
    });
  } catch (error) {}
};

export {
  createTecher,
  sudentVerify,
  adminLogin,
  allStudent,
  allTeacher,
  deleteTecher,
  changePasswordTeacher,
  deleteStudent,
  studentChangePassword,
  adminDesbord,
};
