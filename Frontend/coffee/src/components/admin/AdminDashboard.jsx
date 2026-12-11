import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useState,useEffect } from 'react'
import './AdminDashboard.css'
import api_url from '../api.js'

function AdminDashboard() {

const [reservations,setReservations] = useState([])
const [error,setError] = useState("")
const [loading,setLoading] = useState(false);

const [searchTerm,setSearchTerm] = useState("")

const navigate = useNavigate();
//const URL = "http://localhost:2000/allReservations"




async function updateStatus(id,newStatus){
    const token = localStorage.getItem("adminToken");

    try{
        let response = await fetch(`${api_url}/reservations/${id}/status`,{
            method:"PATCH",
            headers:{"content-type":"application/json",Authorization:`Bearer ${token}`},
            body:JSON.stringify({status:newStatus})
        })

        const data = await response.json();
        let newstatus = data.newStatus
        //console.log(data)
        console.log(newstatus)
      

        if(!response.ok){
            setError(data.msg)
        }

        else{
            /*setReservations((prevReservations)=>{
               
              return  prevReservations.map((reservation)=>{
                    
                    reservation.reservation_id== id  ? {...reservation, status:newstatus}:reservation
                })
            })*/

                let updated = reservations.map((item)=>{
                   return item.reservation_id== id ? {...item,status:newStatus}: item
                })

                setReservations(updated)

                console.log(reservations)
            


          
            alert('Reservation Status Updated')
        }


    }
    catch(error){
        alert(error.message)
    }
}




useEffect(()=>{
    const fetchReservations = async ()=>{
        const token = localStorage.getItem("adminToken");

      

        if(!token || undefined){
            navigate("/admin")
            return;
        }

        else{

            try{
                const response = await fetch(`${api_url}/allReservations`,{
                    method:"GET",
                    headers:{Authorization:`Bearer ${token}`}
                })

                const data = await response.json();

                if(!response.ok){
                    if(response.status==401){
                        localStorage.removeItem("adminToken")
                        navigate("/admin");
                    }

                    setError(data.msg)
                }


                setReservations(data.reservations||[])
                
            
                
                  

            }
            catch(error){
                if(error){
                    setError(error.message)
                }
            }

            

        }
    }

    fetchReservations()
},[])



async function deleteReservation(id){

  const confirmDelete = window.confirm("Are you sure you want to Delete this Reservation?")

        if(!confirmDelete){
            return;
        }


    let token = localStorage.getItem("adminToken")

    try{


    let response = await fetch(`${api_url}/reservations/${id}`,{
        method:"DELETE",
        headers:{Authorization: `Bearer ${token}`}
        
    })

    let data = await response.json()

    if(!response.ok){
        setError(data.msg)
    }



    else{
        let updateDelete = reservations.filter((item)=>{
            return item.reservation_id!==id
        })

        setReservations(updateDelete)
        alert(data.msg)
    }

}
catch(error){
    setError(error.message)
}

}


const filteredReservations = reservations.filter((item) => {

    const search = searchTerm.trim().toLowerCase();

    return (
        item.name.toLowerCase().includes(search) ||
        item.email.toLowerCase().includes(search) ||
        item.phone.includes(search)
    );

});


  return (
    <>
     <div className="admin-dashboard">

            <h1>Brew Haven Admin Dashboard</h1>

            <p>Manage your restaurant reservations</p>

            {error && <p>{error}</p>}

            <h2>All Reservations</h2>

            <input type="text" placeholder="Search by name, email or phone..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="search-input"/>

            {filteredReservations.length === 0 ? (

                <p>No reservations found.</p>

            ) : (

                <div>

                    {filteredReservations.map((reservation) => {

                        return <>

                        <div key={reservation.id}>

                            <h3>{reservation.name}</h3>

                            <p>Email: {reservation.email}</p>

                            <p>Phone: {reservation.phone}</p>

                            <p>Date: {reservation.reservation_date}</p>

                            <p>Time: {reservation.reservation_time}</p>

                            <p>Guests: {reservation.guests}</p>

                            <p>Status: {reservation.status}</p>

                            <button onClick={()=>{updateStatus(reservation.reservation_id,"Confirmed")}} disabled={reservation.status==="Confirmed"}>Confirm</button>
                            <button onClick={()=>{updateStatus(reservation.reservation_id,"Cancelled")}} disabled={reservation.status==="Cancelled"}>Cancel</button>
                            <button className="delete-btn" onClick={() =>deleteReservation(reservation.reservation_id)}>Delete</button>

                            <hr />

                        </div>

                        </>

                        

})}                 







                </div>

            )}

        </div>
    </>
  )
}

export default AdminDashboard
