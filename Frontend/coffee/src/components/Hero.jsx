import React from 'react'
import {ArrowRight, Coffee,Play} from 'lucide-react'
import './Hero.css'
import { useNavigate } from 'react-router-dom'

function Hero() {

    let navigate = useNavigate()
  return (
  <>
  <div className='hero-container'>

    <div className='tag'>
        <Coffee size={16}/>
        <span>YOUR DAILY DOSE OF HAPPINESS</span>
    </div>

    <h1>
        Life Begins
        <br/>

        After <span>Coffee.</span>

    </h1>


    <p>
        Discover the art of freshly brewed coffee,
        delicious flavours and beautiful moments.
        Your favourite corner is waiting for you.
    </p>


    <div className='btns'>
        
        <button className='primary-btn' onClick={()=>{navigate('/menu')}}>Explore Our Menu

            <ArrowRight size={18}/>
        </button>

        <button className='outline-btn' onClick={()=>{navigate('/about')}}>
         <Play size={16}/>   Discover Us
        </button>

    </div>


    <div className='bottom'>

        <strong>100%</strong>
        <span>Fresh Coffee</span>

        <strong>Everyday</strong>
        <span>Good Vibes</span>

        <strong>Made With</strong>
        <span>Passion</span>
    </div>


  </div>
  </>
  )
}

export default Hero
