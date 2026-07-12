import React from 'react'
import star from "../assets/Star.svg"
import shield from "../assets/shield.svg"
import send from "../assets/send.svg"



function Business() {
  return (
    <div className="bg-primary grid md:grid-cols-2 grid-cols-1   section-padding gap-10">

<div className="flex flex-col gap-5 items-start">
  <p className="headingSize">
  You do the business, we’ll handle the money.
</p>
<p className="paraSize">
 With the right credit card, you can improve your financial life by building credit, earning rewards and saving money. But with hundreds of credit cards on the market.
</p>
<button className="btn-primary w-[170px]">
Get started
</button>
</div>



<div className="flex flex-col md:gap-10 gap-5 items-start ">

<div className="flex gap-5 justify-center items-center hover:gradient px-4 p-2 rounded-[20px] transition-colors duration-300 ease-in-out">
<div>
<img src={star} alt="" />
</div>
<div>
  <p className="headingPara font-semibold ">Rewards</p>
  <p className="paraSize">
    The best credit cards offer some tantalizing combinations of promotions and prizes
  </p>
</div>
</div>


<div className="flex gap-5 justify-center items-center hover:gradient px-4 p-2 rounded-[20px] transition-colors duration-300 ease-in-out">
<div>
<img src={shield} alt="" />
</div>
<div>
  <p className="headingPara font-semibold">100% Secure</p>
  <p className="paraSize">
    The best credit cards offer some tantalizing combinations of promotions and prizes
  </p>
</div>
</div>


<div className="flex gap-5 justify-center items-center hover:gradient px-4 p-2 rounded-[20px] transition-colors duration-300 ease-in-out">
<div>
<img src={send} alt="" />
</div>
<div>
  <p className="headingPara font-semibold">Balance Transfer</p>
  <p className="paraSize">
    The best credit cards offer some tantalizing combinations of promotions and prizes
  </p>
</div>
</div>





</div>

    </div>
  )
}

export default Business