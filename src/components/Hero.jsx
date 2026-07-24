import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react';
import discount from "../assets/Discount.svg"
import Button from './Button'
import robot from "../assets/robot.png"
import gsap from 'gsap';
function Hero() {

const hero = useRef()
const btn = useRef()
const para = useRef()
const imgRef = useRef()

useGSAP(()=>{
const t1 = gsap.timeline({
  defaults:{
    opacity:0,
   duration:1 ,
   ease: "power2.out"
  }
})

t1.from('.heading1',{
  y:100
})
.from(".heading2", {
  y: 100,
},"-=0.4")
.from(".heading3", {
  y: 100,
},"-=0.4")
.from(para.current,{
  y:120
},"-=0.4")

.from(btn.current,{
  x:200,
  rotation:360,
},"-=0.4")
.from(imgRef.current,{
  y:-100,
  ease:"back.inOut",
  duration:1.5
},"-=0.4")




;


},{scope:hero})
  return (
  
  <section ref={hero} className="bg-primary  md:px-15 px-6 py-10 gap-10  md:py-10 flex md:flex-row flex-col ">
    {/* content */}
<div className="flex sm:flex-row flex-col gap-5 items-center w-[100%] md:w-[50%] ">
  <div className="flex flex-col gap-5">
  <div className="bg-gradient-to-r md:text-[15px] text-[13px]  from-gray-800 to-gray-900 rounded-[10px] flexRow w-[300px]">
<img src={discount} alt="" />
<span className="text-white">20%</span>
<span className="text-gray-400">DISCOUNT FOR</span>
<span className="text-white"> 1 MONTH</span>

</div>

<div>
  <p className="lg:text-[52px] md:text-[40px] text-[25px] font-semibold font-poppins" >
   <span   className="text-white heading1">
     THE NEXT 
     </span> <br/>
     <span  className="bg-gradient-to-r heading2 bg-clip-text text-transparent from-secondary to-white">GENERATION</span>
      <br />
      <span className="text-white heading3">
        PAYMENT METHOD
        </span> 
  </p>
</div>

<div>
  <p ref={para} className="text-gray-400 md:text-[15px] text-[12px]">
    Our team experts uses a methodology to identify the credit cards most likely to fit your needs we examin annual percentage rates, annual feex
  </p>
</div>
</div>
<div ref={btn} >
  <Button/>
</div>
</div>

{/* image */}

<div className="md:w-[50%] w-[100%] flex justify-center items-center" >
  <img ref={imgRef} className="w-[90%] h-[90%] object-contain relative  z-10" src={robot} width="100%"  alt="" />


<div className="absolute z-0 top-0  w-[40%] h-[50%] " style={{
  background: `rgba(255, 255, 255, 0.8)`,
  filter:"blur(750px)"
}}  >

</div>



</div>
    </section>
  )
}

export default Hero