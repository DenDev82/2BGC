import { global } from "./global.js";
import { xmasMan } from "./gameObjects/xmasMan.js";
import { wall } from "./gameObjects/wall.js";

function initializeGame() {
  xmasMan.setup(100, 100, 150, 150);
  wall.setup(0, 200, 100, 100);
  document.addEventListener("keydown", setVelocity);
  window.requestAnimationFrame(gameLoop);
}

function gameLoop(totalRunningTime) {
  global.ctx.clearRect(0, 0, global.canvas.width, global.canvas.height);

  let deltaTimeMS = totalRunningTime - global.prevTotalRunningTime;
  global.prevTotalRunningTime = totalRunningTime;
  global.deltaTime = deltaTimeMS / 1000;

  for (let i = 0; i < global.allGameObjects.length; i++) {
    if (global.allGameObjects[i].updateCoordinates)
      global.allGameObjects[i].updateCoordinates();
    global.allGameObjects[i].draw();
  }

  window.requestAnimationFrame(gameLoop);
}

function setVelocity(eventInformation) {
  if (eventInformation.code === "KeyD") {
    xmasMan.xVelocity = 100;
    xmasMan.yVelocity = 0;
  }
  if (eventInformation.code === "KeyA") {
    xmasMan.xVelocity = -100;
    xmasMan.yVelocity = 0;
  }
  if (eventInformation.code === "KeyS") {
    xmasMan.xVelocity = 0;
    xmasMan.yVelocity = 100;
  }
  if (eventInformation.code === "KeyW") {
    xmasMan.xVelocity = 0;
    xmasMan.yVelocity = -100;
  }
}

initializeGame();
