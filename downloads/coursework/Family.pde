float eddieX = -450;
int eddieY = 250;

float eddX = 315;
float eddY = -125;

int edX = -380;
int edY = -80;
void setup() {
  size(900, 600);
}
void draw() {
  //moving for eddie
  eddieX = eddieX+4.8;
  eddieY= eddieY-1;

  eddieX = min(eddieX, 0);
  eddieY = max(eddieY, 0);

  //moving for edd
  eddX = eddX-1;
  eddY = eddY+1;

  eddX = max(eddX, 0);
  eddY = min(eddY, 0);

  //moving ed


  edX = edX + 1;
  edY = edY + 1;
  edX = min(edX, 0);
  edY = min(edY, 0);

  background(#3DC3F2);

  //staring for eddie
  stroke(0, 0, 0);
  fill(#D1392E);
  rect(450+eddieX, 300+eddieY, 40, 15);//feet for ed
  fill(#40C3DC);
  rect(450+eddieX, 300-35+eddieY, 40, 35);//pants
  fill(#FFDE00);
  rect(450+eddieX, 300-95+eddieY, 40, 60);//shirt
  fill(#F8C9D7);
  rect(450+eddieX, 300-95-35+eddieY, 40, 45);//head
  stroke(#D1392E);
  line(460+eddieX, 300-85+eddieY, 460+eddieX, 300-85+50+eddieY); // line for shirt
  noStroke();
  stroke(0, 0, 0);
  line(465+eddieX, 170+eddieY, 465+eddieX, 140+eddieY); //hair
  line(465+5+eddieX, 170+eddieY, 465+5+eddieX, 140+eddieY);
  line(465+10+eddieX, 170+eddieY, 465+10+eddieX, 140+eddieY);

  //double d aka edd
  fill(#05597F);
  rect(450+60+eddX, 300+eddY, 40, 15);//feet
  fill(#591815);
  rect(450+75+eddX, 300-30+eddY, 10, 30);//socks
  fill(#7F3E98);
  rect(450+60+eddX, 300-55+eddY, 40, 35);//pants
  fill(#F89829);
  rect(450+60+eddX, 300-55-55+eddY, 40, 60); //shirt
  fill(#DAB688);
  rect(450+60+eddX, 300-55-55-35+eddY, 40, 35);
  fill(#020306);
  rect(450+60+eddX, 300-55-55-35-25+eddY, 40, 25);
  triangle(510+40+eddX, 131+eddY, 510+40+eddX, 155+eddY, 530+50+eddX, 150+eddY);
  stroke(255, 255, 255);

  line(510+40+eddX, 131+20+eddY, 530+50+eddX, 150+eddY);
  line(510+40+eddX, 131+15+eddY, 530+50+eddX, 150+eddY);

  //for ed
  stroke(0, 0, 0);
  fill(#0A0B10);
  rect(450-55 + edX, 300 + edY, 40, 15);//feet
  fill(#898AB7);
  rect(450-55 + edX, 300-65 + edY, 40, 65);//pants
  fill(#A4AA15);
  rect(450-55 + edX, 300-65-95 + edY, 40, 95);//shirt
  fill(#FFE484);
  rect(450-55 + edX, 300-55-95-50 + edY, 40, 50); //head
  stroke(0, 0, 0);
  strokeWeight(2);
  line(400 + edX, 105 + edY, 430 + edX, 105 + edY);
  strokeWeight(1);

  fill(#E41B24);
  rect(402 + edX, 155 + edY, 25, 5);
  fill(255, 255, 255);
  rect(402 + edX, 155+10 + edY, 25, 5);
  fill(#E41B24);
  rect(402 + edX, 155+20 + edY, 25, 5);
  fill(255, 255, 255);
  rect(402 + edX, 155+30 + edY, 25, 5);
  fill(#E41B24);
  rect(402 + edX, 155+45 + edY, 25, 5);
  fill(255, 255, 255);
  rect(402 + edX, 155+55 + edY, 25, 5);
  fill(#E41B24);
  rect(402 + edX, 155+65 + edY, 25, 5);
}
