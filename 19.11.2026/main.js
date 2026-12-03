const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const button = document.querySelector("#button");

let x = 0;
let y = 10;

let width = 50;
let height = 50;

ctx.fillStyle = "#0000ff";
ctx.fillRect(x, y, width, height);

button.addEventListener("click", () => {
  x += 10;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#0000ff";
  ctx.fillRect(x, y, width, height);
});

document.addEventListener("keydown", (event) => {
  switch(event.key){
    case 'd':
        x+=width;
        break;
    case 'a':
        x-=width;
        break;
    case 'w':
        y-=height;
        break;
    case 's':
        y+=height;
        break;
    default:
        break;
  }
  if(x>canvas.width){
    x = 0+width;
  }
  if(x<0){
    x = canvas.width - width;
  }
  if(y < 0){
    y = canvas.height - height
  } 
  if(y>canvas.height){
    y = 0+ height;
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#0000ff";
  ctx.fillRect(x, y, width, height);
});
