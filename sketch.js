// ball
let x;
let y;

let bounce = 8;
let bouncey = 10;
let ballSize = 25;

// left paddle
let leftPaddleX = 50;
let leftPaddleY = 450;
let leftPaddleWidth = 20;
let leftPaddleHeight = 120;

let paddleSpeed = 75;

// right paddle
let rightPaddleX;
let rightPaddleY = 450;
let rightPaddleWidth = 20;
let rightPaddleHeight = 120;


function setup() {
  createCanvas(windowWidth, windowHeight);
  x = width/2;
  y = height/2;
  rightPaddleX = width - 50 - rightPaddleWidth;
}

function draw() {
  background(50);
  noStroke();
  fill(255);

// ball and paddles
circle(x,y,ballSize);
rect(leftPaddleX,leftPaddleY,leftPaddleWidth,leftPaddleHeight,20);
rect(rightPaddleX,rightPaddleY,rightPaddleWidth,rightPaddleHeight,20);

// ball movement
  x = x+ bounce;
  y= y+bouncey;
  
//ball bounce

let r = ballSize/2;

 if (x>width-r) {
  bounce=bounce*-1;
  }
    
if (y > height - r){
  bouncey=bouncey*-1;
}
if(x<r){
  bounce=bounce*-1;
}
if(y<r){
  bouncey=bouncey*-1;
}

// keep paddles on screen
if (leftPaddleY < 0){
  leftPaddleY = 0;
}
if (leftPaddleY > height - leftPaddleHeight){
  leftPaddleY = height - leftPaddleHeight;
}
if (rightPaddleY < 0){
  rightPaddleY = 0;
}
if (rightPaddleY > height - rightPaddleHeight){
  rightPaddleY = height - rightPaddleHeight;
}

// left paddle bounce
if (x-r > leftPaddleX){
  if (x-r < leftPaddleX + leftPaddleWidth){
    if (y > leftPaddleY){
      if (y < leftPaddleY + leftPaddleHeight){
        bounce = bounce * -1;
      }
    }
  }
}

// right paddle bounce
if (x+r > rightPaddleX){
  if (x+r < rightPaddleX + rightPaddleWidth){
    if (y > rightPaddleY){
      if (y < rightPaddleY + rightPaddleHeight){
        bounce = bounce * -1;
      }
    }
  }
}
}
// paddle movement
function keyPressed(){
  if(keyCode == 87){
  leftPaddleY = leftPaddleY - paddleSpeed;
  }
  else if(keyCode == 83){
    leftPaddleY = leftPaddleY + paddleSpeed;
  }
  
if(keyCode == UP_ARROW){
  rightPaddleY = rightPaddleY - paddleSpeed;
}
  else if (keyCode == DOWN_ARROW){
    rightPaddleY = rightPaddleY + paddleSpeed;
  }
}

