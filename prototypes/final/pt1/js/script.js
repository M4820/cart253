/**Base code:
 * Circle Master
 * Pippin Barr
 *https://editor.p5js.org/kjhollen/sketches/rJItdyEt-
 * 
 */


let x = -300;
let y = -300;
let easing = 0.05; // 1.0 to 0
let intitialbackground = 75



const user = {
  x: undefined, // will be mouseX
  y: undefined, // will be mouseY
  size: 160,
  fill: "#2f2f2f"
};

const puck = {
  x: undefined,
  y: undefined,
  size: 200,
  fill: "#ffffff",
  velocity:
  {
    x:0,
    y:0
  }
};

const target = {
    x:200,
    y: 80,
    size: 200,
    fill: "blue",
    fills: {
        noOverlap: "blue",
        overlap: "green",
    }
}


function setup() {
  createCanvas(800, 600);
colorMode(HSB);
}


function draw() {
  background(0,0, intitialbackground);
  

  moveUser();
  noCursor();


  checkTarget();

  drawPuck();
  drawUser();
}

/**
 * Sets the user position to the mouse position
 */
function moveUser() {
    
// let x = constrain(mouseX, 0, 800);
// let y = constrain(mouseY, 0, 600);
  user.x = mouseX;
  user.y = mouseY;
}

/**
 * Displays the user circle
 */
function drawUser() {
  push();
  noStroke();
  
  fill(user.fill);
  ellipse(user.x, user.y, user.size);
  pop();
}

function drawPuck() {

     let targetX = mouseX;
    x = x + ((targetX - x) * easing);
    
    let targetY = mouseY;
    y = y + ((targetY - y) * easing);

    puck.x = x;
    puck.y = y;

  push();
  noStroke();
  drawingContext.shadowBlur = 50;
  drawingContext.shadowColor = color("#ffffff");
  fill(puck.fill);
  ellipse(puck.x, puck.y, puck.size);

  pop();
}


function checkTarget()
{

    let maxbrightness = constrain(intitialbackground, 0, 75);


    const d = dist(user.x, user.y, puck.x, puck.y);
    // Check if that distance is smaller than their two radii, 
    // because if it is, they are overlapping by the amazing
    // power of geometry!
    const overlap = (d < user.size/2 + puck.size/2);
    // Set fill(i.e. stroke color) based on whether they overlap
    if (overlap) {
       
        intitialbackground = (maxbrightness - 1.2);
    }
    else {
        intitialbackground = (maxbrightness + 1);
    }
}