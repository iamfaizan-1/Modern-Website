import React from 'react'
import "./index.js"
import { apple, google } from '../assets'
import dribble from "../assets/dribble.png"
function Billing() {
  return (
 <section className="bg-primary grid md:pb-15 gap-7  md:grid-cols-2 grid-cols-1 md:px-15 px-6">

<div className=" flex flex-col gap-5">
  <p className="text-2xl text-white font-semibold">
    Last Transaction
  </p>

<div className='flex items-center justify-start gap-3 '>

<div className="flex gap-3">
  <div>
  <img src={dribble} alt="" />
</div>
<div>
  <p className="headingPara">Dribble Pro</p>
  <p className="paraSize">15 Days ago</p>
</div>
</div>
<div>
  <p className="paraSize">
    -$250,93
  </p>
</div>

</div>





<div className='flex items-center justify-start gap-3 '>

<div className="flex gap-3">
  <div>
  <img src={dribble} alt="" />
</div>
<div>
  <p className="headingPara">Dribble Pro</p>
  <p className="paraSize">15 Days ago</p>
</div>
</div>
<div>
  <p className="paraSize">
    -$250,93
  </p>
</div>

</div>

<div className='flex items-center justify-start gap-3 '>

<div className="flex gap-3">
  <div 
  style={
   {
     backgoundColor:"#B2215A"
   }
  }
  className="">
  <img src={dribble} alt="" />
</div>
<div>
  <p className="headingPara">Dribble Pro</p>
  <p className="paraSize">15 Days ago</p>
</div>
</div>
<div>
  <p className="paraSize">
    -$250,93
  </p>
</div>

</div>

</div>



{/* section 2 */}

<div className="flex flex-col gap-5 md:items-start items-center ">
  <p className="headingSize">
  Easily control your billing & invoicing.
</p>
<p className="paraSize">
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