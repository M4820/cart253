/**


//spinning spotlight? looping animation
 */

"use strict";


const ball = {
  // Position and size
//   x: 400,
//   y: 500,

  // Velocity moves it to the right
  velocity: {
    x: 12,
  },
  fill: "#ffffff"
};

//draws the canvas
function setup() {
    createCanvas(800, 600);
    background(0);
}



function draw() {
    background(0);
    drawTriangle();
drawball();
drawShadow();

}



//display the ball
function drawball() {
  push();
  fill(ball.fill);
  noStroke();
      drawingContext.shadowBlur = 50;
  drawingContext.shadowColor = color("#ffffff");
  ellipse(260 * cos(frameCount * 0.05) + 400, 20 * sin(frameCount * 0.1) + 500, 200, 60);
  pop();

  push();
  fill(ball.fill);
  noStroke();
      drawingContext.shadowBlur = 50;
  drawingContext.shadowColor = color("#ffffff");
  ellipse(200 * cos(frameCount * 0.05) + 400, 20 * sin(frameCount * 0.05) + 500, 200, 60);
  pop();

}

function drawTriangle() {
push();
  noStroke();
  fill('#ffffff8a');
  triangle(260 * cos(frameCount * 0.05) + 300, 20 * sin(frameCount * 0.1) + 500, 200, 20, 260 * cos(frameCount * 0.05) + 500, 20 * sin(frameCount * 0.1) + 500);
pop();

push();
  noStroke();
  fill('#ffffff8a');

  triangle(200 * cos(frameCount * 0.05) + 300, 20 * sin(frameCount * 0.05) + 500, 600, 20, 200 * cos(frameCount * 0.05) + 500, 20 * sin(frameCount * 0.05) + 500);
pop();

}

function drawShadow() {
    push();
    fill('black');
   drawingContext.shadowBlur = 50;
  drawingContext.shadowColor = color("#000000");
 rect(0, 0, 800, 20);
 pop();
}