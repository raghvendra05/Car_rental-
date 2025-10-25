import  jwt  from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req,res,next)=>{

    const token  = req.headers.authorization;
    if(!token){
        return res.json({
            success:false,
            message:"not authorized"
        })
    }
        try{
            const userId = jwt.verify(token,process.env.JWT_SECRET)

            if(!userId){
                return res.json({
                    success:false,
                    message:"not authorized"})
            }
            
            req.user = await User.findById(userId).select("-password") // - (minus) in .select() means exclude that field from the query result
            next();
        }catch(error){
            res.json({
                success:false,
                message:"not authorized"
        })
    }
}
