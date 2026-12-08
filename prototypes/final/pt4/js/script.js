/** Prototype #4
 *  Mona Belfedhal
 * 
 * Draw with a circle that leaves a fading trail
 * 
 * Credits: 
 * A trail by Pippin Barr (https://editor.p5js.org/pippinbarr/sketches/5wgSl1Uj7) 
 * shadowBlur & shadowColor by protob on Stack Overflow (https://stackoverflow.com/a/75952280)

 */

"use strict";

//properties of the circle
const circle = {

  size: 90,
  // Maximum length of the trail
  maxTrailLength: 30,
  // Array in which the trail will be stored
  trail: []
};


//canvas size and background color
function setup() {
  createCanvas(800, 600);
  background(255);


//hides the cursor
  noCursor();
}

//draws the canvas
function draw() {
//background not at full opacity to make it fade away
        background('#ffffff63');


        //when the mouse is pressed, draw the circle
            if (mouseIsPressed === true) {
                mousePressed();
            }

}
function mousePressed() {
  drawCircle(mouseX, mouseY);

}


function drawCircle(x, y) {

  //set circle at mouse position
  circle.x = mouseX;
  circle.y = mouseY;
  
  //for loop
  for (let i = 0; i < circle.trail.length; i++) {
    // The current element of the trail
    let element = circle.trail[i];
    // Get the shade for this element of the trail
        let shade = map(i, 255, circle.trail.length, 0, 200);
    
    // Draw the element
    push();
    noStroke();
  
    fill(shade);
    ellipse(element.x, element.y, circle.size - 10);
    pop();
  }
  
  // Draws the white circle
  push();
  noStroke();
  fill(255);
  
  //glowing effect
  drawingContext.shadowBlur = 100;
  drawingContext.shadowColor = color("#ffffff");

  ellipse(circle.x, circle.y, circle.size);
  pop();
  
  // Add the current position to the trail using the circle's
  // current x and y
  circle.trail.push({
    x: circle.x,
    y: circle.y
  });
    
  // Check if the trail is too long and remove the oldest if so
  if (circle.trail.length >= circle.maxTrailLength) {
    // shift() will remove the "oldest" element
    circle.trail.shift();
  }
}


//when the mouse is released, reset array
function mouseReleased() {

    circle.trail.length = 0;
}

