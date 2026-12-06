// Render loop drawing: scene, hero, hotspot marks, chips, dialogue bar, inventory, buttons, ending.
import { PAINTERS } from './scenes.js';
import { drawPuspa } from './hero.js';
import { drawHotspotMarks, roundRect } from './hotspots.js';
import { ITEMS, invSlotRect, drawItemIcon } from './inventory.js';
import { goalText, endStats } from './puzzles.js';
import { isMuted } from './audio.js';

export const UI = {
  hintBtn: { x: 1018, y: 556, w: 78, h: 34 },
  soundBtn: { x: 1104, y: 556, w: 78, h: 34 },
  restartBtn: { x: 1190, y: 556, w: 78, h: 34 },
  dialogBox: { x: 16, y: 552, w: 980, h: 104 },
  playAgain: { x: 540, y: 330, w: 200, h: 46 },
};

function chip(ctx, x, y, text, alignRight) {
  ctx.save();
  ctx.font = 'bold 18px Georgia, serif';
  const tw = ctx.measureText(text).width;
  const w = tw + 26;
  const cx = alignRight ? x - w : x;
  ctx.fillStyle = 'rgba(70,38,14,0.88)';
  roundRect(ctx, cx, y, w, 34, 17);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,214,90,0.85)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = '#fff6dd';
  ctx.fillText(text, cx + 13, y + 23);
  ctx.restore();
}

function wrapText(ctx, text, maxW) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

export function choiceRects(S) {
  if (!S.dialog || !S.dialog.choices) return [];
  return S.dialog.choices.map((c, i) => ({ x: 36, y: 596 + i * 30, w: 920, h: 26, text: c.text }));
}

function drawDialog(ctx, S) {
  const b = UI.dialogBox;
  ctx.save();
  ctx.fillStyle = 'rgba(58,32,12,0.94)';
  roundRect(ctx, b.x, b.y, b.w, b.h, 14);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,214,90,0.9)';
  ctx.lineWidth = 2;
  ctx.stroke();
  const d = S.dialog;
  if (!d) {
    ctx.fillStyle = '#e8d9b8';
    ctx.font = 'italic 18px Georgia, serif';
    ctx.fillText('Click a glowing place to walk there. Click an item, then a place, to use it.', b.x + 20, b.y + 58);
    ctx.restore();
    return;
  }
  ctx.fillStyle = '#ffd65a';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText(d.speaker, b.x + 20, b.y + 28);
  ctx.fillStyle = '#fff6dd';
  ctx.font = '19px Georgia, serif';
  const lines = wrapText(ctx, d.lines[d.idx], b.w - 44);
  lines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, b.x + 20, b.y + 56 + i * 24));
  if (d.choices) {
    const rects = choiceRects(S);
    rects.forEach((r, i) => {
      ctx.fillStyle = S.choiceHover === i ? 'rgba(255,214,90,0.32)' : 'rgba(255,246,221,0.14)';
      roundRect(ctx, r.x, r.y, Math.min(r.w, ctx.measureText(r.text).width + 34), r.h, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,214,90,0.75)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = '#fff6dd';
      ctx.font = 'bold 16px Georgia, serif';
      ctx.fillText('> ' + r.text, r.x + 10, r.y + 18);
    });
  } else if (d.idx < d.lines.length - 1) {
    ctx.fillStyle = '#ffd65a';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('Click to continue', b.x + b.w - 150, b.y + b.h - 12);
  }
  ctx.restore();
}

function drawInventory(ctx, S) {
  ctx.save();
  ctx.fillStyle = '#3a2410';
  ctx.fillRect(0, 664, 1280, 136);
  ctx.fillStyle = 'rgba(255,214,90,0.25)';
  ctx.fillRect(0, 664, 1280, 3);
  ctx.fillStyle = '#ffd65a';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('INVENTORY', 30, 682);
  if (S.inventory.length === 0) {
    ctx.fillStyle = '#cbb98f';
    ctx.font = 'italic 17px Georgia, serif';
    ctx.fillText('Empty. Gather what the repair needs.', 160, 682);
  }
  S.inventory.forEach((id, i) => {
    const r = invSlotRect(i);
    const sel = S.selected === id;
    ctx.fillStyle = sel ? 'rgba(255,214,90,0.30)' : 'rgba(255,246,221,0.10)';
    roundRect(ctx, r.x, r.y, r.w, r.h, 12);
    ctx.fill();
    ctx.strokeStyle = sel ? '#ffd65a' : 'rgba(255,214,90,0.45)';
    ctx.lineWidth = sel ? 3 : 1.5;
    ctx.stroke();
    drawItemIcon(ctx, id, r.x + r.w / 2, r.y + 36, 1);
    ctx.fillStyle = '#fff6dd';
    ctx.font = 'bold 14px Georgia, serif';
    const name = ITEMS[id].name;
    const tw = ctx.measureText(name).width;
    ctx.fillText(name, r.x + (r.w - tw) / 2, r.y + 80);
  });
  ctx.restore();
}

function drawButtons(ctx, S) {
  const defs = [
    { r: UI.hintBtn, label: 'Hint ' + S.hintsUsed },
    { r: UI.soundBtn, label: isMuted() ? 'Muted' : 'Sound' },
    { r: UI.restartBtn, label: 'Restart' },
  ];
  ctx.save();
  for (const { r, label } of defs) {
    ctx.fillStyle = 'rgba(70,38,14,0.92)';
    roundRect(ctx, r.x, r.y, r.w, r.h, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,214,90,0.85)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#fff6dd';
    ctx.font = 'bold 15px Georgia, serif';
    const tw = ctx.measureText(label).width;
    ctx.fillText(label, r.x + (r.w - tw) / 2, r.y + 22);
  }
  ctx.restore();
}

function drawEndPanel(ctx, S) {
  const st = endStats(S);
  ctx.save();
  ctx.fillStyle = 'rgba(58,32,12,0.93)';
  roundRect(ctx, 340, 185, 600, 205, 18);
  ctx.fill();
  ctx.strokeStyle = '#ffd65a';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = '#ffd65a';
  ctx.font = 'bold 25px Georgia, serif';
  const h = st.headline;
  ctx.fillText(h, 640 - ctx.measureText(h).width / 2, 227);
  ctx.fillStyle = '#fff6dd';
  ctx.font = '19px Georgia, serif';
  const lines = [
    'Dawn minutes to spare: ' + st.dawnLeft,
    'Hints used: ' + st.hints,
    st.manner,
  ];
  lines.forEach((ln, i) => ctx.fillText(ln, 640 - ctx.measureText(ln).width / 2, 261 + i * 26));
  const r = UI.playAgain;
  ctx.fillStyle = '#c62828';
  roundRect(ctx, r.x, r.y, r.w, r.h, 12);
  ctx.fill();
  ctx.strokeStyle = '#ffd65a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px Georgia, serif';
  const label = 'Play Again';
  ctx.fillText(label, 640 - ctx.measureText(label).width / 2, r.y + 30);
  ctx.restore();
}

export function render(ctx, S, t, shotMode) {
  PAINTERS[S.scene](ctx, S, t);
  drawPuspa(ctx, S.hero, t);
  drawHotspotMarks(ctx, S, t, shotMode);
  chip(ctx, 16, 14, 'The Paper Kite at Dawn', false);
  chip(ctx, 1264, 14, goalText(S), true);
  // scene name, small
  const names = { field: 'Kite Field at Dawn', grove: 'Bamboo Grove', rooftop: 'Rooftop' };
  chip(ctx, 16, 56, names[S.scene], false);
  drawDialog(ctx, S);
  drawButtons(ctx, S);
  drawInventory(ctx, S);
  if (S.flags.launched) drawEndPanel(ctx, S);
  if (S.started === false && !shotMode) {
    ctx.save();
    ctx.fillStyle = 'rgba(40,20,5,0.55)';
    ctx.fillRect(0, 0, 1280, 540);
    ctx.fillStyle = '#fff6dd';
    ctx.font = 'bold 44px Georgia, serif';
    const title = 'The Paper Kite at Dawn';
    ctx.fillText(title, 640 - ctx.measureText(title).width / 2, 230);
    ctx.font = '20px Georgia, serif';
    const sub = 'Mend the heirloom kite and fly it before the sun clears the hills.';
    ctx.fillText(sub, 640 - ctx.measureText(sub).width / 2, 268);
    ctx.fillStyle = '#c62828';
    roundRect(ctx, 565, 300, 150, 52, 12);
    ctx.fill();
    ctx.strokeStyle = '#ffd65a'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px Georgia, serif';
    ctx.fillText('Start', 640 - ctx.measureText('Start').width / 2, 334);
    ctx.restore();
  }
}
