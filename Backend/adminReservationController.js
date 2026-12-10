import {db} from './db.js'


export const getReservations = (req,res)=>{
    const sql = 'select * from reservations ORDER BY reservation_id DESC'

    db.query(sql,(error,results)=>{
        if(error){
            return res.json({msg:"Database Error"})
        }

        else{
            console.log(results)
            return res.json({msg:"Reservations fetched successfully",reservations:results})

        }
    })
}



export const updateReservations = (req,res)=>{
    const id = req.params.id
    const status = req.body.status

    const allowedStatus = ['Pending','Confirmed','Cancelled']

    if(!allowedStatus.includes(status)){
        return res.json({msg:"Invalid Reservation status"})
    }
    
    else{
        const sql = 'update reservations set status = ? where reservation_id= ?'
        console.log(id)
        console.log(status)

        db.execute(sql,[status,id],(error,results)=>{
            if(error){
                console.log(error)
                return res.json({msg:"Database Error"})
                
            }
            
            if(results.affectedRows===0){
                return res.json({msg:"Reservation not found"})
            }

            else{
                return res.json({msg:"Reservation Status updated",reservations:results,newStatus:status})
            }
        })
    }
}


export const deleteReservations = (req,res)=>{
    const id = req.params.id

    const sql = 'delete from reservations where reservation_id=?'

    db.query(sql,[id],(error,results)=>{

           if(error){
                return res.json({msg:"Database Error"})
            }

             if(results.affectedRows===0){
                return res.json({msg:"Reservation not found"})
            }


              else{
                return res.json({msg:"Reservation deleted"})
            }


    })
}