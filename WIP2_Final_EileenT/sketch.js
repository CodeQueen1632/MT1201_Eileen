//Eileen Tarrats
//This is my WIP2_Final Project
//Circle bouncing off the inside a square.In a stationary Yellow star. When the circle bounces off 
// the square, the square shakes. The circle is blue and the square is red.  

function setup() {
  createCanvas(400, 400);
  square = new Square(100, 100, 150);
  circle = new Circle(175, 175, 50, 2, 1.5);
}
//The draw function is called repeatedly to create the animation
function draw() {
  background("LightPink");
  square.draw();
  circle.move();
  circle.bounce(square);
  circle.draw();
}
 

//Shaking effect for the square when the circle bounces off it
class Square {
  constructor() {
    this.x = 100;
    this.y = 100;
    this.size = 150;
    this.shakeAmount = 0;
    this.shakeTime = 0;


    // Shake for 10 frames
  startShake(){
    this.shakeTime = 10; 
  }
}  
  shake(){
    if(this.shakeTime > 0){
      this.shakeAmount = random(-5, 5);
      this.shakeTime--;
    }
    else {
      this.shakeAmount = 0;
    }

  }
  show(){
    fill(255,0,0,100);
    rect(this.x + this.shakeAmount,this.y + this.shakeAmount, 
         this.size, this.size);
  

  }
   
draw() {
    noFill();
    stroke("blue");
    strokeWeight(3);
    rect(this.x, this.y, this.size, this.size);
  }


 
  
}

class Circle {
  constructor(x, y, size, speedX, speedY) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.speedX = speedX;
    this.speedY = speedY;
  }

  move() {
    this.x += this.speedX;
    this.y += this.speedY;
  }

  bounce(square) {
    // Bounce off the left and right walls of the square.
    if (this.x - this.size / 2 < square.x ||
        this.x + this.size / 2 > square.x + square.size) {
      this.speedX *= -1;
    }

    // Bounce off the top and bottom walls of the square.
    if (this.y - this.size / 2 < square.y ||
        this.y + this.size / 2 > square.y + square.size) {
      this.speedY *= -1;
    }
  }

  draw() {
    noStroke();
    fill("blue");
    ellipse(this.x, this.y, this.size, this.size);
  }
}

let square;
let circle;

function setup() {
  createCanvas(400, 400);
  square = new Square(100, 100, 150);
  circle = new Circle(175, 175, 50, 2, 1.5);
}

function draw() {
  background("LightPink");
  square.draw();
  circle.move();
  circle.bounce(square);
  circle.draw();
}
 
 