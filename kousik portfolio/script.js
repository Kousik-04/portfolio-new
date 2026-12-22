const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

const typed = document.querySelector('#typed');
const lines = ['I AM LEARNING PYTHON.', 'I AM EXPLORING CYBERSECURITY.', 'I ENJOY SOLVING PROBLEMS.'];
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let line = 0, count = lines[0].length, step = -1;
  (function type() {
    count += step;
    typed.textContent = lines[line].slice(0, count);
    let delay = step > 0 ? 70 : 35;
    if (count === 0) { step = 1; line = (line + 1) % lines.length; }
    else if (count === lines[line].length) { step = -1; delay = 1800; }
    setTimeout(type, delay);
  })();
}

document.body.insertAdjacentHTML('afterbegin', '<div class="intro" aria-hidden="true">KOUSIK S M</div><canvas id="stars" aria-hidden="true"></canvas>');
const canvas = document.querySelector('#stars');
const ctx = canvas.getContext('2d');
const stars = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + .3 }));
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  (function draw() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    ctx.fillStyle = '#9fdcff';
    for (const s of stars) {
      s.y = (s.y - s.r * .0002 + 1) % 1;
      ctx.beginPath();
      ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, 7);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  })();
}
