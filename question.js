const area=document.getElementById("hearts");

function heart(){

const h=document.createElement("div");

h.className="heart";

h.innerHTML="❤️";

h.style.left=Math.random()*100+"vw";

h.style.fontSize=(15+Math.random()*20)+"px";

h.style.animationDuration=(4+Math.random()*5)+"s";

area.appendChild(h);

setTimeout(()=>{

h.remove();

},9000);

}

setInterval(heart,250);

const no=document.getElementById("noBtn");

const yes=document.getElementById("yesBtn");

let size=18;

let move=0;

function run(){

const x=Math.random()*(window.innerWidth-150);

const y=Math.random()*(window.innerHeight-120);

no.style.position="fixed";

no.style.left=x+"px";

no.style.top=y+"px";

size+=4;

yes.style.fontSize=size+"px";

yes.style.padding=(18+move)+"px "+(45+move)+"px";

move+=2;

}

no.addEventListener("mouseover",run);

no.addEventListener("click",run);

yes.onclick=function(){

window.location="calendar.html";

};