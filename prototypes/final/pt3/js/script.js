/** Prototype #3
 *  Mona Belfedhal
 * 
 * Use a flashlight to reveal a bouncing ball. Hold the mouse to make the light bigger
 * 
 * Credits:
 * DVD Screensaver by Jason Erdreich (https://openprocessing.org/@MrErdreich/983296)
 */


"use strict";

//properties the bouncing circle
let circlex;
let circley;
let circleSpeed = 7;
let circleDirectionX = 1;
let circleDirectionY = 1;


//properties of the light
let light = {
x: 0,
y: 0,
size: 150,
};


//canvas size
function setup() {
    createCanvas(800, 600);


	//starting position of the circle
    circlex = width/2;
	circley = height/2;

	

	//sets origin of circle coordinate to center
	rectMode(CENTER); 

}

//draws the canvas
function draw() {

    background(0);


	//draw the light
    push();
    noStroke();
    fill(255); 
    ellipse(mouseX, mouseY, light.size);
    pop();

	//call mousePressed function when the mouse is being pressed
        if (mouseIsPressed === true) {
            mousePressed();
        }


	//set the minimum and maximum size of the mouse
    let maxLightSize = constrain(light.size, 150, 250);


	//when the mouse is released, reduce light size
    light.size = maxLightSize -=4;

    //draws the bouncing circle
	push();
	fill(0);
	ellipse(circlex, circley, 50);
	pop();


    circlex = circlex + (circleDirectionX*circleSpeed); //move horizontally
	circley = circley + (circleDirectionY*circleSpeed); //move vertically
	
	//bounce functions
	if(circley >= height){
		//hit bottom wall
	
		circleDirectionY = circleDirectionY*-1; //change direction
	}//close > h
	
	if(circlex >= width){
		//hit right wall

		circleDirectionX = circleDirectionX*-1; //change direction
	}//close hit R
	
	if(circley <= 0){
		//hit top wall

		circleDirectionY = circleDirectionY*-1; //change direction
	}//close < 0
	
	if(circlex <= 0){
		//hit left wall

		circleDirectionX = circleDirectionX*-1; //change direction
	}//close hit L
	
}



//when the mouse is pressed, increase the size of the light
function mousePressed() {

    light.size +=5;
}

function mouseReleased() {


}