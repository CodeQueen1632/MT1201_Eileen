//Eileen Tarrats
//This is my WIP2_Final Project
//Circle bouncing inside a square. When the circle bounces off
//the square, the square shakes. The circle is blue and the square is red.

let lbox;
let lball;

function setup() {
 debugger
  createCanvas(800,800);
  lbox = new Box(100, 100, 300);
  lball = new Ball(175, 175, 50, 2, 1.5);
  
}

function draw() {
  background("Gray");
 debugger;
  lbox.updateShake();
  lbox.draw();

  lball.move();
  lball.bounce(lbox);
  lball.display();



 

}

// Shaking effect for the square when the circle bounces off it
class Box {
  constructor(x, y, size) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.shakeAmount = 0;
    this.shakeTime = 0;
  }

  startShake() {
    this.shakeTime = 10;
  }

  updateShake() {
    if (this.shakeTime > 0) {
      this.shakeAmount = random(-5, 5);
      this.shakeTime--;
    } else {
      this.shakeAmount = 0;
    }
  }

  draw() {
    push();
    translate(this.shakeAmount, this.shakeAmount);

    noFill();
    stroke("red");
    strokeWeight(3);
    rect(this.x, this.y, this.size, this.size);

    pop();
  }
}

class Ball {
  constructor(x, y, size, speedX, speedY) {
    this.x = x;
    this.y = y;
    
    this.speedX = speedX;
    this.speedY = speedY;
    this.radius= size;   
  }

  move() {
    this.x += this.speedX;
    this.y += this.speedY;
  }
// Bounce off the left and right walls of the square.
  bounce(megabox) {
    
    if (this.x > megabox.x + megabox.size - this.radius  || 
        this.x < megabox.x + this.radius){
        this.speedX*= -1;
      
    
     
      print("bounce in square");
    }
     
  


    // Bounce off the top and bottom walls of the square.
    
   if (this.y > megabox.y + megabox.size - this.radius  ||
        this.y< megabox.y + this.radius){ 
        this.speedY*= -1;
    
      
    print("bounce in square");  
    
    }
   
   
  }
   display(){
    fill("Blue");
    ellipse(this.x, this.y, this.radius * 2);
    
  }
}

 
