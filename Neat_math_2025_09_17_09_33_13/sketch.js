let rotationAngle = 0;
const distMouse = 100;     // distance threshold for mouth rotation
const mouthX = 180;
const mouthY = 200;

function setup() {
  createCanvas(400, 400);
  angleMode(DEGREES);
  ellipseMode(CENTER);
}

function draw() {
  background(110);

  noStroke();

  // Face
  fill(255, 255, 0);
  ellipse(200, 200, 300, 300);

  // Eyes
  fill(0);
  ellipse(150, 150, 50, 100);
  ellipse(240, 150, 50, 100);

  // Check distance between mouse and mouth center
  let d = dist(mouseX, mouseY, mouthX, mouthY);

  // If mouse is near mouth, rotate mouth
  if (d < distMouse) {
    rotationAngle += 5;  // rotation speed
  }

  // Draw rotating mouth
  push();
  translate(mouthX, mouthY);
  rotate(rotationAngle);
  fill(0);
  ellipse(-50, 200, 50, 100);  // mouth ellipse centered at origin here
  pop();
}
