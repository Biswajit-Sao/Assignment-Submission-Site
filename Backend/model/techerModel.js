import mongoose from "mongoose";

const techerSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  image:{
    type:String
  }
});

const techerModel=mongoose.model("Techer",techerSchema);

export default techerModel;