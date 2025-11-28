const menulogo = document.querySelector(".menulogo")
const cross = document.querySelector(".cross")
const menubar = document.querySelector("#menubar")


function openMenu(){

    menubar.style.display="block"
    menulogo.style.display="none"
    cross.style.display="block"
}
function closeMenu(){

    menubar.style.display="none"
    menulogo.style.display="block"
    cross.style.display="none"
}


gsap.from(".logoimg , h1, .secondnav", {
    y:-50,
    duration:1,
    delay:0.5,
    opacity:0
})
gsap.from(".book, h2,p", {
    x:-50,
    duration:1,
    delay:0.5,
    opacity:0
})
gsap.from(".companylogo", {
    y:50,
    duration:1,
    delay:0.5,
    opacity:0
})

let tl = gsap.timeline();

tl.from(".ring", {
    y:-50,
    stagger:1,
    x:50,
    duration:1,
    opacity:0
})
tl.from(".horn, .share, .play, .heart, .map, .blackcir ,.smallcir, .bigcir, .logo1, .logo2 ", {
    scale:0,
    duration:1,
    opacity:0
})



