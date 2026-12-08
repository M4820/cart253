/** Prototype #5
 *  Mona Belfedhal
 * 
 * An animation of 2 moving spotlights
 * 
 * Credits: 
 * sin() p5.js reference (https://p5js.org/reference/p5/sin/) 
 * shadowBlur & shadowColor by protob on Stack Overflow (https://stackoverflow.com/a/75952280)

 */

"use strict";

//properties of the circular part of the spotlight
const circle = {

  velocity: {
    x: 12,
  },
  fill: "#ffffff"
};

//canvas size
function setup() {
    createCanvas(800, 600);

}


//draws the canvas
function draw() {

  //black background
    background(0);

    //the triangular part of the spotlight
    drawTriangle();

    //the circles at the bottom
    drawcircle();

    //at the top, a very subtle shadow
    drawShadow();

}



//draws the 2 circles
function drawcircle() {


  //the first circle
  push();
  fill(circle.fill);
  noStroke();
  //glowing effect
  drawingContext.shadowBlur = 50;
  drawingContext.shadowColor = color("#ffffff");

  //the first circle moves in an infinity shaped path
  ellipse(260 * cos(frameCount * 0.05) + 400, 20 * sin(frameCount * 0.1) + 500, 200, 60);
  pop();


  //the second circle
  push();
  fill(circle.fill);
  noStroke();

  //glowing effect
  drawingContext.shadowBlur = 50;
  drawingContext.shadowColor = color("#ffffff");

  //the second circle moves in a circular path
  ellipse(200 * cos(frameCount * 0.05) + 400, 20 * sin(frameCount * 0.05) + 500, 200, 60);
  pop();

}


//the grey triangles
function drawTriangle() {
  push();

  noStroke();

  //not at full opacity so that the overlap can show
  fill('#ffffff8a');

  //the points follow the edges of the first circle
  triangle(260 * cos(frameCount * 0.05) + 300, 20 * sin(frameCount * 0.1) + 500, 200, 20, 260 * cos(frameCount * 0.05) + 500, 20 * sin(frameCount * 0.1) + 500);
  pop();

  push();
  noStroke();
  fill('#ffffff8a');

  //the points follow the edges of the second circle
  triangle(200 * cos(frameCount * 0.05) + 300, 20 * sin(frameCount * 0.05) + 500, 600, 20, 200 * cos(frameCount * 0.05) + 500, 20 * sin(frameCount * 0.05) + 500);
  pop();

}

//a rectangle at the top of the canvas with a shadow
function drawShadow() {
    push();
    fill('black');

    //the shadow
   drawingContext.shadowBlur = 50;
   drawingContext.shadowColor = color("#000000");

   //the rectangle at the top of the canvas
   rect(0, 0, 800, 20);
   pop();
}