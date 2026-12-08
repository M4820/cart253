/**
https://editor.p5js.org/aferriss/sketches/7M40v661y

https://openprocessing.org/@MrErdreich/983296
 */

"use strict";

const letters = `abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`

// let letterspos = {
//     x: random(width),
//     y: random(height),
// }
var boxx;
var boxy;
var boxSpeed = 7;
var boxDirectionX = 1;
var boxDirectionY = 1;

let light = {

x: 0,
y: 0,
size: 150,

};

//draws the canvas
function setup() {
    createCanvas(800, 600);

    boxx = width/2;
	boxy = height/2;

	//intial color

	noStroke();
	
	//prepare modes
	rectMode(CENTER); //sets origin of box coordinate to center
	imageMode(CENTER);
}


function draw() {

    background(0);
    push();
    noStroke();
    
    fill(255); 
    ellipse(mouseX, mouseY, light.size);
    pop();
    
    


        if (mouseIsPressed === true) {
            mousePressed();

        } else {
            mouseReleased();
        }

    let maxLightSize = constrain(light.size, 150, 250);

    light.size = maxLightSize -=4;


push();
fill(0);
ellipse(boxx, boxy, 50);
pop();
boxx = boxx + (boxDirectionX*boxSpeed); //move horizontally
	boxy = boxy + (boxDirectionY*boxSpeed); //move vertically
	
	//bounce functions
	if(boxy >= height){
		//hit bottom wall
	
		boxDirectionY = boxDirectionY*-1; //change direction
	}//close > h
	
	if(boxx >= width){
		//hit right wall

		boxDirectionX = boxDirectionX*-1; //change direction
	}//close hit R
	
	if(boxy <= 0){
		//hit top wall

		boxDirectionY = boxDirectionY*-1; //change direction
	}//close < 0
	
	if(boxx <= 0){
		//hit left wall

		boxDirectionX = boxDirectionX*-1; //change direction
	}//close hit L
	


}




function mousePressed() {

    light.size +=5;
}

function mouseReleased() {


}