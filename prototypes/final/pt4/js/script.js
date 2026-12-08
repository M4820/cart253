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
  maxTrailLength: 10,
  // The trail itself will be stored here
  trail: []
};

/**
 * Creates a canvas
 */
function setup() {
  createCanvas(800, 600);
  
  // Looks nicer without the cursor?
  noCursor();
}

/**
 * Draws the rings with a for loop
 */
function draw() {
         background(0,0,0,60);

  mover.x = mouseX;
  mover.y = mouseY;
  
  for (let i = 0; i < mover.trail.length; i++) {
    // The current element of the trail
    let element = mover.trail[i];
    // Get the shade for this element of the trail
    // based on its position in the array (older trail elements
    // will be darker)
        let shade = map(i, 0, mover.trail.length, 50, 255);
    
    // Draw the element
    push();
    noStroke();
          drawingContext.shadowBlur = 50;
  drawingContext.shadowColor = color("#ffffff58");
    fill(shade);
    ellipse(element.x, element.y, mover.diameter);
    pop();
  }
  
  // Draw the main shape (aligned to the mouse)
  push();
  noStroke();
  fill(255);
      drawingContext.shadowBlur = 50;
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