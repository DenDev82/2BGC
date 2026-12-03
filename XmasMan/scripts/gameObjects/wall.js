import {global} from '../global.js';
import {xmasMan} from "./xmasMan.js";

let wall = {};

wall.x = 100;
wall.y = 0;
wall.xVelocity = 0;
wall.yVelocity = 0;
wall.width = 100;
wall.height = 100;

/*wall.updateCoordinates = function() {
    wall.x += this.xVelocity * global.deltaTime;
    wall.y += this.yVelocity * global.deltaTime;
};*/

wall.draw = function () {
    global.ctx.fillStyle = "#ff0000";
    global.ctx.fillRect(this.x, this.y, this.width, this.height);
};

wall.setup = function (x, y, width, height) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    global.allGameObjects.push(this);
}

export {wall};