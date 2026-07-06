const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
let confettiPieces = [];
let width = 0;
let height = 0;

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

function createBurst(x, y) {
  const burstSize = 120;
  for (let i = 0; i < burstSize; i += 1) {
    confettiPieces.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 10,
      vy: Math.random() * -10 - 2,
      size: Math.random() * 10 + 4,
      color: ['#ff5ea8', '#ff7eb3', '#ffd6e7', '#ffffff', '#ffe6f2'][Math.floor(Math.random() * 5)],
      rotation: Math.random() * 360,
      spin: (Math.random() - 0.5) * 8,
      life: 1,
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, width, height);

  confettiPieces = confettiPieces.filter((piece) => piece.life > 0);

  confettiPieces.forEach((piece) => {
    piece.x += piece.vx;
    piece.y += piece.vy;
    piece.vy += 0.08;
    piece.rotation += piece.spin;
    piece.life -= 0.008;

    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate((piece.rotation * Math.PI) / 180);
    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.6);
    ctx.restore();
  });

  if (confettiPieces.length) {
    requestAnimationFrame(drawConfetti);
  }
}

function burst() {
  const burstCount = 5;
  for (let i = 0; i < burstCount; i += 1) {
    const x = Math.random() * width;
    const y = Math.random() * height * 0.8;
    createBurst(x, y);
  }
  drawConfetti();
}

const openWishBtn = document.getElementById('openWishBtn');
const wishContent = document.getElementById('wishContent');
const confettiBtn = document.getElementById('confettiBtn');
let sparkleInterval = null;

function startSparkle() {
  if (sparkleInterval) return;
  sparkleInterval = setInterval(() => {
    burst();
  }, 1400);
  burst();
}

function stopSparkle() {
  if (sparkleInterval) {
    clearInterval(sparkleInterval);
    sparkleInterval = null;
  }
}

window.addEventListener('resize', resizeCanvas);
confettiBtn.addEventListener('click', () => {
  if (sparkleInterval) {
    stopSparkle();
    confettiBtn.textContent = 'Make it sparkle ✨';
  } else {
    startSparkle();
    confettiBtn.textContent = 'Stop the sparkle ✨';
  }
});
openWishBtn.addEventListener('click', () => {
  const isHidden = wishContent.classList.toggle('hidden');
  wishContent.setAttribute('aria-hidden', String(isHidden));
  openWishBtn.textContent = isHidden ? 'Open your birthday wish' : 'Hide your birthday wish';

  if (!isHidden) {
    wishContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});
window.addEventListener('load', () => {
  resizeCanvas();
  stopSparkle();
});
