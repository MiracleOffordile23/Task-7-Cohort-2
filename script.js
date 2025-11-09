let input = document.getElementById("input");
let paragraph = document.getElementById("paragraph");

input.addEventListener("input", function () {
  let name = input.value;

  if (name === "") {
    paragraph.innerText = "Hello! Guest";
  } else {
    paragraph.innerText = "Hello " + name +"!";
  }
});

let grow = document.getElementById("grow");
let shrink = document.getElementById("shrink");
let box=document.getElementById("box")
let boxSize =150


box.addEventListener("click", function(){
  box.style.backgroundColor="pink";
  box.style.borderRadius="white"
})

grow.addEventListener("click", () => {
  boxSize += 20;
  box.style.width =boxSize + "px";
  box.style.height =boxSize +"px";
});

shrink.addEventListener("click", function () {
  boxSize -= 20;
  box.style.width =boxSize + "px";
  box.style.height =boxSize +"px";
  
});

let hidden = document.getElementById("hidden");
let agent = document.getElementById("agent");

hidden.style.display= "none",

agent.addEventListener("click", function() {
  if (hidden.style.display==="none") {
    hidden.style.display=" block"
    
  } else{
   hidden.style.display="none"
  }
})

let mode=document.getElementById("mode");
let all=document.getElementById("all");
let heading = document.getElementById("heading")
let isNight =false

mode.addEventListener("click", function(){

  if (!isNight) {
    all.style.backgroundColor="black"
    all.style.backgroundColor="black"
   heading.style.color="white"
   paragraph.style.color="pink"
   mode.style.padding="20px"
   mode.style.borderRadius="10px"
   mode.style.backgroundColor="pink"
   mode.style.color="white"
   mode.style.marginLeft="500px"
  } else {
    all.style.backgroundColor=" palevioletred"
    mode.style.backgroundColor="black"
    heading.style.color="black"
    paragraph.style.color="white"
  }
  isNight=!isNight

})
