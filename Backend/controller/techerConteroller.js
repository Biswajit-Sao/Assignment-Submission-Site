import techerModel from "../model/techerModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const loginTecher = async (req, res) => {
  try {
    const { email, password } = req.body;
    const findData = await techerModel.findOne({email});
    if (findData) {
      const passwordChack = await bcrypt.compare(findData.password, password);
      if (passwordChack) {
        let token = jwt.sign({ id: findData._id }, process.env.JWT_KEY);
        res.json({
          success: true,
          message: "Login Success",
          token,
        });
      }
    }
  } catch (error) {
    res.json({
      success: false,
      message: "Data Submited Faled",
    });
  }
};

export {loginTecher}
