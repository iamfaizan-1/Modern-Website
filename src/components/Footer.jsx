import React, { useState } from 'react'
import { facebook, instagram, linkedin, logo, twitter } from '../assets'
import { IoMdArrowDropdown } from 'react-icons/io'

function Footer() {

const[isOpen, setIsOpen] = useState(null)



  return (
    <section className="bg-primary  section-padding">


{/* footer for desktop screen */}

<div className=" hidden md:grid md:grid-cols-4">
  <div>
  <img src={logo} alt="" />
  <p className="paraSize mt-3">A new way to make the payments easy, reliable and secure.</p>
</div>





<div className="flex flex-col items-center">

<div>
  <p className="text-white mb-4">Community</p>
<ul className="paraSize">
  <li className="mb-2">Help Center</li>
  <li className="mb-2">Partners</li>
  <li className="mb-2">Suggestions</li>
  <li className="mb-2">Blog</li>
  <li className="mb-2">Newsletters</li>
</ul>
</div>

</div>

<div className="flex flex-col items-center">

<div>
  <p className="text-white mb-4">Useful Links</p>
<ul className="paraSize">
  <li className="mb-2">Content</li>
  <li className="mb-2">How it works</li>
  <li className="mb-2">Create</li>
  <li className="mb-2">Explore</li>
  <li className="mb-2">Terms and Services</li>
</ul>
</div>

</div>



<div className="flex flex-col items-center">

<div>
  <p className="text-white mb-4">Partner</p>
<ul className="paraSize">
  <li className="mb-2">Our partner</li>
  <li className="mb-2">Become a partner</li>
</ul>
</div>

</div>
</div>



{/* footer for mobile screen */}


<div className="md:hidden flex flex-col">
  <div>
  <img src={logo} className="max-w-[150px] mb-5" alt="" />
</div>


<div className="border-b border-gray-600 pb-2" onClick={()=> setIsOpen(isOpen==="community" ? null:"community" )}>
  <div className="flex justify-between">
  <p className="text-white mb-4">Community</p>
<IoMdArrowDropdown className={`text-white transition-transform duration-300 ${isOpen==='community'?'rotate-180':'rotate-0'}  `}   />
</div>

<div
  className={`overflow-hidden transition-all duration-400 ease-in-out ${
    isOpen === "community" ? "max-h-60 opacity-100 mt-4" : "max-h-0 opacity-0"
  }`}
>
  <ul className="paraSize">
    <li className="mb-2">Help Center</li>
    <li className="mb-2">Partners</li>
    <li className="mb-2">Suggestions</li>
    <li className="mb-2">Blog</li>
    <li className="mb-2">Newsletters</li>
  </ul>
</div>
</div>

{/* useful links */}



<div className="border-b border-gray-600 py-3">
  

<div className="flex justify-between"  onClick={()=> setIsOpen(isOpen==="useful" ? null:"useful" )}>
  <p className="text-white mb-4">useful links</p>
<IoMdArrowDropdown className={`text-white transition-transform duration-300 ${isOpen==='useful'?'rotate-180':'rotate-0'}  `}  />
</div>

<div
  className={`overflow-hidden transition-all duration-400 ease-in-out ${
    isOpen === "useful" ? "max-h-60 opacity-100 mt-4" : "max-h-0 opacity-0"
  }`}
>
  <ul className="paraSize">
  <li className="mb-2">Content</li>
  <li className="mb-2">How it works</li>
  <li className="mb-2">Create</li>
  <li className="mb-2">Explore</li>
  <li className="mb-2">Terms and Services</li>
</ul>
</div>

</div>

{/* partner */}


<div className=" py-3">
  

<div className="flex justify-between"  onClick={()=> setIsOpen(isOpen==="partner" ? null:"partner" )}>
  <p className="text-white mb-4">Partner</p>
<IoMdArrowDropdown className={`text-white transition-transform duration-300 ${isOpen==='partner'?'rotate-180':'rotate-0'}  `}  />
</div>

<div
  className={`overflow-hidden transition-all duration-400 ease-in-out ${
    isOpen === "partner" ? "max-h-60 opacity-100 mt-4" : "max-h-0 opacity-0"
  }`}
>
  <ul className="paraSize">
  <li className="mb-2">Our partner</li>
  <li className="mb-2">Become a partner</li>
</ul>
</div>

</div>


</div>



<div>
  <hr className="border-gray-600 mt-5"/>
</div>


{/* copyright section */}
<div className="mt-10 flex justify-between">

<p className='paraSize'>
  Copyright 
  2021 HooBank. All Rights Reserved.
</p>

<div className="flex gap-5">
  <img src={instagram} alt="" />
  <img src={facebook} alt="" />
  <img src={linkedin} alt="" />
  <img src={twitter} alt="" />
</div>
</div>


    </section>
  )
}

export default Footer