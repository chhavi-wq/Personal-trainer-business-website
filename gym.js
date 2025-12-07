
let emails = document.querySelectorAll(".email"); 

emails.forEach(email => {
  let create = email.querySelector(".create"); 

  email.addEventListener("mouseover", () => {
    create.style.transition = "transform 2s ease";
    create.style.transform = "rotate(360deg)";
  });

  email.addEventListener("mouseleave", () => {
    create.style.transform = "rotate(0deg)";
  });
});
var tl=gsap.timeline();
tl.to("#page1 #after",{
  left:0,
  duration:0.6,
})
tl.from("#after h1",{
  opacity:0,
  x:30,
  duration:0.5,
  stagger:0.2
})
tl.pause();
var cross=document.querySelector("#after i");
var menu = document.querySelector(".navbar i");
menu.addEventListener("click",function(){
  tl.play();
})
cross.addEventListener("click",function(){
  tl.reverse();
})
gsap.to("#page3 h2",{
  transform:"translateX(-150%)",
  scrollTrigger:{
    trigger:"#page3",
    scroller:"body",
    start:"top 0%",
    end:"top -150%",
    scrub:1.5,
    pin:true,
  }
})

var path= `M 10 100 Q 700 100 1450 100`;
var finalPath=`M 10 100 Q 700 100 1450 100`;
var string = document.querySelector("#string");
string.addEventListener("mousemove",function(dets){
  var rect = string.getBoundingClientRect();
  var relativeY = dets.clientY - rect.top; 
  relativeY = Math.max(20, Math.min(180, relativeY));
  path=`M 10 100 Q 700 ${relativeY} 1450 100`
  gsap.to("svg path",{
    attr: {d: path},
    duration:0.3,
    ease:"power3.out" 
  })
})
string.addEventListener("mouseleave",function(dets){
    gsap.to("svg path",{
      attr:{d:finalPath},
      duration:1.5,
      ease:"elastic.out(1,0.2)"
    })
})

gsap.from("#page1 .navbar",{
  duration:0.9,
  y:-40,
  opacity:0,
})
gsap.from(".marquee-inner span",{
  y:50,
  duration:1.5,
  delay:0.2,
  stagger:0.2,
  opacity:0
})
gsap.from("#joins",{
  y:60,
  opacity:0.2,
  duration:1,
  scrollTrigger:{
    trigger:"#page2",
    scroller:"body",
    start:"top 10%",
    end:"top -150%",
  }
})
gsap.from("#text h1",{
  opacity:0,
  y:40,
  duration:1,
  stagger:0.3,
  scrollTrigger:{
    trigger:"#text",
    scroller:"body",
    start:"top 10%",
    end:"top -150%",
  }
})
main.addEventListener("mousemove",function(dets){
  gsap.to(circle,{
    x:dets.x,
    y:dets.y,
    duration:1,
    ease:"back.out"
  
})
})
window.addEventListener("wheel",function(dets){
  if(dets.deltaY>0){
  gsap.to("#marquee",{
  transform:'translateX(-200%)',
  duration:4,
  repeat:-1,
  ease:"none"
})
gsap.to("#marquee img",{
  rotate:180,
  duration:1
})
  }
  else{
    {
  gsap.to("#marquee",{
  transform:'translateX(0%)',
  duration:4,
  repeat:-1,
  ease:"none"
})
gsap.to("#marquee img",{
  rotate:0,
  duration:1
})

  }}
})
var circle=document.querySelector("#circle");
let textImgs = document.querySelectorAll("#text img");  
textImgs.forEach(function(img){
    img.addEventListener("mouseenter", function () {
      circle.innerHTML="View More";
        gsap.to(circle, {
            scale: 4,
            duration: 0.6,
            ease:"back.out"
            
        });
    });
img.addEventListener("mouseleave", function () {
        circle.innerHTML="";
        gsap.to(circle, {
            scale: 1,
            duration: 0.3,
            backgroundColor:"white"
        });
    });
});
let blocks = document.querySelectorAll(".block img");
blocks.forEach(function(img){
  img.addEventListener("mousemove", function() {
    gsap.to(img, {
      scale: 1.1,
      duration: 0.3
    });
  });

  img.addEventListener("mouseleave", function() {
    gsap.to(img, {
      scale: 1,
      duration: 0.3
    });
  });
});
