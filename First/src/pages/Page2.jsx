import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";
import ScrollTrigger from "gsap/ScrollTrigger";
import ContentBox from "../components/ContentBox";
gsap.registerPlugin(ScrollTrigger);

const Page2 = () => {
  useGSAP(() => {
    let tl = gsap.timeline();
    tl.from(".services",{
        x:-40,
        opacity:0,
        dusartion:1,
        scrollTrigger:{
           trigger: ".page2",
           start: "top 80%",
           end: "top 30%",
           scrub: 3
        }
    })
    // gsap.from(".page2", {
    //   rotate: 360,
    //   scrollTrigger: {
    //     trigger: ".page2",
    //     start: "top 80%",
    //     end: "top 30%",
    //     scrub: 3,
    //   },
    // });
  });
  return (
    <div className="page2 px-12 py-16">
      <div className="services flex items-center gap-6 ">
        <h1 className="font-semibold text-4xl border p-1 bg-orange-500">Services</h1>
        <p className="">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Itaque 
          tempora unde eveniet <br /> commodi atque fuga ut suscipit quo explicabo
          sequi consequatur 
        </p>
      </div>
      <div className="box flex flex-wrap justify-around py-15">
        <ContentBox /> 
        <ContentBox />
        <ContentBox />
        <ContentBox />
      </div>
    </div>
  );
};

export default Page2;
