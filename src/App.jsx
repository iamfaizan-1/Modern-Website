import React from 'react'

import {Navbar,Billing,Business,Button,CardDeal,Clients,CTA, FeedbackCard,Footer,GetStarted,Hero,Stats,Testimonial} from './components'

function App() {
  return (
    <div>

{/* navbar */}
<div className="text-2xl bg-primary text-white">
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
<Billing/>
<Business/>
<Button/>
<CardDeal/>
<Clients/>
<CTA/>
 <FeedbackCard/>
 <Footer/>
 <GetStarted/>

 <Stats/>
 <Testimonial/>
 <FeedbackCard/>


  </div>
</div>


    </div>
  )
}

export default App