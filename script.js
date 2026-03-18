 // Background Music
const bgMusic = document.getElementById("bgMusic");
window.addEventListener("click", () => {
  bgMusic.play();
}, { once: true });

// Recording
const recording = document.getElementById("myRecording");
const playRecBtn = document.getElementById("playRecording");
playRecBtn.addEventListener("click", () => {
  if(!recording.paused) {
    recording.pause();
    recording.currentTime = 0;
    bgMusic.play();
  } else {
    bgMusic.pause();
    recording.play();
  }
});

// Yes/No buttons
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

yesBtn.addEventListener("click", () => {
  document.getElementById("final").scrollIntoView({behavior:"smooth"});
});

// Catch-me "No" button
function moveNoButton() {
  const containerWidth = window.innerWidth - noBtn.offsetWidth;
  const containerHeight = window.innerHeight - noBtn.offsetHeight;
  noBtn.style.position = "absolute";
  noBtn.style.left = Math.random() * containerWidth + "px";
  noBtn.style.top = Math.random() * containerHeight + "px";
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

// Fireworks on final page
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = 400;

function random(min,max){ return Math.random()*(max-min)+min; }

class Particle {
  constructor(x,y,color){
    this.x = x;
    this.y = y;
    this.color = color;
    this.radius = random(2,5);
    this.vel = {x: random(-3,3), y: random(-8,-3)};
    this.alpha = 1;
  }
  update() {
    this.x += this.vel.x;
    this.y += this.vel.y;
    this.alpha -= 0.02;
  }
  draw(){
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x,this.y,this.radius,0,Math.PI*2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.restore();
  }
}

let particles = [];
function fireworks(){
  for(let i=0;i<5;i++){
    const x = random(50, canvas.width-50);
    const y = random(50, 200);
    const colors = ["#ff007f","#ff69b4","#ffc0cb","#fff"];
    for(let j=0;j<30;j++){
      particles.push(new Particle(x,y,colors[Math.floor(Math.random()*colors.length)]));
    }
  }
}

function animate(){
  ctx.fillStyle = "rgba(0,0,0,0.1)";
  ctx.fillRect(0,0,canvas.width,canvas.height);
  particles.forEach((p,i)=>{
    p.update();
    p.draw();
    if(p.alpha<=0) particles.splice(i,1);
  });
  requestAnimationFrame(animate);
}
animate();
fireworks();
setInterval(fireworks, 1000);