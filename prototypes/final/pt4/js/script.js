/**
 * A trail
 * Pippin Barr
 *
 * Draws a shape that leaves a trail as it moves by storing
 * previous positions in an array
 * 
 * https://editor.p5js.org/pippinbarr/sketches/5wgSl1Uj7
 */

"use strict";

const mover = {
  // Size of the shape we move with the mouse
  diameter: 90,
  // Maximum length of the trail
  maxTrailLength: 30,
  // The trail itself will be stored here
  trail: []
};

/**
 * Creates a canvas
 */
function setup() {
  createCanvas(800, 600);
  background(255);
  // Looks nicer without the cursor?
  noCursor();
}

/**
 * Draws the rings with a for loop
 */
function draw() {
        //  background(0,0,0,60);
        background('#ffffff20');

            if (mouseIsPressed === true) {
                mousePressed();
            }

}
function mousePressed() {
  drawBrush(mouseX, mouseY);

}


function drawBrush(x, y) {
  mover.x = mouseX;
  mover.y = mouseY;
  
  for (let i = 0; i < mover.trail.length; i++) {
    // The current element of the trail
    let element = mover.trail[i];
    // Get the shade for this element of the trail
    // based on its position in the array (older trail elements
    // will be darker)
        let shade = map(i, 255, mover.trail.length, 0, 200);
    
    // Draw the element
    push();
    noStroke();
  
    fill(shade);
    ellipse(element.x, element.y, mover.diameter - 10);
    pop();
  }
  
  // Draw the main shape (aligned to the mouse)
  push();
  noStroke();
  fill(255);
      drawingContext.shadowBlur = 100;
  drawingContext.shadowColor = color("#ffffff");
  ellipse(mover.x, mover.y, mover.diameter);
  pop();
  
  // Add the current position to the trail using the mover's
  // current x and y
  mover.trail.push({
    x: mover.x,
    y: mover.y
  });
    
  // Check if the trail is too long and remove the oldest if so
  if (mover.trail.length >= mover.maxTrailLength) {
    // shift() will remove the "oldest" element
    // It's kind of the opposite of push()
    mover.trail.shift();
  }
}

function mouseReleased() {

    mover.trail.length = 0;
}

// function keyPressed() {
//   if (key === 's') {
//      saveCanvas();
//   }
// }