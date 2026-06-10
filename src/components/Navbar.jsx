import React, { useState } from 'react'
import {close, logo, menu} from '../assets'
import { RxCross2, RxHamburgerMenu } from "react-icons/rx";
function Navbar() {
 
 const[isOpen,setIsOpen] = useState(false)
  return (
    <div>




<nav className="py-3 px-6 flex items-center justify-between">

{/* logo */}
  <div>
    <img className="w-30" src={logo} alt="" />
  </div>

  {/*Dekstop list */}

<ul className="md:flex hidden gap-5 ">
  <li>Home</li>
  <li>Features</li>
  <li>Products</li>
  <li>Clients</li>
</ul>

{/* button */}

<div className="md:hidden" onClick={()=>{setIsOpen(!isOpen)}}>
 <span className={`transition-transform duration-300  ease-in-out  inline-block ${isOpen ? "rotate-180" : "rotate-0"}`} >
{
  isOpen ? <RxCross2 /> : <RxHamburgerMenu/>
}
 </span>
</div>




</nav>
{/* mobile list */}

<ul className={`${isOpen ? "flex flex-col top-60 bg-gray-500 items-center justify-center gap-5 py-10 transition-all ease-in-out duration-300 " : "hidden"}`}>
  <li>Home</li>
  <li>Features</li>
  <li>Products</li>
  <li>Clients</li>
</ul>



    </div>
  )
}

export default Navbar