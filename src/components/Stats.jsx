import React from 'react'
import {stats} from "../constants"
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'


function Stats() {

const statRef = useRef()

// useGSAP(()=>{

// gsap.from(statRef.current,{
//   y:50,
//   duration:1,
//   scrollTrigger:{
//     trigger:statRef.current,

//   }
// })

// },[])


  return (
    <section className="md:flex  grid grid-cols-2  justify-center  md:gap-15 px-[20px]  py-5 bg-primary text-">

{
  stats.map((stat)=>(
<div ref={statRef}  key={stat.id} className="flex justify-center items-center gap-2 mb-5"  >

<h4 className="md:text-2xl text-xl  font-bold  text-white" >{stat.value}</h4>
<p className="md:text-[14px] text-[12px]  text-secondary uppercase " >{stat.title}  </p>
</div>

  ))
}


    </section>
  )
}

export default Stats