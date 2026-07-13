import React from 'react'
import { airbnb, binance, coinbase, dropbox } from '../assets'

function Testimonial() {
  return (
    <section className="grid md:grid-cols-4 grid-cols-2 section-padding  bg-primary items-center justify-center">
      <div className="flex  sm:justify-center justify-start mb-5 items-center">
        <img src={airbnb} alt="" className=" max-w-[120px]  " />
      </div>
    <div className="flex justify-center mb-5 items-center">
      
       <img src={binance} alt="" className="max-w-[150px]" />
      
      </div> 

<div className="flex sm:justify-center justify-start mb-5 items-center">
   <img src={coinbase} alt="" className="max-w-[120px]"/>
</div>
     
     <div className="flex justify-center mb-5 items-center">
       <img src={dropbox} alt="" className="max-w-[150px]" />
     </div>
    </section>
  )
}

export default Testimonial