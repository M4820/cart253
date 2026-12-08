/** Prototype #2
 *  Mona Belfedhal
 * 
 * Click to make shadowed hands appear. Press spacebar to cycle between different poses.
 * 
 * Credits: 
 * Speech! Speech! by Pippin Barr (https://pippinbarr.com/cart253/topics/arrays/sequential-arrays-in-practice.html) 
 * shadowBlur & shadowColor by protob on Stack Overflow (https://stackoverflow.com/a/75952280)
 * brightness() CSS function (MDN) (https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/brightness) (MDN)
 */


"use strict";


//the array containing the poses
let hands = ["🖐️", "✌️", "👌", "🫱", "☝️"];
let handsIndex = 0;


//canvas size
function setup() {
    createCanvas(800, 600);

}

//the background is not at full opacity, making the hands appear to be fading away
function draw() {
 background(255,255,255,50);
}


function keyPressed() {

    // Increase the index by pressing the spacebar
    if (keyCode === 32) {
        handsIndex = handsIndex + 1;
    }

 
    // if the index is too high for the array's length, reset it to 0
    if (handsIndex >= hands.length) {
   
        handsIndex = 0;
    }
    
   
}

//drawing the hands
function hand(x, y) {

    let currentHand = hands[handsIndex];

    push();
    fill(0);
    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    textSize(400);

    //shadow around the hands
    drawingContext.shadowBlur = 20;
    drawingContext.shadowColor = color("#000000");

    //in order to make the hands silhouetted, set brightness to 0
    drawingContext.filter = 'brightness(0)';
    text(currentHand, x, y, 100);
    pop();

}

//when the mouse is pressed, display a hand and reduce the framerate
function mousePressed() {

    hand(mouseX, mouseY);
    frameRate(3);
}
