// Painted dawn backgrounds for the three connected scenes.
import { drawGrandpa, drawStarling } from './hero.js';

function sky(ctx, sunX, sunY, warm) {
  const g = ctx.createLinearGradient(0, 0, 0, 540);
  g.addColorStop(0, '#7fb2d9');
  g.addColorStop(0.45, '#f7c8a0');
  g.addColorStop(0.75, '#ffd9a8');
  g.addColorStop(1, '#ffe9c4');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 540);
  // sun with halo
  const halo = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 190);
  halo.addColorStop(0, 'rgba(255,236,170,0.95)');
  halo.addColorStop(0.35, 'rgba(255,205,120,0.45)');
  halo.addColorStop(1, 'rgba(255,205,120,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(sunX - 200, sunY - 200, 400, 400);
  ctx.fillStyle = '#ffdf8e';
  ctx.beginPath(); ctx.arc(sunX, sunY, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath(); ctx.arc(sunX, sunY, 26, 0, Math.PI * 2); ctx.fill();
  // clouds
  ctx.fillStyle = 'rgba(255,244,225,0.85)';
  const clouds = [[180, 70, 60], [420, 46, 46], [760, 82, 70], [1060, 52, 52], [600, 120, 40]];
  for (const [cx, cy, r] of clouds) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 1.7, r * 0.42, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + r * 0.6, cy - r * 0.22, r, r * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // hills
  ctx.fillStyle = warm ? '#7d9b6a' : '#6f8f63';
  ctx.beginPath();
  ctx.moveTo(0, 360);
  ctx.quadraticCurveTo(260, 290, 520, 345);
  ctx.quadraticCurveTo(820, 300, 1280, 350);
  ctx.lineTo(1280, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8fae74';
  ctx.beginPath();
  ctx.moveTo(0, 410);
  ctx.quadraticCurveTo(360, 360, 720, 400);
  ctx.quadraticCurveTo(1020, 370, 1280, 405);
  ctx.lineTo(1280, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
}

function ground(ctx) {
  const g = ctx.createLinearGradient(0, 430, 0, 540);
  g.addColorStop(0, '#a8bf7e');
  g.addColorStop(1, '#7d9b5a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 430, 1280, 110);
  ctx.fillStyle = 'rgba(120,90,40,0.35)';
  ctx.beginPath(); ctx.ellipse(640, 505, 520, 26, 0, 0, Math.PI * 2); ctx.fill();
}

function drawKiteShape(ctx, x, y, s, torn, mending, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.12);
  ctx.scale(s, s);
  // diamond kite body, red and gold heirloom pattern
  ctx.fillStyle = '#c62828';
  ctx.beginPath();
  ctx.moveTo(0, -46); ctx.lineTo(34, 0); ctx.lineTo(0, 58); ctx.lineTo(-34, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f2b04e';
  ctx.beginPath();
  ctx.moveTo(0, -46); ctx.lineTo(34, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, 58); ctx.lineTo(-34, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -46); ctx.lineTo(0, 58); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(34, 0); ctx.stroke();
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
  if (torn) {
    ctx.fillStyle = '#ffe9c4';
    ctx.beginPath();
    ctx.moveTo(8, 10); ctx.lineTo(26, 22); ctx.lineTo(14, 34); ctx.lineTo(4, 22); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5a3a1e'; ctx.lineWidth = 1.6;
    ctx.stroke();
  }
  if (mending) {
    ctx.fillStyle = '#fdf6e3';
    ctx.fillRect(2, 8, 26, 28);
    ctx.strokeStyle = '#b0894a'; ctx.lineWidth = 1.6;
    ctx.strokeRect(2, 8, 26, 28);
    ctx.strokeStyle = '#c62828';
    ctx.beginPath(); ctx.moveTo(4, 12); ctx.lineTo(26, 32); ctx.stroke();
  }
  // tail ribbons
  ctx.strokeStyle = '#f2b04e'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, 58);
  ctx.quadraticCurveTo(8 + Math.sin(t * 2) * 3, 76, -4, 92);
  ctx.stroke();
  ctx.fillStyle = '#2e7d6b';
  ctx.fillRect(-9, 84, 10, 5);
  ctx.restore();
}

export function paintKiteField(ctx, S, t) {
  sky(ctx, 1010, 150, false);
  // village houses on the left
  ctx.fillStyle = '#a4713f';
  ctx.fillRect(40, 330, 150, 105);
  ctx.fillStyle = '#7a4a21';
  ctx.beginPath(); ctx.moveTo(28, 332); ctx.lineTo(115, 288); ctx.lineTo(202, 332); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5a3a1e';
  ctx.fillRect(95, 375, 38, 60);
  ctx.fillStyle = '#ffe9a8';
  ctx.fillRect(58, 355, 26, 24); ctx.fillRect(148, 355, 26, 24);
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(215, 360, 110, 75);
  ctx.fillStyle = '#6d4c2f';
  ctx.beginPath(); ctx.moveTo(205, 362); ctx.lineTo(270, 326); ctx.lineTo(335, 362); ctx.closePath(); ctx.fill();
  // ladder to the rooftop, upper left
  ctx.strokeStyle = '#5a3a1e'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(196, 435); ctx.lineTo(176, 318); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(224, 435); ctx.lineTo(204, 318); ctx.stroke();
  ctx.lineWidth = 3.4;
  for (let i = 0; i < 5; i++) {
    const y = 420 - i * 22;
    ctx.beginPath(); ctx.moveTo(198 - i * 4, y); ctx.lineTo(226 - i * 4, y); ctx.stroke();
  }
  ground(ctx);
  // festival flag pole, limp until the wind wakes
  const flutter = S.flags.windAwakens ? Math.sin(t * 7) * 6 : Math.sin(t * 0.8) * 1;
  ctx.strokeStyle = '#5a3a1e'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(360, 470); ctx.lineTo(360, 300); ctx.stroke();
  ctx.fillStyle = '#2e7d6b';
  ctx.beginPath();
  ctx.moveTo(360, 302);
  ctx.quadraticCurveTo(392, 306 + flutter, 414, 314 + flutter * 1.4);
  ctx.quadraticCurveTo(390, 324 + flutter, 360, 326);
  ctx.closePath(); ctx.fill();
  // paper stack table
  ctx.fillStyle = '#7a4a21';
  ctx.fillRect(268, 428, 96, 10);
  ctx.fillRect(278, 438, 8, 34); ctx.fillRect(346, 438, 8, 34);
  ctx.fillStyle = '#fdf6e3';
  ctx.fillRect(282, 412, 66, 16);
  ctx.fillStyle = '#f2b04e';
  ctx.fillRect(282, 412, 66, 4);
  // bamboo workbench with the heirloom kite
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(440, 432, 230, 12);
  ctx.fillRect(452, 444, 10, 40); ctx.fillRect(648, 444, 10, 40);
  ctx.fillStyle = '#a4713f';
  ctx.fillRect(440, 432, 230, 5);
  if (!S.flags.kiteCarried) {
    drawKiteShape(ctx, 555, 400, 0.95, !S.flags.mended, S.flags.mending, t);
  }
  // tools on the bench
  ctx.strokeStyle = '#5a3a1e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(470, 428); ctx.lineTo(492, 420); ctx.stroke();
  ctx.fillStyle = '#c62828';
  ctx.beginPath(); ctx.arc(636, 426, 6, 0, Math.PI * 2); ctx.fill();
  // rice bowl on a stool near Grandpa
  ctx.fillStyle = '#6d4c2f';
  ctx.fillRect(788, 446, 44, 8);
  ctx.fillRect(796, 454, 7, 26); ctx.fillRect(817, 454, 7, 26);
  if (!S.flags.riceTaken) {
    ctx.fillStyle = '#fdf6e3';
    ctx.beginPath(); ctx.ellipse(810, 440, 20, 8, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = '#fff8e6';
    ctx.beginPath(); ctx.ellipse(810, 438, 17, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.beginPath(); ctx.ellipse(806, 424, 4, 7, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(815, 420, 3, 6, -0.3, 0, Math.PI * 2); ctx.fill();
  }
  // path to the bamboo grove on the right
  ctx.fillStyle = 'rgba(190,150,90,0.55)';
  ctx.beginPath();
  ctx.moveTo(1050, 540); ctx.lineTo(1160, 450); ctx.lineTo(1280, 450); ctx.lineTo(1280, 540); ctx.closePath(); ctx.fill();
  // bamboo silhouettes at the path entrance
  ctx.strokeStyle = '#4e7a3a'; ctx.lineWidth = 7;
  for (const bx of [1196, 1222, 1250]) {
    ctx.beginPath(); ctx.moveTo(bx, 470); ctx.lineTo(bx - 8, 330); ctx.stroke();
  }
  ctx.fillStyle = '#5e8f47';
  for (const [lx, ly] of [[1184, 345], [1212, 330], [1240, 350]]) {
    ctx.beginPath(); ctx.ellipse(lx, ly, 22, 7, -0.5, 0, Math.PI * 2); ctx.fill();
  }
  drawGrandpa(ctx, 720, 492, t);
}

export function paintBambooGrove(ctx, S, t) {
  sky(ctx, 180, 130, false);
  ground(ctx);
  // dense bamboo backdrop
  const stalks = [60, 120, 180, 250, 320, 400, 470, 540, 610, 680, 750, 830, 900, 970, 1050, 1130, 1210];
  stalks.forEach((sx, i) => {
    const green = i % 3 !== 0;
    ctx.strokeStyle = green ? '#5e8f47' : '#7a9b52';
    ctx.lineWidth = 11;
    ctx.beginPath(); ctx.moveTo(sx, 470); ctx.lineTo(sx + (i % 2 ? 8 : -8), 190); ctx.stroke();
    ctx.strokeStyle = 'rgba(40,70,30,0.5)'; ctx.lineWidth = 2;
    for (let y = 240; y < 460; y += 56) {
      ctx.beginPath(); ctx.moveTo(sx - 6, y); ctx.lineTo(sx + 6, y); ctx.stroke();
    }
    ctx.fillStyle = '#6fa353';
    ctx.beginPath(); ctx.ellipse(sx + 16, 215 + (i % 4) * 14, 26, 8, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(sx - 14, 245 + (i % 3) * 16, 22, 7, 0.5, 0, Math.PI * 2); ctx.fill();
  });
  // dry clump on the left, pale and brittle
  ctx.strokeStyle = '#c2a15c'; ctx.lineWidth = 8;
  for (const dx of [150, 172, 194]) {
    ctx.beginPath(); ctx.moveTo(dx, 478); ctx.lineTo(dx - 10, 340); ctx.stroke();
  }
  ctx.fillStyle = '#d9bc7a';
  ctx.beginPath(); ctx.ellipse(160, 350, 24, 7, -0.4, 0, Math.PI * 2); ctx.fill();
  // green clump on the right, flexible shoots
  ctx.strokeStyle = '#3f7a2e'; ctx.lineWidth = 9;
  for (const dx of [930, 956, 982]) {
    ctx.beginPath();
    ctx.moveTo(dx, 480);
    ctx.quadraticCurveTo(dx + 6, 400, dx + 22, 330);
    ctx.stroke();
  }
  ctx.fillStyle = '#57a047';
  ctx.beginPath(); ctx.ellipse(985, 338, 28, 9, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(950, 360, 24, 8, 0.4, 0, Math.PI * 2); ctx.fill();
  if (!S.flags.hasSplint) {
    ctx.strokeStyle = '#8fd07a'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(956, 480); ctx.quadraticCurveTo(964, 420, 980, 380); ctx.stroke();
  }
  // small well with bucket
  ctx.fillStyle = '#8d8577';
  ctx.beginPath(); ctx.ellipse(620, 470, 52, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(574, 440, 92, 30);
  ctx.fillStyle = '#5d574c';
  ctx.beginPath(); ctx.ellipse(620, 442, 44, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7fb2d9';
  ctx.beginPath(); ctx.ellipse(620, 443, 36, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5a3a1e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(578, 440); ctx.lineTo(578, 392); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(662, 440); ctx.lineTo(662, 392); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(574, 394); ctx.lineTo(666, 394); ctx.stroke();
  ctx.fillStyle = '#7a4a21';
  ctx.fillRect(606, 408, 28, 22);
  ctx.strokeStyle = '#3a2a18'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(620, 394); ctx.lineTo(620, 408); ctx.stroke();
  // branch with the starling, upper right
  ctx.strokeStyle = '#5a3a1e'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(1040, 250); ctx.quadraticCurveTo(1120, 225, 1200, 238); ctx.stroke();
  drawStarling(ctx, 1130, 222, t, S.flags.heardBird);
  // path back on the left
  ctx.fillStyle = 'rgba(190,150,90,0.55)';
  ctx.beginPath();
  ctx.moveTo(0, 540); ctx.lineTo(0, 455); ctx.lineTo(120, 455); ctx.lineTo(230, 540); ctx.closePath(); ctx.fill();
}

export function paintRooftop(ctx, S, t) {
  sky(ctx, 640, 190, true);
  // distant roofs
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(60, 380, 220, 60);
  ctx.beginPath(); ctx.moveTo(45, 382); ctx.lineTo(170, 335); ctx.lineTo(295, 382); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a4713f';
  ctx.fillRect(980, 375, 240, 65);
  ctx.beginPath(); ctx.moveTo(965, 377); ctx.lineTo(1100, 328); ctx.lineTo(1235, 377); ctx.closePath(); ctx.fill();
  // neighbor chimney with cooking smoke, straight while calm, bent when wind wakes
  ctx.fillStyle = '#6d4c2f';
  ctx.fillRect(1068, 300, 34, 55);
  const bend = S.flags.windAwakens ? 46 : 0;
  ctx.fillStyle = 'rgba(240,240,240,0.75)';
  for (let i = 0; i < 4; i++) {
    const yy = 292 - i * 26 - Math.sin(t * 1.4 + i) * 2;
    const xx = 1085 + bend * (i / 3) + Math.sin(t + i * 1.3) * 3;
    ctx.beginPath(); ctx.ellipse(xx, yy, 13 + i * 4, 9 + i * 2, 0, 0, Math.PI * 2); ctx.fill();
  }
  // our roof, wide terracotta tiles
  const rg = ctx.createLinearGradient(0, 420, 0, 540);
  rg.addColorStop(0, '#b0653a');
  rg.addColorStop(1, '#8a4a28');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.lineTo(640, 408); ctx.lineTo(1280, 470); ctx.lineTo(1280, 540); ctx.lineTo(0, 540); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,40,15,0.45)'; ctx.lineWidth = 3;
  for (let i = 0; i < 9; i++) {
    const y = 448 + i * 12;
    ctx.beginPath(); ctx.moveTo(0, y + 14); ctx.lineTo(1280, y + 14); ctx.stroke();
  }
  for (let x = 40; x < 1280; x += 64) {
    ctx.beginPath(); ctx.moveTo(x, 438); ctx.lineTo(x - 10, 540); ctx.stroke();
  }
  ctx.fillStyle = '#7a3f1e';
  ctx.fillRect(300, 402, 680, 12);
  // launch mat at the ridge
  ctx.fillStyle = '#e8dcc3';
  ctx.beginPath(); ctx.ellipse(640, 470, 90, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#b0894a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(640, 470, 90, 16, 0, 0, Math.PI * 2); ctx.stroke();
  // wind flag on the ridge
  const flutter = S.flags.windAwakens ? Math.sin(t * 8) * 7 : Math.sin(t * 0.8) * 1;
  ctx.strokeStyle = '#5a3a1e'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(820, 452); ctx.lineTo(820, 310); ctx.stroke();
  ctx.fillStyle = '#c62828';
  ctx.beginPath();
  ctx.moveTo(820, 312);
  ctx.quadraticCurveTo(856, 316 + flutter, 882, 326 + flutter * 1.5);
  ctx.quadraticCurveTo(854, 338 + flutter, 820, 340);
  ctx.closePath(); ctx.fill();
  // ladder down on the left
  ctx.strokeStyle = '#5a3a1e'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(120, 520); ctx.lineTo(140, 420); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(152, 520); ctx.lineTo(172, 420); ctx.stroke();
  ctx.lineWidth = 3.4;
  for (let i = 0; i < 4; i++) {
    const y = 505 - i * 22;
    ctx.beginPath(); ctx.moveTo(124 + i * 4, y); ctx.lineTo(156 + i * 4, y); ctx.stroke();
  }
  // the flying kite after launch
  if (S.flags.launched) {
    const kx = 880 + Math.sin(t * 0.7) * 14;
    const ky = 150 + Math.cos(t * 0.9) * 10;
    ctx.strokeStyle = 'rgba(60,40,20,0.7)'; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(S.hero.x + 14, S.hero.y - 42);
    ctx.quadraticCurveTo(760, 330, kx, ky + 40);
    ctx.stroke();
    drawKiteShape(ctx, kx, ky, 1.15, false, false, t);
  }
}

export const PAINTERS = { field: paintKiteField, grove: paintBambooGrove, rooftop: paintRooftop };
