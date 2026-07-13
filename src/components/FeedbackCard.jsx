import React from 'react'
import { people01, people02, people03, quotes } from '../assets'

function FeedbackCard() {
  return (
    <section className="bg-primary ">

<div className="flex flex-col sm:flex-row  gap-5 justify-between   items-center section-padding">
  <p className="headingSize sm:w-[40%]  ">What People are saying about us</p>
<p className="paraSize sm:w-[40%] ">Everything you need to accept card payments and grow your business anywhere on the planet.</p>

</div>

{/* card section */}

<div className="md:grid-cols-3 grid sm:grid-cols-2 gap-5  grid-cols-1 paddingX ">



<div className="relative group rounded-xl mb-7 overflow-hidden">

  {/* Gradient Layer */}
  <div className="absolute inset-0 gradient transition-opacity duration-300 ease-in-out group-hover:opacity-0"></div>

  {/* Content */}
  <div className="relative flex flex-col gap-5 p-5">
    <div>
      <img src={quotes} alt="" />
    </div>

    <div className="text-white">
      <p>
        Money is only a tool. It will take you wherever you wish, but it will not replace you as the driver.
      </p>
    </div>

    <div className="flex gap-3">
      <div>
        <img src={people01} alt="" />
      </div>

      <div>
        <p className="text-white">Herman Jensen</p>
        <p className="paraSize">Founder & Leader</p>
      </div>
    </div>
  </div>

</div>



<div className="flex flex-col gap-5 p-5 hover:gradient transition-colors ease-in-out duration-300 rounded-xl mb-7">
  <div >
    <img src={quotes} alt="" />
  </div>
  <div className="text-white">
    <p>
      Money is only a tool. It will take you wherever you wish, but it will not replace you as the driver.
    </p>
  </div>

<div className="flex gap-3">

<div>
    <img src={people02}  alt="" />
</div>
<div>
<p className="text-white">Herman Jensen</p>
<p className="paraSize">Founder & Leader</p>

</div>
</div>

</div>


<div className="flex flex-col gap-5 p-5 hover:gradient transition-colors ease-in-out duration-300 rounded-xl">
  <div >
    <img src={quotes} alt="" />
  </div>
  <div className="text-white">
    <p>
      Money is only a tool. It will take you wherever you wish, but it will not replace you as the driver.
    </p>
  </div>

<div className="flex gap-3">

<div>
    <img src={people03}  alt="" />
</div>
<div>
<p className="text-white">Herman Jensen</p>
<p className="paraSize">Founder & Leader</p>

</div>
</div>

</div>





</div>


    </section>
  )
}

export default FeedbackCard