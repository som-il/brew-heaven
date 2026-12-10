import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {db} from './db.js'
import dotenv from "dotenv";


dotenv.config();

export const adminLogin = (req,res)=>{


    
const {username,password} = req.body

if(!username || !password){
    return res.json({msg:'Please enter username and password'})
}

const sql = 'select * from admin where username=?'

db.execute(sql,[username],(error,results)=>{
    if(error){
        return res.json({msg:'Database error'})
    }

    if(results.length===0){
        return res.json({msg:'Invalid username'})
  
    }


const admin = results[0]

bcrypt.compare(password,admin.pasword_hash,(error,isMatch)=>{
    if(error){
        return res.json({msg:"password verification not successfull"})
    }

    if(!isMatch){
        return res.json({msg:'Invalid  password'})
    }



    else{
        const token = jwt.sign({id:admin.id,username:admin.username},process.env.JWT_SECRET,{expiresIn:"1d"})
        return res.json({msg:"Login Succesfull",token:token})
    }
})




})






}