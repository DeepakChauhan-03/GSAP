let main = document.querySelector("#main");
let main2 = document.querySelector("#main2");
let cursor = document.querySelector("#main #cursor");

main.addEventListener("mousemove",function(dets){

    gsap.to(cursor,{
        x:dets.x,
        y:dets.y,
        duartion:1
    })
})

main2.addEventListener("mousemove",function(dets){

    gsap.to(cursor,{
        x:dets.x,
        y:dets.y,
        duartion:1
    })
})
