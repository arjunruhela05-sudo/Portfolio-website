/* ==========================================
            DOM ELEMENTS
========================================== */

const navbar = document.querySelector(".navbar");
const menu = document.querySelector(".nav-links");
const hamburger = document.querySelector(".hamburger");

const themeBtn = document.getElementById("themeBtn");

const topBtn = document.getElementById("topBtn");

const progressBar =
document.getElementById("progressBar");

const typing =
document.getElementById("typing");



/* ==========================================
            STICKY NAVBAR
========================================== */

window.addEventListener("scroll",()=>{

if(navbar){

if(window.scrollY>50){

navbar.classList.add("sticky");

}

else{

navbar.classList.remove("sticky");

}

}

});





/* ==========================================
            HAMBURGER MENU
========================================== */

if(hamburger && menu){

hamburger.addEventListener("click",()=>{

menu.classList.toggle("active");

hamburger.classList.toggle("active");

});

}




/* ==========================================
        CLOSE MOBILE MENU
========================================== */


document.querySelectorAll(".nav-links a")

.forEach(link=>{


link.addEventListener("click",()=>{


if(menu){

menu.classList.remove("active");

}


if(hamburger){

hamburger.classList.remove("active");

}


});


});






/* ==========================================
            THEME TOGGLE
========================================== */


if(themeBtn){

themeBtn.addEventListener("click",()=>{


document.body.classList.toggle("light");


const mode =

document.body.classList.contains("light")

?"light"

:"dark";


localStorage.setItem(

"theme",

mode

);


});

}




/* ==========================================
        LOAD SAVED THEME
========================================== */


window.addEventListener("load",()=>{


const saved =

localStorage.getItem("theme");



if(saved==="light"){


document.body.classList.add(

"light"

);


}


});






/* ==========================================
            TYPING EFFECT
========================================== */


const words=[


"Frontend Developer",

"UI Designer",

"JavaScript Developer",

"Freelancer"


];


let wordIndex=0;

let charIndex=0;

let deleting=false;



function type(){


if(!typing) return;



let current=words[wordIndex];



if(!deleting){


typing.textContent=


current.substring(

0,

charIndex++

);



if(charIndex>

current.length){


deleting=true;


setTimeout(type,1200);


return;


}


}


else{


typing.textContent=


current.substring(

0,

charIndex--

);



if(charIndex===0){


deleting=false;


wordIndex++;


if(wordIndex===words.length){

wordIndex=0;

}


}


}



setTimeout(


type,


deleting

?50

:120


);



}



if(typing){

type();

}






/* ==========================================
        SCROLL REVEAL
========================================== */


const reveals=

document.querySelectorAll(".reveal");



function reveal(){


reveals.forEach(el=>{


const top=


el.getBoundingClientRect()

.top;



const visible=150;



if(top<window.innerHeight-visible){


el.classList.add("show");


}


});


}



window.addEventListener(

"scroll",

reveal

);


reveal();







/* ==========================================
        TESTIMONIAL SLIDER
========================================== */


const testimonials=

document.querySelectorAll(

".testimonial"

);



if(testimonials.length>0){


let current=0;



function slider(){



testimonials.forEach(t=>{


t.classList.remove(

"active"

);


});



testimonials[current]

.classList.add(

"active"

);



current++;



if(current===

testimonials.length){

current=0;

}



}



slider();



setInterval(

slider,

4000

);


}







/* ==========================================
        BACK TO TOP
========================================== */


window.addEventListener(

"scroll",

()=>{


if(topBtn){


if(window.scrollY>300){


topBtn.style.display="block";


}

else{


topBtn.style.display="none";


}


}


});




if(topBtn){


topBtn.addEventListener(

"click",

()=>{


window.scrollTo({


top:0,


behavior:"smooth"


});


});


}







/* ==========================================
        SCROLL PROGRESS BAR
========================================== */


window.addEventListener(

"scroll",

()=>{


if(progressBar){


const total=


document.documentElement

.scrollHeight


-window.innerHeight;



const progress=


(window.scrollY/total)

*100;



progressBar.style.width=


progress+"%";


}


});








/* ==========================================
        ACTIVE NAV LINKS
========================================== */


const sections=

document.querySelectorAll("section");



const navLinks=

document.querySelectorAll(

".nav-links a"

);



window.addEventListener(

"scroll",

()=>{


let currentSection="";



sections.forEach(sec=>{


const top=


sec.offsetTop-150;



if(scrollY>=top){


currentSection=


sec.getAttribute("id");


}


});




navLinks.forEach(link=>{


link.classList.remove(

"active"

);



if(link.href.includes(

currentSection

)){


link.classList.add(

"active"

);


}


});


});








/* ==========================================
            PARTICLES
========================================== */


if(typeof particlesJS !== "undefined"){


particlesJS(

"particles-js",

{


particles:{


number:{


value:70


},


color:{


value:"#38bdf8"


},


shape:{


type:"circle"


},


opacity:{


value:0.5


},


size:{


value:3


},


move:{


speed:2


}


},



interactivity:{


events:{


onhover:{


enable:true,


mode:"repulse"


},



onclick:{


enable:true,


mode:"push"


}


},



modes:{


repulse:{


distance:120


},



push:{


particles_nb:4


}


}


}



}

);


}