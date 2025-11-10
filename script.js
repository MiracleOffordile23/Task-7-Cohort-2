let input = document.getElementById("input");
let paragraph = document.getElementById("paragraph");

input.addEventListener("input", function () {
  let name = input.value;

  if (name === "") {
    paragraph.innerText = "Hello! Guest";
  } else {
    paragraph.innerText = "Hello " + name + "!";
  }
});

let grow = document.getElementById("grow");
let shrink = document.getElementById("shrink");
let box = document.getElementById("box");
let boxSize = 150;

box.addEventListener("click", function () {
  box.style.backgroundColor = "pink";
  box.style.borderRadius = "white";
});

grow.addEventListener("click", () => {
  boxSize += 20;
  box.style.width = boxSize + "px";
  box.style.height = boxSize + "px";
});

shrink.addEventListener("click", function () {
  boxSize -= 20;
  box.style.width = boxSize + "px";
  box.style.height = boxSize + "px";
});

let hidden = document.getElementById("hidden");
let agent = document.getElementById("agent");

(hidden.style.display = "none"),
  agent.addEventListener("click", function () {
    if (hidden.style.display === "none") {
      hidden.style.display = " block";
    } else {
      hidden.style.display = "none";
    }
  });

let mode = document.getElementById("mode");
let all = document.getElementById("all");
let heading = document.getElementById("heading");
let first = document.getElementById("first");
let second = document.getElementById("second")
let isNight = false;

mode.addEventListener("click", function () {
  if (!isNight) {
    document.body.style.backgroundColor ="black";
    // document.body.style.color = "white";
    heading.style.color = "white";
    paragraph.style.color = "pink";
    hidden.style.color = "white";
    first.style.color = "pink";
    grow.style.backgroundColor = "pink";
    shrink.style.backgroundColor = "pink";
    grow.style.borderRadius = "20px";
    shrink.style.borderRadius = "20px";
    box.style.backgroundColor = "pink";
    second.style.color ="pink"
    agent.style.borderRadius="20px"
  
  } else {
    document.body.style.backgroundColor = "white"; 
    // document.body.style.color ="black"
    // mode.style.backgroundColor = "black";
    heading.style.color = "black";
    paragraph.style.color = "black";
    hidden.style.color = "black";
    first.style.color = "black";
    grow.style.backgroundColor = "pink";
    shrink.style.backgroundColor = "pink";
    grow.style.borderRadius = "20px";
    shrink.style.borderRadius = "20px";
    box.style.backgroundColor="black"
    second.style.color ="black"
    agent.style.borderRadius="20px"
   
  }
  isNight = !isNight;
});
