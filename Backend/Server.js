import express from 'express';
import { Reservation } from './reservationController.js';
import cors from 'cors'
import {verifyAdmin} from "./adminMiddleware.js"

import { adminLogin } from './adminController.js';

import { getReservations,updateReservations,deleteReservations } from './adminReservationController.js';
import dotenv from "dotenv"
dotenv.config()

console.log("DB CONFIG CHECK:",{
    hostPresent:!!process.env.DB_HOST,
    portPresent:!!process.env.PORT,
    userPresent:!!process.env.DB_USER,
    databasePresent:!!process.env.DB_NAME
})

const app = express();


app.use(express.json())
app.use(cors())


app.get('/',(req,res)=>{
    res.send('helo')
})

app.post('/reservation',Reservation)
app.post('/adminLogin',adminLogin)

app.get("/dashboard",verifyAdmin,(req,res)=>{
    res.send({msg:"Welcome to Brew heaven Dahboard",
        admin:req.admin
    })
})


console



app.get("/allReservations",verifyAdmin,getReservations)

app.patch("/reservations/:id/status",verifyAdmin,updateReservations)

app.delete("/reservations/:id",verifyAdmin,deleteReservations)




app.listen(2000)