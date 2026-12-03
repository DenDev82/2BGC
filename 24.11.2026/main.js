const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
let x = 100;
let y = 100;
let width = 50;
let height = 50;

ctx.fillStyle = "#0000ff";
ctx.fillRect(x, y, width, height);
function gameLoop() {
    updateCoordinates(100, 0)
    draw()
    requestAnimationFrame(gameLoop);
}
function move(eventInformation) {

    // if(eventInformation.code == "KeyD"){
    //     updateCoordinates(5,0);
    // }
    // if(eventInformation.code == "KeyA"){
    //     updateCoordinates(-5,0)
    // }
    // if(eventInformation.code == "KeyW"){
    //     updateCoordinates(0,-5)
    // }
    // if(eventInformation.code == "KeyS"){
    //     updateCoordinates(0,5)
    // }
    //console.log(eventInformation.key)
    draw()
}

function updateCoordinates(){
    x+=1;

}
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillRect(x, y, width, height);
}

requestAnimationFrame(gameLoop());



// for(let i =0 ; i<10000; i++){
//     updateCoordinates(0.01,0)
//     draw()
// }
document.addEventListener("keydown", move);
/*canvas.addEventListener("click", move);
button.addEventListener("click", move);
*/
