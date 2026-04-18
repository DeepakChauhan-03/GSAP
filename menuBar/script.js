var tl = gsap.timeline();

tl.to(".menu",{
    right:0,
    duration:0.9
})
tl.from(".menu h4",{
    x:150,
    duration:0.4,
    stagger:0.3,
    opacity:0
})

tl.pause();

let menubar = document.querySelector(".nav i");
menubar.addEventListener("click",function(){
    tl.play();
})