/**
https://pippinbarr.com/cart253/topics/arrays/sequential-arrays-in-practice.html
https://stackoverflow.com/questions/75952224/in-p5-js-how-can-you-make-drawingcontext-only-affect-one-shape shadow
https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/brightness filter
 */

"use strict";
let speech = ["🖐️", "✌️", "👌", "🫱", "☝️"];
let speechIndex = 0;

function setup() {
    createCanvas(800, 600);
   

}
function draw() {
 background(255,255,255,50);
}


function keyPressed() {
    // Increase the index
    if (keyCode === 32) {
        speechIndex = speechIndex + 1;
    }

 
    // Check if the index is too high for the array's length!
    if (speechIndex >= speech.length) {
        // If so, reset it to 0 (go back to the beginning)
        speechIndex = 0;
    }
    
    // If you wanted to be very fancy you can use modulo instead:
    
}

function stamp(x, y) {

      let currentLine = speech[speechIndex];
  // A rounded rectangle (border of the stamp)
  push();
   fill(0);
    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    textSize(400);
  drawingContext.shadowBlur = 20;
  drawingContext.shadowColor = color("#000000");
    drawingContext.filter = 'brightness(0)';
  text(currentLine, x, y, 100);
  pop();

}

function mousePressed() {

    stamp(mouseX, mouseY);
   frameRate(3);
}
