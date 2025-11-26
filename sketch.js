let currentHair; 
let hairList = [];
let h; 

function preload(){
  h = loadImage('heartkey.png'); 
}

function setup() {
  createCanvas(400, 400);

  hairList.push(new Hair ('orange')); 
  hairList.push(new Hair ('pink')); 
  hairList.push(new Hair ('lightblue')); 

}

function draw() {
  background(200);
  
  cursor('heartkey.png');
  
  fill(255); 
  rectMode(CENTER); 
  rect(width/2, height/2, 100)
  
  if (currentHair != null){
    currentHair.update(); 
  } 
}

function keyPressed(){ 
  if (key === 'a'){
    if (currentHair == hairList[0]){
      currentHair = null; 
    }else{
      currentHair = hairList[0]; 
    }
  }
    
  if (key === 'b'){
    if (currentHair == hairList[1]){
      currentHair = null; 
    }else{
      currentHair = hairList[1]; 
    } 
  }
  
  if (key === 'c'){
    if (currentHair == hairList[2]){
      currentHair = null; 
    }else{
      currentHair = hairList[2]; 
    } 
  }
}

class Hair {
  constructor(c){
    this.c = c; 
  }
  update(){
    fill(this.c); 
    rectMode(CENTER); 
    circle(width/2, height/2, 20);
  }
}