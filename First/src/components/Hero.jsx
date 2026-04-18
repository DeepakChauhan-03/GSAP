import { useGSAP } from "@gsap/react";
import React from "react";
import gsap from 'gsap'
const Hero = () => {
    useGSAP(()=>{
       gsap.from(".lefthero ",{
        x:-50,
        opacity:0,
        duration:1
       })
    })
  return (
    <div className="flex items-center justify-between px-20 ">
      <div className="lefthero flex flex-col gap-7 items-start">
        <h1 className="font-semibold text-6xl">Navigating the <br /> digital landscape <br />for success</h1>
        <p className="">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi
          voluptatibus consequuntur  laudantium nulla,  saepe minima  iusto,
          impedit veniam tempora  corrupti maiores hic sunt dignissimos commodi
          magnam neque officiis eaque!
        </p>
        <button className="bg-orange-600 text-white px-6 py-3 rounded-lg">Book & consultation</button>
      </div>
      <div className="right">
        <img
          src="https://file.aiquickdraw.com/imgcompressed/img/compressed_972fca37d8a917d3ffd2edeec43066a6.webp"
          alt=""
        />
      </div>
    </div>
  );
};

export default Hero;
