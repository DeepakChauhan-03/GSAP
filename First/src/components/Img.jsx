import { useGSAP } from '@gsap/react'
import React from 'react'
import gsap from 'gsap'

const Img = () => {
useGSAP(()=>{
    gsap.from(".brand",{
         y:40,
         duration:1,
         opacity:0,
         stagger:0.3
    })
})

  return (
    <div className=" flex flex-wrap items-center justify-between  px-25">
      
      <img className=" brand h-21 object-contain" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRY3u_v1Pjec6bCAbE14-H52DhvR434HcK-w&s" alt="" />
      
      <img className=" brand h-25 object-contain" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw7wimLpRa8bOrabA-hwCNrU-RGasQpzelpA&s" alt="" />
      
      <img className=" brand h-28 object-contain" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8bjN-mck7VNBPJMKjCfyZ5fBxfX2CHaMjvA&s" alt="" />
      
      <img className=" brand h-8 object-contain" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYNC7NypT169LYktMtrQfFDLM5-1Ce-7Y53g&s" alt="" />
      
      <img className="brand h-24 object-contain" src="https://i.pinimg.com/564x/a9/fe/31/a9fe319b1a4877cf7fcc9e028cf55d70.jpg" alt="" />

    </div>
  )
}

export default Img