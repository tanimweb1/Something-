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

setInterval(heart,250);

document.getElementById("timeBtn").onclick=function(){

let time=document.getElementById("time").value;

if(time==""){

alert("Please choose a time ❤️");

return;

}

localStorage.setItem("time",time);

window.location="food.html";

}