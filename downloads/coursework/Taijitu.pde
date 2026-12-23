// Christohper Barker January 16, 2020
// this code makes a taijitu that moves with the mouse
// the color core of the taijitu is blue and yellow.

void setup() {
  size(700, 700); //set the canvas to a 700 by 700.
}
void draw() { //
  //what is happening without the background(255);
  //is that the image keeps repeating and does not go away to black.
  //The reason this is happening is because going through the draw method the background is never reset to the color.
  //Instead the taijitu remains as it moves as the code moves line by line creating the explosion on screen as the mouse
  //moves.

  background(#FAF208); // set background to a yellow
  translate(mouseX, mouseY); // moves the taijitu the direction the mouse moves.
  noStroke(); // no outter line
  fill(0, 0, 255); // fill with color blue.
  ellipse(200, 200, 300, 300); // creates a ellipse with the center at (200,200),
  // note where x is increasing to the left and y increasing downward;
  // the width being 300 and the length being 300.

  noStroke(); // no outter line.
  fill(#FAF208); // set color to yellow.
  rect(51, 50, 149, 300); // create rectangle with the staring of x is 51 and the start of y is 50 with the width being 149 and length being 300.

  noStroke(); // no outter line
  fill(0, 0, 255); // make the color blue.
  ellipse(200, 275, 150, 150); // creates an ellipse with a center x at 200, center y at 275 with the width and length being 150.

  noStroke(); // no outter line.
  fill(#FAF208); // make inside blue.
  ellipse(200, 125, 150, 150); //creates an ellipse with a center x 200, center y being 125 with a width and height of 150

  noStroke(); // no outter line
  fill(0, 0, 255); // fill with color blue.
  ellipse(200, 125, 35, 35); // create ellipse with a center x 200, center y 150 with a width and length of 35.

  noStroke(); // no outter line.
  fill(#FAF208); // fill yellow.
  ellipse(200, 275, 35, 35); // ellipse with center y 200, center x 275 with a width and height of 35.

  noFill(); // no outter line
  stroke(#080801); // black line stroke
  strokeWeight(3); // makes the stroke thicker.
  ellipse(200, 200, 300, 300); // center x 200, center y 200 with a width and height of 300.
}
