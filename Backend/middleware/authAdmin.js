import jwt from "jsonwebtoken";

const authAdmin = async (req, res, next) => {
  try {
    const { token } = req.headers;
    if (!token) {
      return res.json({
        success: false,
        message: "Token Note Come",
      });
    }
    let data = jwt.verify(token, process.env.JWT_KEY);
    if (data.id !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
      return res.json({
        success: false,
        message: "The Not Found",
      });
    }
    next();
  } catch (error) {
    res.json({
      success: false,
      message: "User Not Authantacked",
      error,
    });
  }
};
export default authAdmin;
