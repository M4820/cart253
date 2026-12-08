/** Prototype #1
 *  Mona Belfedhal
 * 
 * A sun following the cursor. When they overlap, the background turns dark.
 * 
 * Credits: 
 * Circle Master by Pippin Barr (https://editor.p5js.org/kjhollen/sketches/rJItdyEt-)
 * Easing: follow/lag behind cursor by kjhollen (https://editor.p5js.org/kjhollen/sketches/rJItdyEt-)
 * shadowBlur & shadowColor by protob on Stack Overflow (https://stackoverflow.com/a/75952280)
 */



//starting postion
let x = 200;
let y = 300;

//easing movement of the sun
let easing = 0.05;

//starting color of the background
let intitialbackground = 75


//properties of the mouse cursor
const user = {
  x: undefined, // will be mouseX
  y: undefined, // will be mouseY
  size: 160,
  fill: "#2f2f2f"
};

//properties of the sun
const sun = {

  size: 200,
  fill: "#ffffff",

};



//set color mode as HSB because the brightness will be changed later on
function setup() {
  createCanvas(800, 600);
  colorMode(HSB);
}

//draw the canvas
function draw() {
  background(0,0, intitialbackground);
  
  //hide cursor
  noCursor();

  //call functions
  moveUser();
  checkOverlap();

  drawSun();
  drawUser();
}


// Sets the user position to the mouse position
function moveUser() {

  user.x = mouseX;
  user.y = mouseY;
}


// draw the cursor as a circle
function drawUser() {
  push();
  noStroke();
  fill(user.fill);
  ellipse(user.x, user.y, user.size);
  pop();
}

//draw the sun
function drawSun() {


  //following animation for the sun
     let targetX = mouseX;
    x = x + ((targetX - x) * easing);
    
    let targetY = mouseY;
    y = y + ((targetY - y) * easing);

    sun.x = x;
    sun.y = y;

  push();
  noStroke();

  //glowing effect
  drawingContext.shadowBlur = 50;
  drawingContext.shadowColor = color("#ffffff");
  fill(sun.fill);
  ellipse(sun.x, sun.y, sun.size);

  pop();
}

//when the cursor circle overlaps with the sun, the background turns black
function checkOverlap()
{

  //set maximum and minimum brightness for the background
    let maxbrightness = constrain(intitialbackground, 0, 75);


    const d = dist(user.x, user.y, sun.x, sun.y);

    // Check if that distance is smaller than their two radii 

    const overlap = (d < user.size/2 + sun.size/2);

   
    if (overlap) {
    //reduce the brightness of the background
        intitialbackground = (maxbrightness - 1.2);
    }
    //return background to initial brightness
    else {
        intitialbackground = (maxbrightness + 1);
    }
}