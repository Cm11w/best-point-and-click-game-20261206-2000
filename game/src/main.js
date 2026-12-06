// Bootstrap, mouse and keyboard input, and the game loop.
import { createState, useHint } from './puzzles.js';
import { render, UI, choiceRects } from './render.js';
import { updateHero, walkTo } from './hero.js';
import { hotspotAt, activateHotspot, sceneHotspots } from './hotspots.js';
import { advanceDialog, pickChoice, say } from './dialogue.js';
import { invSlotRect } from './inventory.js';
import { sfx, setMuted, isMuted } from './audio.js';
import { shotMode, applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let S = createState();
S.started = false;
const shot = shotMode();
if (shot) applyShot(S, shot);

let frames = 0;
let last = performance.now();

function reset() {
  S = createState();
  S.started = true;
  say(S, 'Grandpa Wiryo', 'Puspa, the festival opens when the sun clears the hills, and our heirloom kite is torn. Go and look at the tear.');
}

function toGameCoords(ev) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - r.left) * (1280 / r.width),
    y: (ev.clientY - r.top) * (800 / r.height),
  };
}

function inRect(x, y, r) { return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h; }

canvas.addEventListener('mousemove', (ev) => {
  const { x, y } = toGameCoords(ev);
  const h = y < 540 ? hotspotAt(S, x, y) : null;
  S.hoverId = h ? h.id : null;
  S.choiceHover = -1;
  choiceRects(S).forEach((r, i) => { if (inRect(x, y, r)) S.choiceHover = i; });
  const overButton = inRect(x, y, UI.hintBtn) || inRect(x, y, UI.soundBtn) || inRect(x, y, UI.restartBtn);
  canvas.style.cursor = h || overButton || S.choiceHover >= 0 ? 'pointer' : 'default';
});

canvas.addEventListener('click', (ev) => {
  const { x, y } = toGameCoords(ev);
  sfx.click();
  if (!S.started) {
    if (inRect(x, y, { x: 565, y: 300, w: 150, h: 52 })) reset();
    return;
  }
  if (S.flags.launched && inRect(x, y, UI.playAgain)) { reset(); return; }
  if (inRect(x, y, UI.hintBtn)) { useHint(S); return; }
  if (inRect(x, y, UI.soundBtn)) { setMuted(!isMuted()); return; }
  if (inRect(x, y, UI.restartBtn)) { reset(); return; }
  // dialogue choices
  const rects = choiceRects(S);
  for (let i = 0; i < rects.length; i++) {
    if (inRect(x, y, rects[i])) { pickChoice(S, i); return; }
  }
  if (inRect(x, y, UI.dialogBox)) { advanceDialog(S); return; }
  // inventory selection
  if (y >= 664) {
    for (let i = 0; i < S.inventory.length; i++) {
      if (inRect(x, y, invSlotRect(i))) {
        S.selected = S.selected === S.inventory[i] ? null : S.inventory[i];
        return;
      }
    }
    return;
  }
  // scene clicks
  if (y < 540) {
    const h = hotspotAt(S, x, y);
    if (h) { activateHotspot(S, h); return; }
    walkTo(S, x, Math.max(430, y), null);
  }
});

window.addEventListener('keydown', (ev) => {
  if (ev.key === 'Tab') {
    ev.preventDefault();
    const list = sceneHotspots(S);
    if (list.length === 0) return;
    S.focusIdx = (S.focusIdx + 1) % list.length;
    S.hoverId = list[S.focusIdx].id;
  } else if (ev.key === 'Enter' || ev.key === ' ') {
    ev.preventDefault();
    if (!S.started) { reset(); return; }
    if (S.dialog && S.dialog.choices) { pickChoice(S, 0); return; }
    if (S.dialog) { advanceDialog(S); return; }
    const list = sceneHotspots(S);
    if (S.focusIdx >= 0 && list[S.focusIdx]) activateHotspot(S, list[S.focusIdx]);
    else advanceDialog(S);
  } else if (ev.key === 'Escape') {
    S.selected = null;
    S.focusIdx = -1;
  }
});

function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  updateHero(S, dt);
  render(ctx, S, now / 1000, !!shot);
  frames++;
  if (shot && frames === 12) window.__shotReady = true;
  if (frames === 3) window.__gameReady = true;
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// Exposed for automated play testing.
window.__kiteGame = { get state() { return S; }, reset };
