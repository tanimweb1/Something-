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

const foods=document.querySelectorAll(".food");

let selected="";

foods.forEach(food=>{

food.onclick=function(){

foods.forEach(f=>f.classList.remove("active"));

this.classList.add("active");

selected=this.dataset.food;

}

});

document.getElementById("foodBtn").onclick=function(){

if(selected===""){

alert("Choose your favourite ❤️");

return;

}

localStorage.setItem("food",selected);

window.location="final.html";

}