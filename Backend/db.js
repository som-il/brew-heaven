import mysql from 'mysql2'
import dotenv from "dotenv";

dotenv.config()

export const db = mysql.createPool({
   host:process.env.DB_HOST,
   user:process.env.DB_USER,
   port:Number(process.env.DB_PORT||4000),
   password:process.env.DB_PASSWORD,
   database:process.env.DB_NAME,

   ssl:{
    minVersion:"TLSv1.2"
   },

   waitForConnections:true,
   connectionLimit:10,
   queueLimit:0


})

/*db.connect((err)=>{
    if(err){
        console.error('Error connecting db')
        return;
    }
    console.log('db connected')
    
})*/

db.getConnection((error,connection)=>{
    if(error){
        console.error("Database connection Error",error.code)
         console.error("Database connection Error",error.message)
         console.error("Database error details :",{
            code:error.code,
            message:error.message,
            syscall:error.syscall,
            address:error.address,
            port:error.port
         })
        return
    }

    else{
        console.log('Database Connection established')
        connection.release()
    }

    
})
