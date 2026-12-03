import {global} from '../global.js';

let xmasMan = {};

xmasMan.x = 0;
xmasMan.y = 0;
xmasMan.xVelocity = 0;
xmasMan.yVelocity = 0;
xmasMan.width = 50;
xmasMan.height = 50;

xmasMan.animationData = {
    currentGapSize: 0,
    maxGapSize: 10,
    minGapSize: 0,
    multiplier: 1,
};

xmasMan.updateCoordinates = function () {
    this.x += this.xVelocity * global.deltaTime;
    this.y += this.yVelocity * global.deltaTime;

    if (this.animationData.currentGapSize >= this.animationData.maxGapSize) {
        this.animationData.multiplier = -1;
    } else if (this.animationData.currentGapSize <= this.animationData.minGapSize) {
        this.animationData.multiplier = 1;
    }

    this.animationData.currentGapSize += 5 * global.deltaTime * this.animationData.multiplier;
};

xmasMan.draw = function () {
    let halfHeight = this.height / 2;
    global.ctx.fillStyle = "#0000ff";
    global.ctx.fillRect(this.x, this.y, this.width, halfHeight - this.animationData.currentGapSize);
    global.ctx.fillStyle = "#ff00ff";
    global.ctx.fillRect(this.x, this.y + halfHeight + this.animationData.currentGapSize, this.width, halfHeight - this.animationData.currentGapSize);
};

xmasMan.setup = function (x, y, width, height) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    global.allGameObjects.push(this);
}

export {xmasMan};