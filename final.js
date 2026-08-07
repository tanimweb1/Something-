const area=document.getElementById("hearts");

function heart(){

const h=document.createElement("div");

h.className="heart";

h.innerHTML="❤️";

h.style.left=Math.random()*100+"vw";

h.style.fontSize=(15+Math.random()*25)+"px";

h.style.animationDuration=(4+Math.random()*5)+"s";

area.appendChild(h);

setTimeout(()=>{

h.remove();

},9000);

}

setInterval(heart,180);

document.getElementById("showDate").innerHTML=

localStorage.getItem("date");

document.getElementById("showTime").innerHTML=

localStorage.getItem("time");

document.getElementById("showFood").innerHTML=

localStorage.getItem("food");

const text="Yayyy!! It's A Date ❤️";

let i=0;

function type(){

if(i<text.length){

document.querySelector(".typing").innerHTML+=text.charAt(i);

i++;

setTimeout(type,80);

}

}

type();

function fire(){

confetti({

particleCount:250,

spread:180,

origin:{y:.6}

});

}

setTimeout(fire,1000);

setTimeout(fire,2500);

setTimeout(fire,4000);

document.getElementById("heartBtn").onclick=function(){

document.getElementById("popup").classList.add("show");

confetti({

particleCount:400,

spread:360

});

setTimeout(()=>{

document.getElementById("popup").classList.remove("show");

},2000);

};