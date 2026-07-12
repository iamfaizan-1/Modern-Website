import React from 'react'
import { card } from '../assets'

function CardDeal() {
  return (
    <section className="bg-primary md:grid md:grid-cols-2 flex flex-col-reverse justify-center items-center  py-10 gap-10 md:gap-5  paddingX  ">
      <div className="flex flex-col gap-5 justify-center items-start sm:w-[80%]  ">
  <p className="headingSize">
  Find a better card deal in few easy steps
</p>
<p className="paraSize">
 With the right credit card, you can improve your financial life by building credit, earning rewards and saving money. But with hundreds of credit cards on the market.
</p>
<button className="btn-primary w-[170px]">
Get started
</button>
</div>

<div className="flex justify-center">
  <img src={card}  className="max-w-[350px] min-w-[200px]  " alt="" />
</div>



    </section>
  )
}

export default CardDeal