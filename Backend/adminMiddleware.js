import jwt from 'jsonwebtoken'
import dotenv from "dotenv"

dotenv.config();


export const verifyAdmin = (req,res,next)=>{
    const authHeader = req.headers.authorization;

    console.log("Authorization header: ",authHeader)


    if(!authHeader || !authHeader.startsWith("Bearer")){
        return res.json({msg:"Access Denied please login first"})
    }

    const token = authHeader.split(" ")[1];

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);

        req.admin = decoded
        next()
    }
    catch(error){
        return res.json({msg:"Invalid or expired token"})
    }
}