import mongoose from "mongoose";

const formSchema = mongoose.Schema({
  techerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Techer",
  },
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  subject: {
    type: String,
    required: true,
  },
  deperment: {
    type: String,
    required: true,
  },
  passingYear: {
    type: String,
    required: true,
  },
  submitFile: {
    type: String,
    required: true,
  },
});

const formModel = mongoose.model("Form", formSchema);

export default formModel;
