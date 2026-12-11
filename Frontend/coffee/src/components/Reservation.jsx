import React from 'react'
import {Coffee,Users,Clock,CalendarDays} from "lucide-react"
import { useState } from 'react'
import './Reservation.css'
import api_url from './api.js'

function Reservation() {

const [formData,setformData] = useState({
    name:'',
    email:'',
    phone:'',
    date:'',
    time:'',
    guests:'2',
    seating:'Indoor',
    requests:''
})




const time = [

    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '01:00 PM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
    '05:00 PM',
    '06:00 PM',
    '07:00 PM',
    '08:00 PM'
]


//const API_URL = 'http://localhost:2000/reservation'


function handleChange(e){
    const {name,value}= e.target

    setformData({...formData,[name]:value})
}

function onSumbit(e){
    e.preventDefault();
}

async function Reservation(){
    try{
        let response = await fetch(`${api_url}/reservation`,{
            method:'POST',
            headers:{"content-type":"application/json"},
            body:JSON.stringify({
                Name:formData.name,
                email:formData.email,
                phone:formData.phone,
                date:formData.date,
                time:formData.time,
                guests:formData.guests,
                seating:formData.seating,
                requests:formData.requests
            })
        });

        if(!response.ok){
            alert('Could not send')
        }

        else{
            const data = await response.json();
            alert(data.msg)

            if(data.msg=="Reservation Requests Submitted"){
                setformData({
                    name:'',
                    email:'',
                    phone:'',
                    date:'',
                    time:'',
                   guests:'2',
                 seating:'Indoor',
                   requests:''
                })
            }

        }
    }

    catch(error){
        alert(error)
    }
}



  return (
    <>
    <div className="reserve-container">

        <div className='reservation-heading'>

            <span className='tag'>

                <Coffee size={18}/>
            
            YOUR TABLE AWAITS
            
            </span>

            <h2> Reserve Your
                <span>Spot </span>
            </h2>

            <p className='para1'>Good cofee,great conversations and beautiful moments.
                Book Your Table and let us take care of the rest </p>

        </div>



        <div className='wrapper'>
            
            <span className="info-tag">BREW HEAVEN</span>

            <h3>Make Every Moment
                <br/>
                A Little More Special.
            </h3>

            <p className="para2">Whether it's a casual coffee date, a meeting with friends or a special celebration,
                we have the perfect corner watitng for you.
            </p>
            
            <div className='info-item'>
                <Coffee size={22}/>
            </div>


            <em>Freshly Brewed</em>

            <span className='premium'>Premium cofee made with love</span>
            
        </div>


        <div className='info-item'>

            <Users size={22}/>

            <em>Perfect Seating</em>

            <span>Comfortable spaces for everyone</span>

        </div>


        <div className='info-item'>

            <Clock size={22}/>

            <em>Opening Hours</em>

            <span>Monday-Sunday: 9AM - 8PM</span>
        </div>


      <div className='form'>

        <h3>Book Your Table</h3>

        <p className='para3'>Fill in your Details Below</p>


        <form onSubmit={onSumbit}>

        <label>Name</label>    <input type='text' placeholder='Enter your full name' required  value={formData.name} name='name' onChange={handleChange} />

        <label>Email</label>  <input type='email' placeholder='Enter your email' required  value={formData.email} name='email' onChange={handleChange} />

        <label>Phone</label> <input type="number" placeholder='Enter your number' required  value={formData.phone} name='phone' onChange={handleChange} />

        <label><CalendarDays size={15}/> Reservation Date</label> <input type='date' required value={formData.date} name='date' onChange={handleChange} />

        <label><Clock size={15}/>Time Slot</label> <select value={formData.time} required name='time' onChange={handleChange} >

           <option value=""> Select Time</option>

           {time.map((item,index)=> (
            <>
            <option key={index} value={item}>{item}</option>

            </>
           )
        )}
        </select>


        <label><Users size={15}/>Number of Guests</label>   <select value={formData.guests} name='guests' onChange={handleChange}>

           <option value="">Select Persons</option>
            <option value='1'>1 Person</option>
            <option value='2'>2 People</option>
            <option value='3'>3 People</option>
            <option value='4'>4 People</option>
            <option value='5'>5 People</option>
            <option value='6'>6 People</option>
            <option value='7'>7 People</option>
            <option value='8'>8 People</option>
       
        </select>


        <label>Seating Prefernce</label> <select value={formData.seating} name='seating' onChange={handleChange}>
            <option value="">Select Prefrences</option>
            <option value='Indoor'>Indoor</option>
            <option value='Outdoor'>Outdoor</option>
            <option value='Window'>Window Seat</option>
        </select>


        <label>Special Requests (optional)</label> <textarea placeholder='Any special requirements?' rows='3' value={formData.requests} name='requests' onChange={handleChange}>

        </textarea>


        <button type='submit' className='reservation-btn' onClick={Reservation}>Reserve My Table</button>

        </form>

      </div>





    </div>


    </>
  )
}

export default Reservation
