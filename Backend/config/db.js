import mongoose from "mongoose";

function connectDB(){
    mongoose.connect(`${process.env.MONGODB_URL}/A_text_form`).then(()=>{
        console.log("Mongodb Connected 😀")
    }).catch((err)=>{
        console.log(err)
    })
}

export default connectDB;