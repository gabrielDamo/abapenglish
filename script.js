/* ============================================================
   script.js — Gabriel Damo Portfolio
   - Theme toggle
   - Animated canvas background
   - ABAP Terminal easter egg
   - Stat counters animation
   - Scroll reveal
============================================================ */

/* ============================
   1. THEME TOGGLE
============================ */
const html        = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const saved       = localStorage.getItem('gd-theme') || 'dark';
html.setAttribute('data-theme', saved);

themeToggle?.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('gd-theme', next);
  updateCanvasColors();
});

/* ============================
   2. CANVAS BACKGROUND
============================ */
const canvas = document.getElementById('bg-canvas');
const ctx    = canvas?.getContext('2d');

const DARK_COLORS  = { dot: '96,184,255',  glow: '130,195,255' };
const LIGHT_COLORS = { dot: '26,120,208',  glow: '80,148,220' };
let   COLORS       = saved === 'light' ? LIGHT_COLORS : DARK_COLORS;

function updateCanvasColors() {
  COLORS = html.getAttribute('data-theme') === 'light' ? LIGHT_COLORS : DARK_COLORS;
}

let W, H, dots;
const mouse = { x: -9999, y: -9999 };

window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
window.addEventListener('touchmove', e => {
  mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY;
}, { passive: true });

function buildDots() {
  dots = [];
  const sp = 55;
  for (let r = 0; r <= Math.ceil(H / sp) + 1; r++) {
    for (let c = 0; c <= Math.ceil(W / sp) + 1; c++) {
      const x = c * sp, y = r * sp;
      dots.push({ x, y, ox: x, oy: y, vx: 0, vy: 0 });
    }
  }
}

function resize() {
  if (!canvas) return;
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
  buildDots();
}
window.addEventListener('resize', resize);
resize();

function dist(ax, ay, bx, by) {
  const dx = ax - bx, dy = ay - by;
  return Math.sqrt(dx * dx + dy * dy);
}

function drawCanvas() {
  if (!ctx) return;
  ctx.clearRect(0, 0, W, H);

  const gr = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 220);
  gr.addColorStop(0,   `rgba(${COLORS.glow},0.10)`);
  gr.addColorStop(0.6, `rgba(${COLORS.dot},0.03)`);
  gr.addColorStop(1,   'rgba(0,0,0,0)');
  ctx.fillStyle = gr;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < dots.length; i++) {
    const d = dots[i];
    d.vx = (d.vx + (d.ox - d.x) * 0.04) * 0.85;
    d.vy = (d.vy + (d.oy - d.y) * 0.04) * 0.85;
    d.x += d.vx; d.y += d.vy;

    const dm = dist(d.x, d.y, mouse.x, mouse.y);
    const pr = Math.max(0, 1 - dm / 210);

    if (dm < 85 && dm > 0) {
      const a = Math.atan2(d.y - mouse.y, d.x - mouse.x);
      const f = (85 - dm) / 85 * 0.32;
      d.vx += Math.cos(a) * f; d.vy += Math.sin(a) * f;
    }

    ctx.beginPath();
    ctx.arc(d.x, d.y, 1.1 + pr * 1.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${COLORS.dot},${0.16 + pr * 0.5})`;
    ctx.fill();

    for (let j = i + 1; j < dots.length; j++) {
      const e = dots[j];
      const dd = dist(d.x, d.y, e.x, e.y);
      if (dd < 150) {
        ctx.beginPath();
        ctx.moveTo(d.x, d.y); ctx.lineTo(e.x, e.y);
        ctx.strokeStyle = `rgba(${COLORS.dot},${(1 - dd / 150) * 0.07 + pr * 0.05})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawCanvas);
}
drawCanvas();

/* ============================
   3. ABAP TERMINAL
============================ */
const overlay      = document.getElementById('terminalOverlay');
const termBody     = document.getElementById('terminalBody');
const termInput    = document.getElementById('terminalInput');
const openBtn      = document.getElementById('openTerminal');
const closeBtn     = document.getElementById('terminalClose');

const COMMANDS = {
  help: () => `
<span class="t-accent">Available commands:</span>
  <span class="t-ok">whoami</span>      — About Gabriel Damo
  <span class="t-ok">skills</span>      — Technical skills
  <span class="t-ok">contact</span>     — How to reach me
  <span class="t-ok">status</span>      — Current availability
  <span class="t-ok">run hello</span>   — Execute ABAP hello world
  <span class="t-ok">clear</span>       — Clear terminal`,

  whoami: () => `
<span class="t-accent">DEVELOPER PROFILE</span>
  Name    : Gabriel Damo
  Role    : Business Partner Trainee
  Focus   : SAP ABAP Development
  Goal    : Full-stack SAP Developer
  Motto   : "Understand the why, build the how."`,

  skills: () => `
<span class="t-accent">TECHNICAL SKILLS</span>
  ABAP Programming  ████████░░  65%
  OOP ABAP          ██████░░░░  50%
  SAP Modules       ███████░░░  55%
  Business Analysis ████████░░  70%
  ALV Reports       █████░░░░░  45%
  Function Modules  ████░░░░░░  35%`,

  contact: () => `
<span class="t-accent">CONTACT CHANNELS</span>
  Email     : gabriel.damo@email.com
  Instagram : @gabriel.damo
  TikTok    : @gabriel.damo
  YouTube   : Gabriel Damo
  Location  : Brazil`,

  status: () => `
<span class="t-ok">● OPEN TO OPPORTUNITIES</span>
  Status    : Actively looking
  Type      : Internship / Junior roles
  Focus     : SAP / ABAP Development
  Available : Immediately`,

  'run hello': () => `
<span class="t-out">Compiling z_gabriel_damo.abap...</span>
<span class="t-out">Syntax check: OK</span>
<span class="t-out">Executing START-OF-SELECTION...</span>
<span class="t-ok">Hello, World!</span>
<span class="t-ok">Let's build something.</span>
<span class="t-out">Program terminated successfully.</span>`,

  clear: () => '__clear__',
};

function addLine(html) {
  const div = document.createElement('div');
  div.className = 't-line';
  div.innerHTML = html;
  termBody.appendChild(div);
  termBody.scrollTop = termBody.scrollHeight;
}

function runCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  addLine(`<span class="t-prompt">ABAP&gt; </span><span class="t-cmd">${raw}</span>`);

  if (!cmd) return;

  const fn = COMMANDS[cmd];
  if (fn) {
    const out = fn();
    if (out === '__clear__') {
      termBody.innerHTML = '';
      return;
    }
    addLine(`<span class="t-out">${out}</span>`);
  } else {
    addLine(`<span class="t-err">Unknown command: "${cmd}". Type help.</span>`);
  }
}

openBtn?.addEventListener('click', () => {
  overlay.classList.add('open');
  setTimeout(() => termInput?.focus(), 300);
});
closeBtn?.addEventListener('click', () => overlay.classList.remove('open'));
overlay?.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('open'); });

termInput?.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    runCommand(termInput.value);
    termInput.value = '';
  }
  if (e.key === 'Escape') overlay.classList.remove('open');
});

// Keyboard shortcut: Ctrl+` to open terminal
window.addEventListener('keydown', e => {
  if (e.ctrlKey && e.key === '`') {
    overlay.classList.toggle('open');
    if (overlay.classList.contains('open')) setTimeout(() => termInput?.focus(), 300);
  }
});

/* ============================
   4. STAT COUNTERS
============================ */
const statEls = document.querySelectorAll('[data-count]');

function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const duration = 1200;
  const start = performance.now();

  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    const val = Math.round(ease * target);
    el.textContent = val + suffix;
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statEls.forEach(el => counterObserver.observe(el));

/* ============================
   5. SCROLL REVEAL
============================ */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity   = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.skill-badge').forEach((el, i) => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(14px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
  revealObs.observe(el);
});

document.querySelectorAll('.strip-label, .strip-title, .strip-text').forEach((el, i) => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(18px)';
  el.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
  revealObs.observe(el);
});