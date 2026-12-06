// Puspa, the heroine with the red scarf, plus Grandpa Wiryo and the starling.

export function makeHero() {
  return { x: 520, y: 478, tx: 520, ty: 478, walking: false, face: 1, phase: 0, pending: null };
}

export function walkTo(S, x, y, onArrive) {
  S.hero.tx = Math.max(40, Math.min(1240, x));
  S.hero.ty = Math.max(420, Math.min(515, y));
  S.hero.walking = true;
  S.hero.pending = onArrive || null;
}

export function updateHero(S, dt) {
  const h = S.hero;
  if (!h.walking) return;
  const dx = h.tx - h.x;
  const dy = h.ty - h.y;
  const dist = Math.hypot(dx, dy);
  const speed = 340; // pixels per second, brisk so play stays snappy
  if (dist < 6) {
    h.x = h.tx; h.y = h.ty; h.walking = false;
    const p = h.pending; h.pending = null;
    if (p) p();
    return;
  }
  const step = Math.min(dist, speed * dt);
  h.x += (dx / dist) * step;
  h.y += (dy / dist) * step;
  h.face = dx >= 0 ? 1 : -1;
  h.phase += dt * 11;
}

export function drawPuspa(ctx, h, t) {
  const { x, y } = h;
  const bob = h.walking ? Math.abs(Math.sin(h.phase)) * 3 : Math.sin(t * 1.6) * 1.2;
  const legSwing = h.walking ? Math.sin(h.phase) * 9 : 0;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(h.face * 1.32, 1.32);
  // shadow
  ctx.fillStyle = 'rgba(60,30,10,0.25)';
  ctx.beginPath(); ctx.ellipse(0, 4 + bob, 20, 5, 0, 0, Math.PI * 2); ctx.fill();
  // legs
  ctx.strokeStyle = '#5a3a2a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(legSwing, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(-legSwing, 0); ctx.stroke();
  // dress
  ctx.fillStyle = '#2e7d6b';
  ctx.beginPath();
  ctx.moveTo(-13, -24); ctx.lineTo(13, -24); ctx.lineTo(8, -58); ctx.lineTo(-8, -58); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f2b04e';
  ctx.fillRect(-9, -40, 18, 5);
  // arms
  ctx.strokeStyle = '#8a5a3b'; ctx.lineWidth = 4.5;
  const armSwing = h.walking ? Math.sin(h.phase) * 6 : 2;
  ctx.beginPath(); ctx.moveTo(6, -54); ctx.lineTo(13, -38 + armSwing * 0.4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-6, -54); ctx.lineTo(-12, -38 - armSwing * 0.4); ctx.stroke();
  // head and hair bun
  ctx.fillStyle = '#a06a42';
  ctx.beginPath(); ctx.arc(1, -70, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#241612';
  ctx.beginPath(); ctx.arc(-1, -78, 10, Math.PI, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-8, -82, 5, 0, Math.PI * 2); ctx.fill();
  // face
  ctx.fillStyle = '#241612';
  ctx.beginPath(); ctx.arc(5, -70, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#6b3a22'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(4, -66, 3.4, 0.3, 1.6); ctx.stroke();
  // red scarf, fluttering
  const fl = Math.sin(t * 4 + h.phase) * 3;
  ctx.fillStyle = '#c62828';
  ctx.fillRect(-9, -62, 19, 6);
  ctx.beginPath();
  ctx.moveTo(-9, -60);
  ctx.quadraticCurveTo(-24, -56 + fl, -30, -46 + fl * 1.6);
  ctx.quadraticCurveTo(-20, -44 + fl, -9, -54);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function drawGrandpa(ctx, x, y, t) {
  const sway = Math.sin(t * 1.1) * 1.4;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1.32, 1.32);
  ctx.fillStyle = 'rgba(60,30,10,0.25)';
  ctx.beginPath(); ctx.ellipse(0, 4, 20, 5, 0, 0, Math.PI * 2); ctx.fill();
  // legs and sarong
  ctx.fillStyle = '#6d4c2f';
  ctx.fillRect(-11, -30, 22, 30);
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(-11, -30, 22, 6);
  // vest
  ctx.fillStyle = '#7a4a21';
  ctx.beginPath();
  ctx.moveTo(-11, -30); ctx.lineTo(11, -30); ctx.lineTo(9, -62); ctx.lineTo(-9, -62); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8dcc3';
  ctx.fillRect(-4, -62, 8, 30);
  // arms, one holding a cane
  ctx.strokeStyle = '#8a5a3b'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(8, -58); ctx.lineTo(16, -40 + sway); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-8, -58); ctx.lineTo(-13, -42); ctx.stroke();
  ctx.strokeStyle = '#5a3a1e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(17, -42 + sway); ctx.lineTo(19, 0); ctx.stroke();
  // head, white hair and beard
  ctx.fillStyle = '#a06a42';
  ctx.beginPath(); ctx.arc(0, -74, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f3ede0';
  ctx.beginPath(); ctx.arc(0, -80, 10, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-6, -68); ctx.quadraticCurveTo(0, -56, 6, -68); ctx.quadraticCurveTo(0, -63, -6, -68); ctx.fill();
  ctx.fillStyle = '#241612';
  ctx.beginPath(); ctx.arc(-4, -74, 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(4, -74, 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawStarling(ctx, x, y, t, singing) {
  const hop = singing ? Math.abs(Math.sin(t * 6)) * 3 : Math.sin(t * 2) * 1;
  ctx.save();
  ctx.translate(x, y - hop);
  ctx.fillStyle = '#263238';
  ctx.beginPath(); ctx.ellipse(0, 0, 13, 9, -0.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(10, -7, 6.5, 0, Math.PI * 2); ctx.fill();
  // tail
  ctx.beginPath(); ctx.moveTo(-11, 2); ctx.lineTo(-22, 8); ctx.lineTo(-12, 7); ctx.closePath(); ctx.fill();
  // wing sheen
  ctx.fillStyle = '#3d6b5e';
  ctx.beginPath(); ctx.ellipse(-2, -1, 8, 4.5, -0.4, 0, Math.PI * 2); ctx.fill();
  // beak
  ctx.fillStyle = '#f2b04e';
  ctx.beginPath();
  ctx.moveTo(16, -8); ctx.lineTo(23, -6); ctx.lineTo(16, -4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(11, -8, 1.6, 0, Math.PI * 2); ctx.fill();
  if (singing) {
    ctx.fillStyle = '#263238';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('♪', 22, -16 - Math.sin(t * 3) * 2);
    ctx.fillText('♪', 32, -24 - Math.cos(t * 3) * 2);
  }
  ctx.restore();
}
