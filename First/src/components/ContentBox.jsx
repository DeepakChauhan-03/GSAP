import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const ContentBox = () => {
    useGSAP(()=>{
         gsap.from(".box", {
        x:-40,
        opacity:0,
        duartion:1,
      scrollTrigger: {
        trigger: ".box",
        start: "top 80%",
        end: "top 30%",
        scrub: 2,
      },
    });
    })
  return (
    <div className='py-5 '>
       <div className="box h-52 w-150 border-2 rounded-3xl  flex justify-between px-9 py-5 border-b-7 ">
          <div className="cleft flex flex-col justify-between">
              <h1 className='font-light text-4xl '>Search engine optimization</h1>
              <div className="learn flex gap-4 items-center">
                <ArrowUpRight className='h-10 w-10  bg-orange-500 text-white rounded-full '/>
                <h4 className='font-medium'>Learn More</h4>
              </div>
          </div>
          <div className="cright">
               <img 
                className='h-40 object-contain'
               src="https://img.freepik.com/free-vector/illustrationn-megaphone-monochrome-style-isolated-white-background_1284-38767.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
          </div>
       </div> 
    </div>
  )
}

export default ContentBox
