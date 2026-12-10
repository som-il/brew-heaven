import React from 'react'
import {ArrowUpRight} from 'lucide-react'
import './About.css'


function About() {
  return (
   <>
   <div className="about-section"> 

    <div className="image">
        <img className='img' src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=85" alt="Warm Coffee Photo"></img>

        <div className='badge'>
            <strong>Since</strong>
            <span>2024</span>

            <small>BREWING HAPPINESS</small>
        </div>


        <div className='content'>

            <p className='tag'>OUR STORY</p>

            <h2 className="title">More Than Coffee
                 <br/>

                 It's A <strong>Feeling</strong>

            </h2>



            <p className='description'>
                From carefully selected coffee beans to freshly prepared treats,
                every detailed is designed to make your experience special.
            </p>

            <button className="contact">
                Get To Know Us <ArrowUpRight size={18}/>
            </button>


            <div className='stats'>

                <strong>100%</strong>
                <span>Quality Beans</span>

                <strong>Fresh</strong>
                <span>Every Single Day</span>
            </div>

            
        </div>


    </div>
   </div>
   </>
  )
}

export default About
