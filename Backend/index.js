import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./config/db.js";
import adminRouter from "./router/adminRouer.js";
import userRouter from "./router/userRouer.js";
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/images", express.static("uploads"));
connectDB();

const port = process.env.PORT || 4000;

//API COLL
app.use("/admin/api",adminRouter)
app.use("/user/api",userRouter)


app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Server Run Success",
  });
});

app.listen(port, () => {
  console.log(`Server Run in :http://localhost:${port}/`);
});
