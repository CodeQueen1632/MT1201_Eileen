//Eileen Tarrats
//This is my WIP2_Final Project
//Circle bouncing inside a square. When the circle bounces off
//the square, the square shakes. The circle is blue and the square is red.

let lbox;
let listballs = [];


function setup() {
 
  createCanvas(800,800);{
  lbox = new Box(100, 100, 300);
  listballs[0] = new Ball(175, 175, 50, 2, 1.5);
  listballs[1]= new Ball(125,150,40,3,2.5);
  
}

 
}

function mousePressed(){
  
 if (listballs.length < 15){
 let boom = new Ball(175,175,50,2,1.5);
  listballs.push(boom)
  }
} 
function keyPressed(){

  if(listballs.length > 0){
listballs.pop();
   
  }
}
function draw() {
  background("LightGray");
 
  lbox.updateShake();
  lbox.draw();

  


  
  

for (let table = 0; table < listballs.length; table += 1){
  listballs[table].move();
  listballs[table].bounce(lbox);
  listballs[table].display();
}
}

// Shaking effect for the square when the circle bounces off it
class Box {
  constructor(x, y, size) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.shakeAmount = 0;
    this.shakeTime = 10;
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
      
    megabox.startShake();
     
      print("bounce in square");
    }
     
  


    // Bounce off the top and bottom walls of the square.
    
   if (this.y > megabox.y + megabox.size - this.radius  ||
        this.y< megabox.y + this.radius){ 
        this.speedY*= -1;
    
      megabox.startShake();
     
      
    
    }
   
   
  }
   display() {
    fill("Blue");
    ellipse(this.x, this.y, this.radius * 2);
    
  }


}