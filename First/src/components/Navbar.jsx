import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'
import {Flame} from 'lucide-react'

const Navbar = () => {
    useGSAP(()=>{
        let tl = gsap.timeline()
          tl.from(".leftlogo ",{
            y:-30,
            opacity:0,
            duration:1,
            delay:0.2
          })
           tl.from(".right h4",{
            y:-30,
            opacity:0,
            duration:1,
            delay:0.2,
            stagger:0.3
          })
    })
  return (
    <div className='flex justify-between p-5'>
        <div className="leftlogo flex items-center gap-1">
            <Flame color='red' size={44} />
               <h1 className='font-semibold text-4xl'>WizardZ</h1>
        </div>
        <div className="right flex items-center gap-6 font-medium text-2xl">
              <h4>Home</h4>
              <h4>About Us</h4>
              <h4>Services</h4>
              <h4>Pricing</h4>
              <h4 className='border-2 border-orange-500 px-2.5 py-1 rounded'>Sign Up</h4>
        </div>
    </div>
  )
}

export default Navbar
