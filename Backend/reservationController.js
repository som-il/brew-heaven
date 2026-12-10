import {db} from './db.js'


function convertTime(time) {
    if (typeof time !== "string") return null;

    const value = time.trim();

    // 12-hour format: 09:00 AM
    const twelveHour = value.match(
        /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i
    );

    if (twelveHour) {
        let hours = Number(twelveHour[1]);
        const minutes = Number(twelveHour[2]);
        const period = twelveHour[3].toUpperCase();

        if (hours < 1 || hours > 12 || minutes > 59) {
            return null;
        }

        if (period === "AM" && hours === 12) hours = 0;
        if (period === "PM" && hours !== 12) hours += 12;

        return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00`;
    }

    // 24-hour format: 14:30 or 14:30:00
    const twentyFourHour = value.match(
        /^([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/
    );

    if (twentyFourHour) {
        const seconds = twentyFourHour[3] || "00";
        return `${twentyFourHour[1]}:${twentyFourHour[2]}:${seconds}`;
    }

    return null;
}




export const Reservation = (req,res)=>{

    const {Name,email,phone,date,time,guests,seating,requests}= req.body;

    if(!Name || !email || !phone || !date || !time || guests==null || !seating){
        return res.json({msg:'Please fill in all required fields'})
    }


// validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const cleanEmail = email.trim()

    if(!emailPattern.test(cleanEmail)){
        return res.json({msg:'Please enter a valid email address'})
    }


    // validate guests
    
    const guestCount = Number(guests);

    if(!Number.isInteger(guestCount) || guestCount <1){
        return res.json({msg:'Number of guests must be at least 1'})
    }


    // validate phone

    if(phone.length>10){
        return res.json({msg:'Phone Number must be 10 digits'})
    }


   /*if(typeof date!=="string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)){
    return res.json({msg:"please provide the date in YYYY-MM-DD format"})
   }

   const parsedDate = new Date(`${date}T00:00:00Z`);

   if(Number.isNaN(parsedDate.getTime())|| parsedDate.toISOString().slice(0,10)!==date){
    return res.json({msg:'please provide a valid date'})
   }*/





    const reservationTime = convertTime(time)

    if(!reservationTime){
        return res.json({msg:'please select a vaild time'})
    }


    const sql = `insert into reservations(name,email,phone,reservation_date,reservation_time,guests,seating,special_requests) values(?,?,?,?,?,?,?,?)`

    db.execute(sql,[Name,email,phone,date,reservationTime,guests,seating,requests],(error,results)=>{
        if(error){
            console.log(error)
            return res.json({msg:'Reservation Error'})
        }

        else{
            res.json({msg:"Reservation Requests Submitted"
                     

            })
        }
    })

}