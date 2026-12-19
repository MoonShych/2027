'use strict';
const $ = s => document.querySelector(s);

/* ---------- ข้อความจดหมาย (ห้ามแก้ไข) ---------- */
const LETTER = [
  "รักกน้าาา ขอบคุณที่อยู่กะเค้ามาและไม่ทิ้งเค้าไปไหน",
  "ขอโทษที่บ้างครั้งไม่ได้ตอบ หรือตอบช้า 🥺",
  "เค้ารักกเธอมากๆเลยนะ",
  "ปีนี้ยังไม่ได้เจอกันก็ไม่เป็นใย",
  "เดียวสักวันก็ได้เจอน้าาา",
  "เค้ารักกที่รักที่สุด",
  "เค้าสัญญาว่าจะไม่มีใครนอกจากอ้วน",
  "ขอบคุณที่อยู่ด้วยกันมาทั้งปีและไม่ทิ้งไปไหน",
  "ปีใหม่นี้ขอให้อ้วนมีความสุขมากๆ",
  "และขอให้เราอยู่ด้วยกันจนถึงอีกปีน้าา"
];

/* ---------- Canvas: ดาว / ดาวตก / หัวใจ / ดอกไม้ไฟ ---------- */
const cv = $('#fx'), ctx = cv.getContext('2d');
let W, H, stars = [], shoots = [], hearts = [], parts = [], rockets = [], heartRate = .02;
const COLORS = ['#ffd36e', '#ff7eb6', '#b58cff', '#7fd1ff', '#ffffff'];
const pick = a => a[Math.random() * a.length | 0];

function resize() {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  cv.width = W * d; cv.height = H * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  stars = Array.from({ length: Math.min(240, W * H / 4500 | 0) }, () => ({
    x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.4 + .3,
    p: Math.random() * 6.28, s: Math.random() * 2 + .5, c: Math.random() < .2 ? '#ffd98a' : '#fff'
  }));
}
addEventListener('resize', resize); resize();

function heart(x, y, s, c, a) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.globalAlpha = a; ctx.fillStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 10;
  ctx.beginPath(); ctx.moveTo(0, -.3);
  ctx.bezierCurveTo(0, -.8, -1, -.8, -1, -.2); ctx.bezierCurveTo(-1, .3, -.3, .6, 0, .9);
  ctx.bezierCurveTo(.3, .6, 1, .3, 1, -.2); ctx.bezierCurveTo(1, -.8, 0, -.8, 0, -.3);
  ctx.fill(); ctx.restore();
}

function burst(x, y, n, type) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, sp = Math.random() * 5 + 1;
    parts.push(type === 'heart'
      ? { x, y, vx: Math.cos(a) * sp * .6, vy: -Math.random() * 4 - 1, g: -.02, d: .008, r: 6 + Math.random() * 8, c: pick(['#ff7eb6', '#ff5c9a', '#ffb3d1']), h: 1, l: 1 }
      : { x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1, g: .04, d: .012 + Math.random() * .01, r: 1 + Math.random() * 2, c: pick(COLORS), l: 1 });
  }
}

function explode(x, y) {
  const c = pick(COLORS), shape = Math.random() < .35, n = 80;
  for (let i = 0; i < n; i++) {
    let vx, vy;
    if (shape) {
      const t = i / n * 6.283;
      vx = 16 * Math.pow(Math.sin(t), 3) * .17;
      vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * .17;
    } else { const a = Math.random() * 6.283, s = Math.random() * 4 + 1.5; vx = Math.cos(a) * s; vy = Math.sin(a) * s; }
    parts.push({ x, y, vx, vy, g: .03, d: .01 + Math.random() * .008, r: 1.3 + Math.random() * 1.7, c: shape ? '#ff7eb6' : (Math.random() < .3 ? '#fff' : c), l: 1 });
  }
}

function frame(t) {
  ctx.clearRect(0, 0, W, H);
  for (const s of stars) {
    ctx.globalAlpha = .35 + .65 * Math.abs(Math.sin(t / 1000 * s.s + s.p));
    ctx.fillStyle = s.c; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (Math.random() < .006) shoots.push({ x: W * (.3 + Math.random() * .7), y: Math.random() * H * .4, vx: -(7 + Math.random() * 4), vy: 3 + Math.random() * 2, l: 1 });
  shoots = shoots.filter(s => {
    s.x += s.vx; s.y += s.vy; s.l -= .014;
    const g = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 8, s.y - s.vy * 8);
    g.addColorStop(0, `rgba(255,240,200,${s.l})`); g.addColorStop(1, 'rgba(255,240,200,0)');
    ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 8, s.y - s.vy * 8); ctx.stroke();
    return s.l > 0;
  });
  if (Math.random() < heartRate) hearts.push({ x: Math.random() * W, y: H + 20, s: 6 + Math.random() * 12, vy: .6 + Math.random() * 1.4, ph: Math.random() * 6, c: pick(['#ff7eb6', '#ff9ad0', '#c9a0ff', '#ffd36e']) });
  hearts = hearts.filter(h => {
    h.y -= h.vy; h.x += Math.sin(h.y / 40 + h.ph) * .5;
    heart(h.x, h.y, h.s, h.c, Math.min(.85, h.y / (H * .4)));
    return h.y > -30;
  });
  ctx.globalCompositeOperation = 'lighter';
  rockets = rockets.filter(r => {
    r.y -= 9;
    ctx.fillStyle = '#ffe9a8'; ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(r.x, r.y, 2.2, 0, 6.283); ctx.fill();
    if (r.y <= r.ty) { explode(r.x, r.y); return false; }
    return true;
  });
  parts = parts.filter(p => {
    p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .985; p.l -= p.d;
    if (p.l <= 0) return false;
    if (p.h) { ctx.globalCompositeOperation = 'source-over'; heart(p.x, p.y, p.r, p.c, p.l); ctx.globalCompositeOperation = 'lighter'; }
    else { ctx.globalAlpha = p.l; ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); }
    return true;
  });
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ---------- เพลงเปียโน (Web Audio API สร้างเสียงเอง ไม่ต้องมีไฟล์เสียง) ---------- */
let ac, master, muted = false, playing = false, bar = 0, nextT = 0;
const CHORDS = [[48, 55, 60, 64, 67, 64, 60, 55], [45, 52, 57, 60, 64, 60, 57, 52], [41, 48, 53, 57, 60, 57, 53, 48], [43, 50, 55, 59, 62, 59, 55, 50]];
const MELODY = [[[0, 76], [2, 79], [4, 76], [6, 72]], [[0, 72], [2, 76], [4, 81], [6, 76]], [[0, 77], [2, 81], [4, 77], [6, 72]], [[0, 74], [2, 79], [4, 83], [6, 79]]];

function note(m, t, v, d) {
  const f = 440 * Math.pow(2, (m - 69) / 12);
  const o1 = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), g2 = ac.createGain(), lp = ac.createBiquadFilter();
  o1.type = 'triangle'; o2.type = 'sine'; o1.frequency.value = f; o2.frequency.value = f * 2;
  g2.gain.value = .25; lp.type = 'lowpass'; lp.frequency.value = 2600;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d);
  o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(master);
  o1.start(t); o2.start(t); o1.stop(t + d + .1); o2.stop(t + d + .1);
}
function schedule() {
  if (!playing) return;
  const i = bar % 4;
  CHORDS[i].forEach((m, k) => note(m, nextT + k * .5, k === 0 ? .22 : .13, 2.4));
  MELODY[i].forEach(([b, m]) => note(m, nextT + b * .5, .2, 2.6));
  bar++; nextT += 4;
  setTimeout(schedule, Math.max(0, (nextT - ac.currentTime - 1.2) * 1000));
}
function startMusic() {
  if (!ac) {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : .55;
    const len = ac.sampleRate * 2.8, buf = ac.createBuffer(2, len, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5); }
    const rv = ac.createConvolver(), wet = ac.createGain(); rv.buffer = buf; wet.gain.value = .35;
    master.connect(ac.destination); master.connect(rv); rv.connect(wet); wet.connect(ac.destination);
  }
  ac.resume();
  if (!playing) { playing = true; nextT = ac.currentTime + .15; schedule(); }
}
$('#mute').onclick = () => {
  muted = !muted; $('#mute').textContent = muted ? '🔇' : '🔊';
  if (master) master.gain.setTargetAtTime(muted ? 0 : .55, ac.currentTime, .1);
};
document.addEventListener('visibilitychange', () => {
  if (!ac) return;
  if (document.hidden) ac.suspend(); else if (playing) ac.resume();
});

/* ---------- Scenes ---------- */
function go(id) {
  document.querySelectorAll('.scene').forEach(s => s.classList.toggle('active', s.id === id));
}
$('#start').onclick = () => go('s2');

const gift = $('#gift');
gift.onclick = () => {
  if (gift.classList.contains('open')) return;
  gift.classList.add('open'); $('#giftHint').style.opacity = 0;
  const r = gift.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2 - 30;
  burst(x, y, 70, 'spark'); burst(x, y, 18, 'heart');
  setTimeout(() => { burst(x, y - 30, 50, 'spark'); burst(x, y, 10, 'heart'); }, 600);
  heartRate = .15; setTimeout(() => heartRate = .02, 5000);
  setTimeout(() => $('#toLetter').classList.remove('hide'), 1800);
};
$('#toLetter').onclick = () => go('s3');

let timers = [];
function runLetter() {
  timers.forEach(clearTimeout); timers = [];
  const box = $('#lines'), pa = $('#paper'); box.innerHTML = '';
  $('#finalBtn').classList.add('hide'); pa.scrollTop = 0;
  LETTER.forEach((txt, i) => {
    const p = document.createElement('p'); p.textContent = txt; box.appendChild(p);
    timers.push(setTimeout(() => {
      p.classList.add('on');
      const need = p.offsetTop + p.offsetHeight + 30 - pa.clientHeight;
      if (need > pa.scrollTop) pa.scrollTo({ top: need, behavior: 'smooth' });
    }, 1400 + i * 1900));
  });
  timers.push(setTimeout(() => {
    $('#finalBtn').classList.remove('hide'); pa.scrollTo({ top: pa.scrollHeight, behavior: 'smooth' });
  }, 1400 + LETTER.length * 1900 + 600));
}

const env = $('#env');
env.onclick = () => {
  if (env.classList.contains('open')) return;
  startMusic();                       // เริ่มเพลงหลังผู้ใช้กดเปิดจดหมาย (ผ่านข้อจำกัด autoplay)
  env.classList.add('open'); $('#envHint').style.opacity = 0;
  setTimeout(() => { $('#envStage').classList.add('gone'); $('#reader').classList.add('show'); runLetter(); }, 2000);
};

let fw;
$('#finalBtn').onclick = () => {
  go('s4'); heartRate = .35;
  const launch = () => rockets.push({ x: W * (.15 + Math.random() * .7), y: H, ty: H * (.12 + Math.random() * .35) });
  launch(); launch(); clearInterval(fw); fw = setInterval(launch, 600);
  const sp = () => burst(Math.random() * W, Math.random() * H, 12, 'spark');
  for (let i = 0; i < 10; i++) setTimeout(sp, i * 300);
};
$('#reread').onclick = () => {
  clearInterval(fw); heartRate = .02;
  $('#envStage').classList.add('gone'); $('#reader').classList.add('show');
  go('s3'); runLetter(); startMusic();
};
