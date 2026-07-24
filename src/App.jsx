import React from 'react'

import {Navbar,Billing,Business,Button,CardDeal,Clients,CTA, FeedbackCard,Footer,GetStarted,Hero,Stats,Testimonial} from './components'
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from 'gsap';


gsap.registerPlugin(ScrollTrigger);


function App() {
  return (
    <div>

{/* navbar */}
<div className=" bg-primary text-white">
  <div>
    <Navbar/>
    
  </div>
</div>

{/* hero section */}

<div>
  <div>
    <Hero/> 
  </div>
</div>

<div>
  <div>
    <Stats/>
  </div>
</div>



<div>
  <div>

<Business/>
<Billing/>



  </div>
</div>

<div>
  <div>
    <CardDeal/>
  </div>
</div>


<div>
  <div>
    <FeedbackCard/>
  </div>
</div>


<div>
  <div>
    <Testimonial/>
  </div>
</div>


<div>
  <div>
    <CTA/>
  </div>
</div>


<div>
  <div>
    <Footer/>
  </div>
</div>

    </div>
  )
}

export default App