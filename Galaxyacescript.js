const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let W, H, stars = [], mouse = { x: 0, y: 0 };

function resize() {
  W = canvas.width  = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}

function initStars(count = 200) {
  stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.8 + 0.3,
      opacity: Math.random() * 0.7 + 0.2,
      speed: Math.random() * 0.3 + 0.05,
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 0.04 + 0.01,
    });
  }
}

function drawStars(t) {
  ctx.clearRect(0, 0, W, H);
  const mx = (mouse.x / W - 0.5) * 12;
  const my = (mouse.y / H - 0.5) * 12;

  stars.forEach(s => {
    s.twinkle += s.twinkleSpeed;
    const op = s.opacity * (0.6 + 0.4 * Math.sin(s.twinkle));
    const px = s.x + mx * s.speed;
    const py = s.y + my * s.speed;

    ctx.beginPath();
    ctx.arc(px, py, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(200,190,255,${op})`;
    ctx.fill();

    // Occasional bright sparkle
    if (s.r > 1.4 && Math.sin(s.twinkle) > 0.8) {
      ctx.beginPath();
      ctx.arc(px, py, s.r * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(180,138,255,${op * 0.25})`;
      ctx.fill();
    }
  });

  requestAnimationFrame(drawStars);
}

window.addEventListener('resize', () => { resize(); initStars(); });
window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

resize();
initStars();
requestAnimationFrame(drawStars);

// ── SCROLL REVEAL ──────────────────────────────────────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.feature-card, .gameplay-row, .gallery-item, .control-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Stagger feature cards
document.querySelectorAll('.feature-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.08}s`;
});

document.querySelectorAll('.gallery-item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 0.1}s`;
});

document.querySelectorAll('.control-item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 0.06}s`;
});