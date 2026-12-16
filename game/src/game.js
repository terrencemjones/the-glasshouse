import { rounds, scene } from './scene.js';
import { sound } from './audio.js';

const $ = id => document.getElementById(id);
let round = 0, found = new Set(), hints = 3, misses = 0, score = 0, streak = 0;
let elapsed = 0, started = performance.now(), paused = false, enabled = true;
let checkpoint = { score: 0, misses: 0 }, hintTimeout;
const cursor = { x: 280, y: 300 };
const time = () => elapsed + (paused ? 0 : (performance.now() - started) / 1000);
const format = seconds => `${Math.floor(seconds/60).toString().padStart(2,'0')}:${Math.floor(seconds%60).toString().padStart(2,'0')}`;
function update() {
  $('remaining').textContent = `${8-found.size} LEFT`;
  $('misses').textContent = misses;
  $('score').textContent = score;
  $('hint').innerHTML = `Hint · ${hints}<span class="key">H</span>`;
  $('hint').disabled = hints === 0 || paused;
  $('timer').textContent = format(time());
}
function load() {
  clearTimeout(hintTimeout);
  found = new Set(); hints = 3; streak = 0;
  $('left').innerHTML = scene(round,false,'original');
  $('right').innerHTML = scene(round,true,'study');
  for (const panel of ['left','right']) {
    $(panel).querySelector('.markers').insertAdjacentHTML('beforeend',
      `<circle class="keyboard-cursor" cx="${cursor.x}" cy="${cursor.y}" r="11"/>`);
  }
  $('round').textContent = `CHAPTER 0${round+1} / 03`;
  $('chapter-name').textContent = rounds[round].name;
  $('note').textContent = rounds[round].note;
  $('status').textContent = 'Eight little secrets. Tap a difference in either picture.';
  update();
}
function mark(d, className) {
  if (className === 'found') {
    const ringR = d.r + 6;
    const bx = d.x + ringR * 0.7071, by = d.y - ringR * 0.7071;
    for (const panel of ['left','right']) {
      $(panel).querySelector('.markers').insertAdjacentHTML('beforeend',
        `<g class="found-mark"><circle class="found-halo" cx="${d.x}" cy="${d.y}" r="${ringR}"/><circle class="found" cx="${d.x}" cy="${d.y}" r="${ringR}"/><g class="found-badge"><circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="15"/><path d="M${(bx-6.5).toFixed(1)} ${(by+0.5).toFixed(1)} L${(bx-1.5).toFixed(1)} ${(by+5.5).toFixed(1)} L${(bx+7).toFixed(1)} ${(by-5.5).toFixed(1)}"/></g></g>`);
    }
  } else if (className === 'hint-ring') {
    const ringR = d.r + 6;
    for (const panel of ['left','right']) {
      $(panel).querySelector('.markers').insertAdjacentHTML('beforeend',
        `<g class="hint-ring"><circle class="hint-halo" cx="${d.x}" cy="${d.y}" r="${ringR}"/><circle class="hint-ring-core" cx="${d.x}" cy="${d.y}" r="${ringR}"/></g>`);
    }
  } else {
    for (const panel of ['left','right']) {
      $(panel).querySelector('.markers').insertAdjacentHTML('beforeend',
        `<circle class="${className}" cx="${d.x}" cy="${d.y}" r="${d.r+5}"/>`);
    }
  }
}
function complete() {
  elapsed = time(); paused = true;
  const bonus = Math.max(0, 180 - Math.floor(elapsed - roundStart));
  score += bonus; update(); sound('win',enabled);
  const final = round === 2;
  $('result-kicker').textContent = final ? 'The collection is complete' : `Chapter 0${round+1} complete`;
  $('result-title').textContent = final ? 'A botanist’s eye.' : 'Beautifully observed.';
  $('result-copy').textContent = final ? 'All 24 secrets, brought into the light. Thank you for spending a quiet moment in The Glasshouse.' : 'Every small wonder found. A new light falls across the greenhouse…';
  $('result-stats').textContent = `${format(elapsed)} total time · ${misses} misses · ${score} points (+${bonus} time bonus)`;
  $('continue').textContent = final ? 'Play again →' : 'Next chapter →';
  $('result').showModal();
}
let roundStart = 0;
function click(event) {
  if (paused) return;
  const svg = event.currentTarget.querySelector('svg');
  const matrix = svg.getScreenCTM();
  if (!matrix) return;
  const point = new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
  if (point.x<0 || point.x>560 || point.y<0 || point.y>600) return;
  const d = rounds[round].differences.find(d => Math.hypot(d.x-point.x,d.y-point.y)<=d.r+6);
  if (d && found.has(d.id)) return;
  if (d) {
    found.add(d.id); streak++; score += 100 + Math.min(streak-1,7)*15;
    document.querySelectorAll('.hint-ring').forEach(n=>n.remove());
    mark(d,'found'); sound('hit',enabled);
    $('status').textContent = `${d.label}. ${streak>1?`${streak} in a row!`: 'Lovely find.'}`;
    update();
    if (found.size===8) complete();
  } else {
    misses++; streak=0; score=Math.max(0,score-20); sound('miss',enabled);
    const panel=event.currentTarget;
    panel.classList.remove('shake'); void panel.offsetWidth; panel.classList.add('shake');
    svg.querySelector('.markers').insertAdjacentHTML('beforeend',`<circle class="miss-mark" cx="${point.x}" cy="${point.y}" r="12"/>`);
    setTimeout(()=>panel.querySelectorAll('.miss-mark').forEach(n=>n.remove()),650);
    $('status').textContent = 'Not quite. Take a breath and look again.'; update();
  }
}
function hint() {
  if (!hints || paused) return;
  hints--; streak=0; score=Math.max(0,score-35);
  clearTimeout(hintTimeout); document.querySelectorAll('.hint-ring').forEach(n=>n.remove());
  const d=rounds[round].differences.find(d=>!found.has(d.id));
  if (!d) return;
  mark(d,'hint-ring'); sound('hint',enabled);
  $('status').textContent = 'A little sunlight on a secret… look inside the glowing rings.';
  hintTimeout=setTimeout(()=>document.querySelectorAll('.hint-ring').forEach(n=>n.remove()),3000);
  update();
}
function restart() {
  if (paused) return;
  score=checkpoint.score; misses=checkpoint.misses;
  roundStart=time(); load();
  $('status').textContent='Chapter restarted. Your total clock keeps running.';
}
$('left').addEventListener('click',click); $('right').addEventListener('click',click);
for (const id of ['left','right']) {
  $(id).addEventListener('keydown',event=>{
    const directions = { ArrowLeft: [-1,0], ArrowRight: [1,0], ArrowUp: [0,-1], ArrowDown: [0,1] };
    const direction = directions[event.key];
    if (direction) {
      event.preventDefault();
      const step = event.shiftKey ? 30 : 8;
      cursor.x = Math.max(0,Math.min(560,cursor.x+direction[0]*step));
      cursor.y = Math.max(0,Math.min(600,cursor.y+direction[1]*step));
      document.querySelectorAll('.keyboard-cursor').forEach(n=>{
        n.setAttribute('cx',cursor.x); n.setAttribute('cy',cursor.y);
      });
    } else if ((event.key==='Enter' || event.key===' ') && !event.repeat) {
      event.preventDefault();
      const matrix = $(id).querySelector('svg').getScreenCTM();
      if (!matrix) return;
      const screen = new DOMPoint(cursor.x,cursor.y).matrixTransform(matrix);
      click({currentTarget:$(id),clientX:screen.x,clientY:screen.y});
    }
  });
}
$('hint').addEventListener('click',hint); $('restart').addEventListener('click',restart);
$('sound').addEventListener('click',()=>{
  enabled=!enabled; $('sound').textContent=`Sound ${enabled?'on':'off'}`;
  $('sound').setAttribute('aria-pressed',String(enabled));
});
$('result').addEventListener('cancel',e=>e.preventDefault());
$('continue').addEventListener('click',()=>{
  $('result').close();
  if (round===2) { round=0; score=0; misses=0; elapsed=0; } else round++;
  checkpoint={score,misses}; roundStart=elapsed;
  started=performance.now(); paused=false; load();
});
document.addEventListener('keydown',e=>{
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if(e.key.toLowerCase()==='h') { e.preventDefault(); hint(); }
  if(e.key.toLowerCase()==='r') { e.preventDefault(); restart(); }
});
setInterval(()=>{ if(!paused) $('timer').textContent=format(time()); },250);

// Harmless screenshot staging via ?stage=... (cover, fresh, hint, complete, chapter2, chapter3).
function stageState(name) {
  const key = String(name || '').toLowerCase().replace(/[\s_]+/g,'-');
  const cfg = {
    'fresh': { round: 0, found: [] },
    'cover': { round: 0, found: ['sun','fruit','floor'], elapsed: 38, score: 345 },
    'hint': { round: 0, found: [], hint: true, elapsed: 24, score: 0 },
    'complete': { round: 0, found: rounds[0].differences.map(d=>d.id), complete: true, elapsed: 58, score: 760 },
    'chapter2': { round: 1, found: ['sun','butterfly'], elapsed: 47, score: 215, misses: 1 },
    'chapter3': { round: 2, found: ['hanging','fruit'], elapsed: 63, score: 215 },
  }[key];
  if (!cfg) return false;
  round = cfg.round; misses = cfg.misses || 0; score = cfg.score || 0;
  elapsed = cfg.elapsed || 0; checkpoint = { score, misses }; roundStart = 0;
  started = performance.now(); paused = false;
  load();
  for (const id of cfg.found) {
    const d = rounds[round].differences.find(diff => diff.id === id);
    if (!d) continue;
    found.add(d.id); mark(d, 'found');
  }
  update();
  if (cfg.hint) {
    hint();
    clearTimeout(hintTimeout);
    hintTimeout = setTimeout(()=>document.querySelectorAll('.hint-ring').forEach(n=>n.remove()), 300000);
  }
  if (cfg.complete) {
    elapsed = cfg.elapsed || 0; started = performance.now();
    complete();
  }
  return true;
}
const requestedStage = new URLSearchParams(location.search).get('stage');
if (!requestedStage || !stageState(requestedStage)) load();
