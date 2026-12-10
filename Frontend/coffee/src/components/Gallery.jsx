import React from 'react'
import './Gallery.css'

function Gallery() {

    const images = [
  'photo-1501339847302-ac426a4a7cbb',
  'photo-1495474472287-4d71bcdd2085',
  'photo-1442512595331-e89e73853f31',
  'photo-1554118811-1e0d58224f24',
  'photo-1509042239860-f550ce710b93',
  'photo-1445116572660-236099ec97a0'
];
  return (
   <>
   <div className="gallery-container">

    <h2 className="gallery-title">Glimpse of Brew Heaven</h2>

    <p className="gallery-description">Beautiful spaces, delicious coffee and unforgattable moments</p>


     <div className="gallery-grid">
        {images.map((item,index)=>{
            return <>

            <div className='gallery-item' key={index}>
                <img src={`https://images.unsplash.com/${item}?auto=format&fit=crop&w=700&q=85`}/>
            </div>
            </>
        })}
     </div>

   </div>
   
   </>
  )
}

export default Gallery
