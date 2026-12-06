// Hotspot definitions for the three scenes, with hover labels and keyboard focus.
import * as P from './puzzles.js';
import { grandpaTalk } from './dialogue.js';
import { say } from './dialogue.js';
import { walkTo } from './hero.js';

function goScene(S, scene, x, y) {
  S.scene = scene;
  S.hero.x = x; S.hero.y = y; S.hero.tx = x; S.hero.ty = y;
  S.focusIdx = -1;
  S.hoverId = null;
}

export const HOTSPOTS = [
  // ---- Kite Field at Dawn ----
  { id: 'kite', scene: 'field', label: 'Torn Heirloom Kite', x: 500, y: 345, w: 115, h: 115, walkX: 520, walkY: 482,
    visible: (S) => !S.flags.kiteCarried,
    labelText: (S) => (S.flags.mended ? 'Heirloom Kite' : 'Torn Heirloom Kite'),
    act: (S) => P.actExamineKite(S) },
  { id: 'bench', scene: 'field', label: 'Bamboo Workbench', x: 440, y: 425, w: 230, h: 55, walkX: 560, walkY: 492,
    act: (S) => P.actWorkbench(S),
    useItem: (S, item) => P.actUseOnWorkbench(S, item) },
  { id: 'grandpa', scene: 'field', label: 'Grandpa Wiryo', x: 690, y: 398, w: 62, h: 98, walkX: 660, walkY: 492,
    act: (S) => grandpaTalk(S, P),
    useItem: (S) => { grandpaTalk(S, P); return true; } },
  { id: 'paper', scene: 'field', label: 'Paper Stack', x: 275, y: 405, w: 85, h: 40, walkX: 315, walkY: 490,
    act: (S) => P.actPaperStack(S) },
  { id: 'rice', scene: 'field', label: 'Rice Bowl', x: 782, y: 425, w: 58, h: 35, walkX: 770, walkY: 492,
    visible: (S) => !S.flags.riceTaken,
    act: (S) => P.actRiceBowl(S) },
  { id: 'flag', scene: 'field', label: 'Festival Flag', x: 352, y: 295, w: 72, h: 45, walkX: 375, walkY: 488,
    act: (S) => P.actFlag(S) },
  { id: 'ladder', scene: 'field', label: 'Ladder to Rooftop', x: 168, y: 310, w: 66, h: 130, walkX: 230, walkY: 488,
    act: (S) => { goScene(S, 'rooftop', 210, 492); say(S, 'Puspa', 'Up the ladder to the rooftop ridge.'); } },
  { id: 'pathGrove', scene: 'field', label: 'Path to Bamboo Grove', x: 1140, y: 320, w: 140, h: 160, walkX: 1140, walkY: 490,
    act: (S) => { goScene(S, 'grove', 160, 490); say(S, 'Puspa', 'Into the bamboo grove, where the green shoots grow.'); } },
  // ---- Bamboo Grove ----
  { id: 'dry', scene: 'grove', label: 'Dry Bamboo Clump', x: 128, y: 330, w: 95, h: 150, walkX: 220, walkY: 492,
    act: (S) => P.actDryBamboo(S) },
  { id: 'green', scene: 'grove', label: 'Green Bamboo Clump', x: 915, y: 320, w: 100, h: 165, walkX: 905, walkY: 492,
    act: (S) => P.actGreenBamboo(S) },
  { id: 'well', scene: 'grove', label: 'Small Well', x: 568, y: 390, w: 110, h: 95, walkX: 620, walkY: 500,
    act: (S) => P.actWell(S) },
  { id: 'bird', scene: 'grove', label: 'Starling Bird', x: 1095, y: 195, w: 85, h: 60, walkX: 1085, walkY: 492,
    act: (S) => P.actBird(S) },
  { id: 'pathField', scene: 'grove', label: 'Path Back to Field', x: 0, y: 440, w: 130, h: 100, walkX: 90, walkY: 495,
    act: (S) => { goScene(S, 'field', 1120, 490); say(S, 'Puspa', 'Back to the kite field.'); } },
  // ---- Rooftop ----
  { id: 'launch', scene: 'rooftop', label: 'Kite Launch Point', x: 545, y: 440, w: 190, h: 55, walkX: 640, walkY: 498,
    act: (S) => P.actLaunch(S),
    useItem: (S, item) => { if (item === 'kite') { P.actLaunch(S); return true; } return false; } },
  { id: 'windflag', scene: 'rooftop', label: 'Wind Flag', x: 812, y: 302, w: 80, h: 48, walkX: 800, walkY: 495,
    act: (S) => P.actFlag(S) },
  { id: 'smoke', scene: 'rooftop', label: 'Neighbor Chimney Smoke', x: 1055, y: 230, w: 90, h: 130, walkX: 1010, walkY: 495,
    act: (S) => P.actSmoke(S) },
  { id: 'ladderDown', scene: 'rooftop', label: 'Ladder Down', x: 105, y: 415, w: 80, h: 110, walkX: 200, walkY: 495,
    act: (S) => { goScene(S, 'field', 250, 490); say(S, 'Puspa', 'Down the ladder to the field.'); } },
];

export function sceneHotspots(S) {
  return HOTSPOTS.filter((h) => h.scene === S.scene && (!h.visible || h.visible(S)));
}

export function hotspotAt(S, mx, my) {
  const list = sceneHotspots(S);
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (mx >= h.x && mx <= h.x + h.w && my >= h.y && my <= h.y + h.h) return h;
  }
  return null;
}

export function activateHotspot(S, h) {
  if (!h) return;
  walkTo(S, h.walkX, h.walkY, () => {
    if (S.selected && h.useItem) {
      const used = h.useItem(S, S.selected);
      if (used) { S.selected = null; return; }
    }
    if (S.selected && !h.useItem) {
      say(S, 'Puspa', 'That does not belong there. I will think again.');
      S.selected = null;
      return;
    }
    h.act(S);
  });
}

export function drawHotspotMarks(ctx, S, t, shotMode) {
  const list = sceneHotspots(S);
  list.forEach((h, i) => {
    const active = S.hoverId === h.id || S.focusIdx === i;
    if (active) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,214,90,0.95)';
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.lineDashOffset = -t * 24;
      roundRect(ctx, h.x, h.y, h.w, h.h, 12);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(255,244,200,0.55)';
      ctx.lineWidth = 1.6;
      roundRect(ctx, h.x - 4, h.y - 4, h.w + 8, h.h + 8, 14);
      ctx.stroke();
      ctx.restore();
    }
    if (active || shotMode) {
      const text = h.labelText ? h.labelText(S) : h.label;
      ctx.save();
      ctx.font = 'bold 17px Georgia, serif';
      const tw = ctx.measureText(text).width;
      const lx = Math.max(8, Math.min(1280 - tw - 28, h.x + h.w / 2 - tw / 2 - 10));
      const ly = Math.max(52, h.y - 34);
      ctx.fillStyle = active ? 'rgba(90,45,10,0.92)' : 'rgba(60,35,15,0.85)';
      roundRect(ctx, lx, ly, tw + 20, 26, 13);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,214,90,0.8)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = '#fff6dd';
      ctx.fillText(text, lx + 10, ly + 18);
      ctx.restore();
    }
  });
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}
