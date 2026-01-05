// --------------------- Page Navigation & Animations ---------------------
function nextPage(pageNumber) {
  animateLove();
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  setTimeout(() => {
    document.getElementById('page' + pageNumber).classList.add('active');
  }, 800);
}

// Flower + Firework Animation
function animateLove() {
  // Flowers
  for (let i = 0; i < 15; i++) {
    let flower = document.createElement("div");
    flower.className = "flower";
    flower.innerHTML = "🌸";
    flower.style.left = Math.random() * window.innerWidth + "px";
    flower.style.animationDuration = (2 + Math.random() * 3) + "s";
    document.body.appendChild(flower);
    setTimeout(() => flower.remove(), 5000);
  }

  // Fireworks
  for (let i = 0; i < 8; i++) {
    let firework = document.createElement("div");
    firework.className = "firework";
    firework.innerHTML = "🎆";
    firework.style.left = Math.random() * window.innerWidth + "px";
    document.body.appendChild(firework);
    setTimeout(() => firework.remove(), 2000);
  }
}

// --------------------- Memories Page ---------------------
const totalImages = 1; // change this number according to your images
const memories = [];
for(let i=1; i<=totalImages; i++){
  memories.push(`images/memory${i}.jpeg`);
}

let memoryIndex = 0;
const memoryContainer = document.getElementById("memory-container");
const nextBtn = document.getElementById("next-memory-btn");

function showNextMemory() {
  if(memoryIndex < memories.length) {
    memoryContainer.innerHTML = "";
    const img = document.createElement("img");
    img.src = memories[memoryIndex];
    img.className = "memory-pic";
    memoryContainer.appendChild(img);
    setTimeout(() => {
      img.classList.add("show");
      nextBtn.style.display = "block";
    }, 100);
    memoryIndex++;
  } else {
    nextBtn.style.display = "none";
    memoryContainer.innerHTML = "<h2>Forever yours (Shaheer <3)</h2>";
  }
}

nextBtn.addEventListener("click", showNextMemory);

// Show first memory when page5 becomes active
document.getElementById("page5").addEventListener("transitionend", () => {
  if(document.getElementById("page5").classList.contains("active")) {
    showNextMemory();
  }
});