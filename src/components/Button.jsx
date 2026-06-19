import React from 'react'
import arrowUp from "../assets/arrow-up.svg"
function Button() {
  return (
      <div>

        <button className="lg:h-[140px] lg:w-[140px]  md:h-[100px] md:w-[100px] w-[80px] h-[80px]  rounded-full bg-gradient-to-r from-secondary to-white cursor-pointer p-[2px]">
<div  className="bg-primary w-full h-full rounded-full flex flex-col justify-center items-center">
 
<div className="flex justify-center items-center">

  <p className="bg-gradient-to-r from-secondary to-white bg-clip-text text-transparent">Get</p>
  <img src={arrowUp} width="18px"  alt="" />
  
</div>
<div className="bg-gradient-to-r from-secondary to-white bg-clip-text text-transparent">
  <p>Started</p>
</div>


</div>
        </button>
      </div>
  )
}

export default Button