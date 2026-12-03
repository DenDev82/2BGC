let global = {};

global.canvas = document.querySelector('canvas');
global.ctx = global.canvas.getContext('2d');
global.deltaTime = 0;
global.prevTotalRunningTime = 0;
global.allGameObjects = [];

export {global};