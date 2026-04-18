gsap.from("#page1 #box1",{
    scale:0,
    delay:1,
    duartion:3,
    rotate:360
})

gsap.from("#page2 #box2",{
    scale:0,
    delay:1,
    duartion:3,
    rotate:360,
    scrollTrigger:{
        trigger:"#page2 #box2",
        scroller:"body",
        scrub:2
    }

})

gsap.to("#page3 h1",{
    transform: "translateX(-130%)",
    scrollTrigger:{
        trigger:"#page3",
        scroller:"body",
        start:"top 0%",
        end:"top -100%",
        scrub:2,
        pin:true
    }
})