// Inventory strip: canvas drawn item icons with names. Click to select, then click a hotspot to use.
import { sfx } from './audio.js';

export const ITEMS = {
  splint: { name: 'Bamboo Splint' },
  paper: { name: 'Paper Patch' },
  rice: { name: 'Rice Bowl' },
  paste: { name: 'Sticky Rice Paste' },
  kite: { name: 'Heirloom Kite' },
  spool: { name: 'String Spool' },
};

export function give(S, id) {
  if (!S.inventory.includes(id)) S.inventory.push(id);
  sfx.pickup();
}

export function take(S, id) {
  S.inventory = S.inventory.filter((x) => x !== id);
  if (S.selected === id) S.selected = null;
}

export function has(S, id) { return S.inventory.includes(id); }

export function invSlotRect(i) {
  return { x: 30 + i * 150, y: 688, w: 138, h: 92 };
}

export function drawItemIcon(ctx, id, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (id === 'splint') {
    ctx.strokeStyle = '#57a047'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-22, 14); ctx.quadraticCurveTo(0, -6, 22, -16); ctx.stroke();
    ctx.strokeStyle = '#3f7a2e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-8, 4); ctx.lineTo(-4, -2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, -4); ctx.lineTo(12, -10); ctx.stroke();
  } else if (id === 'paper') {
    ctx.fillStyle = '#fdf6e3';
    ctx.fillRect(-18, -16, 36, 32);
    ctx.strokeStyle = '#b0894a'; ctx.lineWidth = 2;
    ctx.strokeRect(-18, -16, 36, 32);
    ctx.strokeStyle = '#c62828';
    ctx.beginPath(); ctx.moveTo(-14, -10); ctx.lineTo(14, 10); ctx.stroke();
  } else if (id === 'rice') {
    ctx.fillStyle = '#8a6238';
    ctx.beginPath(); ctx.ellipse(0, 4, 24, 11, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = '#fff8e6';
    ctx.beginPath(); ctx.ellipse(0, 2, 20, 6, 0, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'paste') {
    ctx.fillStyle = '#6d4c2f';
    ctx.beginPath(); ctx.ellipse(0, 6, 22, 10, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = '#f5e6c8';
    ctx.beginPath(); ctx.ellipse(0, 3, 18, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#b0894a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(18, -14); ctx.stroke();
  } else if (id === 'kite') {
    ctx.fillStyle = '#c62828';
    ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(15, 0); ctx.lineTo(0, 24); ctx.lineTo(-15, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f2b04e';
    ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(15, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 24); ctx.quadraticCurveTo(4, 30, -2, 34); ctx.stroke();
  } else if (id === 'spool') {
    ctx.fillStyle = '#a4713f';
    ctx.fillRect(-8, -16, 16, 32);
    ctx.fillStyle = '#7a4a21';
    ctx.fillRect(-13, -19, 26, 6); ctx.fillRect(-13, 13, 26, 6);
    ctx.strokeStyle = '#e8dcc3'; ctx.lineWidth = 2;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath(); ctx.moveTo(-8, i * 4); ctx.lineTo(8, i * 4); ctx.stroke();
    }
  }
  ctx.restore();
}
