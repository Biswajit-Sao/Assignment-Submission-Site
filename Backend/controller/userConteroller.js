import userModel from "../model/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import techerModel from "../model/techerModel.js";

const register = async (req, res) => {
  try {
    const { name, email, password, deperment } = req.body;
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    const newData = new userModel({ name, email, password: hash, deperment });
    await newData.save();
    res.json({
      success: true,
      message: "Form Submut Succes You can Wate For Aprove",
      newData,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Data Submited Faled",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userData = await userModel.findOne({ email });

    if (userData.chack) {
      const passwordChack = await bcrypt.compare(password, userData.password);

      if (passwordChack) {
        let token = jwt.sign({ id: userData._id }, process.env.JWT_KEY);
        res.json({
          success: true,
          message: "Login Success",
          token,
        });
      } else {
        res.json({
          success: false,
          message: "invalide password",
        });
      }
    } else {
      res.json({
        success: false,
        message: "Data Submited Faled",
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: "Data Submited Faled",
    });
  }
};

const allTecher = async (req, res) => {
  try {
    const techerData = await techerModel.find({}).select("-password");
    res.json({
      success: true,
      message: "Data Fatch Success",
      techerData,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Data Submited Faled",
    });
  }
};

export { register, login, allTecher };
