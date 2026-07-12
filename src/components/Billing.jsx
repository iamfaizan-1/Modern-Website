import React from 'react'
import "./index.js"
import { apple, bill, google } from '../assets'




function Billing() {
  return (
 <section className="bg-primary grid md:pb-15 gap-7 pb-15 md:grid-cols-2 grid-cols-1 paddingX">

<div className=" flex justify-center md:justify-start">
<img src={bill} className="max-w-[500px] min-w-[300px] relative z-5"  alt="" />


<div className="absolute z-3 h-[50%] w-[50%]  -left-1/2 rounded-full "  style={{
  background: `rgba(255, 255, 255, 0.8)`,
  filter:"blur(750px)"
}}/>

</div>



{/* section 2 */}

<div className="flex flex-col gap-5  sm:w-[70%] sm:m-auto   md:items-start justify-center  sm:items-center ">
  <p className="headingSize">
  Easily control your billing & invoicing.
</p>
<p className="paraSize ">
Elit enim sed massa etiam. Mauris eu adipiscing ultrices ametodio aenean neque. Fusce ipsum orci rhoncus aliporttitor integer platea placerat.
</p>

<div className="flex gap-5" >
  <img src={apple} alt="" />
  <img src={google} alt="" />
</div>


</div>



 </section>
  
  )
}

export default Billing