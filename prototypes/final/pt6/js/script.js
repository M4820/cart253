/** Prototype #6
 *  Mona Belfedhal
 * 
 * Animated clouds moving across the canvas
 * 
 * Credits: 
 * Screen Wrap by Pippin Barr (https://editor.p5js.org/pippinbarr/sketches/exJrLtvvU) 
 * shadowBlur & shadowColor by protob on Stack Overflow (https://stackoverflow.com/a/75952280)

 */

"use strict";

//the three different clouds, they are GIFs
let cloud1 = undefined;
let cloud2 = undefined;
let cloud3 = undefined;

//the first cloud
const cloudgif1 = {
  //starting position
  x: 300,
  y: 200,

  // Velocity moves it up and to the right
  velocity: {
    x: 0.7,
    y: -0.9,
  },

};

//the second cloud
const cloudgif2 = {

  x: 750,
  y: 100,

  velocity: {
    x: 0.9,
    y: -1.1,
  },

};

//the third cloud
const cloudgif3 = {

  x: 400,
  y: 500,

  velocity: {
    x: 0.3,
    y: -0.6,
  },

};


//load images for each cloud and center them
async function setup() {
  createCanvas(800, 600);

   cloud1 = await loadImage("./assets/images/cloud.gif");
   cloud2 = await loadImage("./assets/images/cloud2.gif");
   cloud3 = await loadImage("./assets/images/cloud3.gif");

  imageMode(CENTER);
}

//draws the canvas
function draw() {
  background("#d5d5d5");
  


//call functions for each cloud

  moveCloud3();
  wrapCloud3();
  drawCloud3();



  moveCloud1();
  wrapCloud1();
  drawCloud1();


  moveCloud2();
  wrapCloud2();
  drawCloud2();


}



function drawCloud1() {
  push();

  //shadow effect
  drawingContext.shadowBlur = 20;
  drawingContext.shadowColor = color("#999999");

 //displayed as an image
  image(cloud1, cloudgif1.x, cloudgif1.y, 306, 308);
  pop();
  

}

function drawCloud2() {
  push();
  drawingContext.shadowBlur = 20;
  drawingContext.shadowColor = color("#808080");
  image(cloud2, cloudgif2.x, cloudgif2.y, 306, 308);
  pop();

}

function drawCloud3() {
  push();
  drawingContext.shadowBlur = 20;
  drawingContext.shadowColor = color("#bababa");
  image(cloud3, cloudgif3.x, cloudgif3.y, 525, 447);
  pop();

}


//each cloud moves at a different speed diagonally
function moveCloud1() {
  cloudgif1.x += cloudgif1.velocity.x;
  cloudgif1.y += cloudgif1.velocity.y;
}


function moveCloud2() {
  cloudgif2.x += cloudgif2.velocity.x;
  cloudgif2.y += cloudgif2.velocity.y;
}

function moveCloud3() {
  cloudgif3.x += cloudgif3.velocity.x;
  cloudgif3.y += cloudgif3.velocity.y;
}





function wrapCloud1() {

  //check if the x position of the cloud is bigger than the width of the canvas + half of the image's width
  if (cloudgif1.x > 953) {
  //move it to the other side
    cloudgif1.x = width - cloudgif1.x;
  }
  
  //check if the y position of the cloud is smaller than 0 - half of the image's height
  if (cloudgif1.y < -154) {
  //move it to the other side
    cloudgif1.y = height  - cloudgif1.y ;
  }
  
}


function wrapCloud2() {

  if (cloudgif2.x > 953) {

    cloudgif2.x = width - cloudgif2.x;
  }
  

  if (cloudgif2.y < -154) {

    cloudgif2.y = height  - cloudgif2.y ;
  }
  
}


function wrapCloud3() {

  if (cloudgif3.x > 1062.5) {

    cloudgif3.x = width - cloudgif3.x;
  }
  

  if (cloudgif3.y < -223.5) {

    cloudgif3.y = height  - cloudgif3.y ;
  }
  
}
