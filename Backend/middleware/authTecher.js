import jwt from "jsonwebtoken";

const authTecher=async (req,res,next)=>{
    try {
        const {token}=req.headers;
        if(!token){
            return res.json({
                success:false,
                message:"Token Note Come"
            })
        }
        let data=jwt.verify(token, process.env.JWT_KEY);
        req.body.techerId=data.id;
        next();
    } catch (error) {
        res.json({
            success:false,
            message:"User Not Authantacked",
            error
        })
    }
}

export default authTecher;