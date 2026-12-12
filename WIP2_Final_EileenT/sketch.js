//Eileen Tarrats
//This is my WIP2_Final Project
//Circle bouncing inside a square. When the circle bounces off
//the square, the square shakes. The circle is blue and the square is red.

let box;
let ball;

function setup() {
  createCanvas(400, 400);
  box = new square(100, 100, 150);
  ball = new circle(175, 175, 50, 2, 1.5);
  
}

function draw() {
  background("LightPink");

  box.updateShake();
  box.draw();

  ball.move();
  ball.bounce(box);
  ball.draw();
}

  push();{
  translate(x, y);
  beginShape();

  for (let i = 0; i < POINTS * 2; i++) {
    const angle = i * PI / POINTS- PI / 2;
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    vertex(cos(angle) * radius, sin(angle) * radius);
  }

  endShape (CLOSE);
  pop();

  fill("yellow");
  stroke("yellow");
}

// Shaking effect for the square when the circle bounces off it
class square{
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

class circle{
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
    let bounced = false;

    // Bounce off the left and right walls of the square.
    if (this.x - this.size / 2 < square.x) {
      this.x = square.x + this.size / 2;
      this.speedX = abs(this.speedX);
      bounced = true;
    } else if (this.x + this.size / 2 > square.x + square.size) {
      this.x = square.x + square.size - this.size / 2;
      this.speedX = -abs(this.speedX);
      bounced = true;
    }

    // Bounce off the top and bottom walls of the square.
    if (this.y - this.size / 2 < square.y) {
      this.y = square.y + this.size / 2;
      this.speedY = abs(this.speedY);
      bounced = true;
    } else if (this.y + this.size / 2 > square.y + square.size) {
      this.y = square.y + square.size - this.size / 2;
      this.speedY = -abs(this.speedY);
      bounced = true;
    }

    if (bounced) {
      square.startShake();
    }
  }

  draw(circle) {
    noStroke();
    fill("blue");
    ellipse(this.x, this.y, this.size, this.size);
  }
}
draw() {
     fill("Blue");
    line(100,100,250,100);
    line(250,100,250,250);
    line(250,250,100,250);
    line(100,250,100,100);
     fill("Orange");
    ellipse(175,175,50,50);
  }

