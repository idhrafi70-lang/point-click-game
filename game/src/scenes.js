// The three painted backgrounds, one function each, plus the small props that live on
// them. Everything is drawn with canvas shapes and gradients: no image files, so the
// game loads nothing over the network and looks the same offline.
import { FIELD, PALETTE as P } from './config.js';

function sky(ctx, lit) {
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  g.addColorStop(0, P.skyTop);
  g.addColorStop(0.55, P.skyMid);
  g.addColorStop(1, P.skyLow);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, FIELD.width, 430);
  // Stars, fading out toward the horizon glow.
  ctx.fillStyle = 'rgba(255,255,240,0.85)';
  const stars = [[80, 60], [210, 110], [350, 45], [520, 90], [700, 50], [880, 95], [1020, 55], [1180, 120], [150, 180], [460, 150], [760, 140], [1080, 180], [40, 260], [1240, 240]];
  for (const [x, y] of stars) {
    ctx.globalAlpha = 0.35 + ((x * 7 + y * 13) % 10) / 16;
    ctx.fillRect(x, y, 2.5, 2.5);
  }
  ctx.globalAlpha = 1;
  // Low clouds catching the last light.
  ctx.fillStyle = 'rgba(201,111,63,0.28)';
  for (const [x, y, w] of [[180, 210, 260], [700, 180, 320], [1020, 230, 240]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2, 18, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  void lit;
}

function sea(ctx, t, lit) {
  const g = ctx.createLinearGradient(0, 380, 0, FIELD.height);
  g.addColorStop(0, P.sea);
  g.addColorStop(1, P.seaDark);
  ctx.fillStyle = g;
  ctx.fillRect(0, 380, FIELD.width, FIELD.height - 380);
  // The lamp's beam on the water once it burns.
  if (lit) {
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = P.lampGlow;
    ctx.beginPath();
    ctx.moveTo(1060, 420);
    ctx.lineTo(560, 720);
    ctx.lineTo(760, 720);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // Wave lines drifting with time.
  ctx.strokeStyle = 'rgba(180,210,235,0.35)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row += 1) {
    const y = 420 + row * 55;
    ctx.beginPath();
    for (let x = 0; x <= FIELD.width; x += 16) {
      const yy = y + Math.sin(x / 90 + t * 1.4 + row * 2) * 5;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
}

function ship(ctx, t, lit) {
  // The Meridian, far out, sails set, running for the light.
  const x = 640 + Math.sin(t * 0.25) * 6;
  const y = 400 + Math.sin(t * 0.8) * 2;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#1a1a22';
  ctx.beginPath();
  ctx.moveTo(-58, 0);
  ctx.lineTo(58, 0);
  ctx.lineTo(44, 16);
  ctx.lineTo(-44, 16);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#1a1a22';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -52);
  ctx.stroke();
  ctx.fillStyle = lit ? '#f4eedd' : '#d8cbb2';
  ctx.beginPath();
  ctx.moveTo(0, -50);
  ctx.lineTo(34, -12);
  ctx.lineTo(0, -12);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-2, -46);
  ctx.lineTo(-30, -12);
  ctx.lineTo(-2, -12);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function cliffGround(ctx) {
  ctx.fillStyle = P.rockDark;
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.lineTo(0, FIELD.height);
  ctx.lineTo(FIELD.width, FIELD.height);
  ctx.lineTo(FIELD.width, 580);
  ctx.lineTo(900, 560);
  ctx.lineTo(700, 600);
  ctx.lineTo(420, 565);
  ctx.lineTo(180, 595);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = P.grass;
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.lineTo(180, 595);
  ctx.lineTo(420, 565);
  ctx.lineTo(700, 600);
  ctx.lineTo(900, 560);
  ctx.lineTo(FIELD.width, 580);
  ctx.lineTo(FIELD.width, 566);
  ctx.lineTo(900, 548);
  ctx.lineTo(700, 588);
  ctx.lineTo(420, 553);
  ctx.lineTo(180, 583);
  ctx.lineTo(0, 548);
  ctx.closePath();
  ctx.fill();
}

function lighthouse(ctx, t, lit) {
  const x = 1085;
  // Tower: red and white bands, gallery and lamp house on top.
  ctx.fillStyle = P.lighthouseWhite;
  ctx.beginPath();
  ctx.moveTo(x - 62, 560);
  ctx.lineTo(x - 38, 250);
  ctx.lineTo(x + 38, 250);
  ctx.lineTo(x + 62, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = P.lighthouseRed;
  for (const [y0, y1, w0, w1] of [[470, 520, 57, 60], [360, 410, 48, 52], [262, 300, 40, 44]]) {
    ctx.beginPath();
    ctx.moveTo(x - w0, y0);
    ctx.lineTo(x + w0, y0);
    ctx.lineTo(x + w1, y1);
    ctx.lineTo(x - w1, y1);
    ctx.closePath();
    ctx.fill();
  }
  // Gallery railing.
  ctx.fillStyle = '#20242e';
  ctx.fillRect(x - 52, 232, 104, 20);
  ctx.fillStyle = '#20242e';
  for (let i = -4; i <= 4; i += 1) ctx.fillRect(x + i * 11 - 1, 210, 2, 22);
  // Lamp house.
  ctx.fillStyle = '#20242e';
  ctx.fillRect(x - 34, 168, 68, 44);
  if (lit) {
    const glow = ctx.createRadialGradient(x, 190, 4, x, 190, 150);
    glow.addColorStop(0, 'rgba(255,215,106,0.9)');
    glow.addColorStop(1, 'rgba(255,215,106,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 160, 40, 320, 300);
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.arc(x, 190, 16, 0, Math.PI * 2);
    ctx.fill();
    // Sweeping beam.
    const ang = -0.5 + Math.sin(t * 0.7) * 0.45;
    ctx.save();
    ctx.translate(x, 190);
    ctx.rotate(ang);
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = P.lampGlow;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(-420, -70);
    ctx.lineTo(-420, 70);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  } else {
    ctx.fillStyle = '#3a3f4a';
    ctx.beginPath();
    ctx.arc(x, 190, 12, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = P.lighthouseRed;
  ctx.beginPath();
  ctx.moveTo(x - 40, 168);
  ctx.lineTo(x, 138);
  ctx.lineTo(x + 40, 168);
  ctx.closePath();
  ctx.fill();
  // Door.
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath();
  ctx.moveTo(x - 24, 560);
  ctx.lineTo(x - 24, 500);
  ctx.quadraticCurveTo(x, 478, x + 24, 500);
  ctx.lineTo(x + 24, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = P.accent;
  ctx.beginPath();
  ctx.arc(x + 14, 532, 3, 0, Math.PI * 2);
  ctx.fill();
}

function cottage(ctx) {
  const x = 130;
  ctx.fillStyle = P.cottageWall;
  ctx.fillRect(x - 95, 380, 190, 180);
  ctx.fillStyle = P.cottageWood;
  ctx.beginPath();
  ctx.moveTo(x - 110, 385);
  ctx.lineTo(x, 300);
  ctx.lineTo(x + 110, 385);
  ctx.closePath();
  ctx.fill();
  // Lit window.
  ctx.fillStyle = '#ffd76a';
  ctx.fillRect(x - 62, 420, 44, 44);
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(x - 42, 420, 4, 44);
  ctx.fillRect(x - 62, 440, 44, 4);
  // Door.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(x + 22, 440, 48, 120);
  ctx.fillStyle = P.accent;
  ctx.beginPath();
  ctx.arc(x + 62, 500, 3, 0, Math.PI * 2);
  ctx.fill();
  // Chimney with smoke.
  ctx.fillStyle = '#5a5148';
  ctx.fillRect(x + 62, 300, 26, 60);
  ctx.fillStyle = 'rgba(220,220,220,0.35)';
  ctx.beginPath();
  ctx.ellipse(x + 78, 278, 14, 8, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 86, 256, 18, 9, 0, 0, Math.PI * 2);
  ctx.fill();
}

function gull(ctx, t, fed) {
  // Captain Beak on his post, head bobbing, beak open when he talks.
  const x = 305;
  const y = 400;
  ctx.fillStyle = '#5a4632';
  ctx.fillRect(x - 4, y, 8, 60);
  ctx.fillStyle = '#f4f4f0';
  ctx.beginPath();
  ctx.ellipse(x, y - 18, 26, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x - 22, y - 28, 20, 9, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 16, y - 38, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a13a';
  ctx.beginPath();
  ctx.moveTo(x + 24, y - 40);
  ctx.lineTo(x + 38, y - 36);
  ctx.lineTo(x + 24, y - 33);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.arc(x + 19, y - 41, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // A fish bone at his feet once he has been fed.
  if (fed) {
    ctx.strokeStyle = '#f4f4f0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 30, y + 58);
    ctx.lineTo(x + 10, y + 58);
    ctx.stroke();
  }
  void t;
}

function rockPool(ctx, t, hasFish) {
  const x = 565;
  const y = 582;
  ctx.fillStyle = '#2c4a63';
  ctx.beginPath();
  ctx.ellipse(x, y, 62, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(180,210,235,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(x, y, 48, 13, 0, 0, Math.PI * 2);
  ctx.stroke();
  if (hasFish) {
    const fx = x + Math.sin(t * 1.6) * 18;
    ctx.fillStyle = '#7fb3d5';
    ctx.beginPath();
    ctx.ellipse(fx, y - 2, 14, 6, 0, 0, Math.PI * 2);
    ctx.moveTo(fx - 12, y - 2);
    ctx.lineTo(fx - 22, y - 9);
    ctx.lineTo(fx - 22, y + 5);
    ctx.closePath();
    ctx.fill();
  }
}

function rowboat(ctx) {
  const x = 830;
  const y = 588;
  ctx.fillStyle = '#7a4a28';
  ctx.beginPath();
  ctx.moveTo(x - 70, y - 12);
  ctx.lineTo(x + 70, y - 12);
  ctx.lineTo(x + 52, y + 14);
  ctx.lineTo(x - 52, y + 14);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5d3a1e';
  ctx.fillRect(x - 40, y - 12, 80, 5);
  ctx.fillRect(x - 8, y - 12, 4, 22);
}

export function paintCliff(ctx, state, t) {
  const lit = state.flags.lampLit;
  sky(ctx, lit);
  sea(ctx, t, lit);
  ship(ctx, t, lit);
  cliffGround(ctx);
  cottage(ctx);
  lighthouse(ctx, t, lit);
  gull(ctx, t, state.flags.gullFed);
  rockPool(ctx, t, !state.flags.fishCaught);
  rowboat(ctx);
}

export function paintCottage(ctx, state, t) {
  void t;
  // Warm wooden interior.
  ctx.fillStyle = '#7a5a38';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.fillStyle = '#6b4a2f';
  for (let y = 0; y < 560; y += 56) ctx.fillRect(0, y, FIELD.width, 3);
  ctx.fillStyle = P.floorWood;
  ctx.fillRect(0, 560, FIELD.width, 160);
  ctx.fillStyle = '#4a3220';
  for (let x = 0; x < FIELD.width; x += 90) ctx.fillRect(x, 560, 3, 160);
  // Window with rain.
  ctx.fillStyle = '#1c2340';
  ctx.fillRect(880, 150, 150, 170);
  ctx.fillStyle = '#c96f3f';
  ctx.fillRect(880, 270, 150, 50);
  ctx.strokeStyle = 'rgba(180,210,235,0.6)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 8; i += 1) {
    const x = 895 + i * 17;
    ctx.beginPath();
    ctx.moveTo(x, 160);
    ctx.lineTo(x - 8, 200);
    ctx.stroke();
  }
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(950, 150, 6, 170);
  ctx.fillRect(880, 230, 150, 6);
  // Rug.
  ctx.fillStyle = '#8a3a2e';
  ctx.beginPath();
  ctx.ellipse(640, 640, 260, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d8b25a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(640, 640, 220, 26, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Cupboard (opens once the oil is taken).
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(230, 300, 140, 260);
  ctx.fillStyle = '#5d4128';
  ctx.fillRect(240, 310, 120, 240);
  if (state.flags.cupboardOpen) {
    ctx.fillStyle = '#2a1c10';
    ctx.fillRect(250, 320, 100, 220);
  } else {
    ctx.fillStyle = '#c23b2e';
    ctx.beginPath();
    ctx.arc(345, 430, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Chest of drawers.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(630, 400, 150, 160);
  ctx.fillStyle = '#6b4a2f';
  for (let i = 0; i < 3; i += 1) ctx.fillRect(640, 412 + i * 48, 130, 38);
  ctx.fillStyle = '#d8b25a';
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(705, 431 + i * 48, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Stove with kettle.
  ctx.fillStyle = '#2b2f38';
  ctx.fillRect(470, 420, 110, 140);
  ctx.fillStyle = '#1a1c22';
  ctx.fillRect(490, 440, 70, 60);
  ctx.fillStyle = '#8a8f9a';
  ctx.beginPath();
  ctx.ellipse(525, 415, 26, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(545, 395, 8, 16);
  // Portrait of Grandad.
  ctx.fillStyle = '#d8b25a';
  ctx.fillRect(920, 220, 80, 100);
  ctx.fillStyle = '#3a5a7a';
  ctx.fillRect(928, 228, 64, 84);
  ctx.fillStyle = '#f0c8a0';
  ctx.beginPath();
  ctx.arc(960, 258, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.arc(960, 252, 16, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#2e2118';
  ctx.fillRect(946, 288, 28, 24);
  // Door out.
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(1120, 340, 90, 220);
  ctx.fillStyle = '#d8b25a';
  ctx.beginPath();
  ctx.arc(1195, 450, 4, 0, Math.PI * 2);
  ctx.fill();
}

export function paintLampRoom(ctx, state, t) {
  void t;
  // Round stone room, warm in the lamp's glow.
  const lit = state.flags.lampLit;
  const oiled = state.flags.lampOiled;
  ctx.fillStyle = lit ? '#4a3a28' : '#2e2a33';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.fillStyle = lit ? '#5d4a32' : '#3a3542';
  for (let y = 0; y < 560; y += 64) ctx.fillRect(0, y, FIELD.width, 3);
  ctx.fillStyle = '#241f28';
  ctx.fillRect(0, 560, FIELD.width, 160);
  // Storm window.
  ctx.fillStyle = '#1c2340';
  ctx.beginPath();
  ctx.arc(205, 300, 90, 0, Math.PI * 2);
  ctx.fill();
  // Sunset band low in the window, clipped to the round glass.
  ctx.save();
  ctx.beginPath();
  ctx.arc(205, 300, 90, 0, Math.PI * 2);
  ctx.clip();
  const sg = ctx.createLinearGradient(0, 300, 0, 390);
  sg.addColorStop(0, 'rgba(201,111,63,0)');
  sg.addColorStop(1, 'rgba(201,111,63,0.9)');
  ctx.fillStyle = sg;
  ctx.fillRect(115, 300, 180, 90);
  ctx.restore();
  ctx.strokeStyle = 'rgba(180,210,235,0.6)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 6; i += 1) {
    const x = 150 + i * 22;
    ctx.beginPath();
    ctx.moveTo(x, 240);
    ctx.lineTo(x - 8, 280);
    ctx.stroke();
  }
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(205, 300, 90, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(205, 210);
  ctx.lineTo(205, 390);
  ctx.moveTo(115, 300);
  ctx.lineTo(295, 300);
  ctx.stroke();
  // The great lamp: brass base, Fresnel lens, glow when lit.
  const cx = 640;
  const cy = 330;
  if (lit) {
    const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, 320);
    glow.addColorStop(0, 'rgba(255,215,106,0.55)');
    glow.addColorStop(1, 'rgba(255,215,106,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(cx - 330, cy - 330, 660, 660);
  }
  ctx.fillStyle = '#8a6a2a';
  ctx.fillRect(cx - 90, 480, 180, 80);
  ctx.fillStyle = '#a8853a';
  ctx.fillRect(cx - 110, 470, 220, 14);
  ctx.strokeStyle = '#5d4128';
  ctx.lineWidth = 5;
  for (const r of [120, 96, 72, 48]) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = lit ? '#fff3c4' : oiled ? '#c9a86a' : '#6a6a72';
  ctx.beginPath();
  ctx.arc(cx, cy, 40, 0, Math.PI * 2);
  ctx.fill();
  if (lit) {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath();
  ctx.moveTo(cx - 130, 210);
  ctx.lineTo(cx, 160);
  ctx.lineTo(cx + 130, 210);
  ctx.closePath();
  ctx.fill();
  // Logbook table.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(950, 500, 130, 60);
  ctx.fillStyle = '#f2ead8';
  ctx.fillRect(970, 480, 90, 26);
  ctx.strokeStyle = '#8a6a45';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(978, 488 + i * 7);
    ctx.lineTo(1052, 488 + i * 7);
    ctx.stroke();
  }
  // Stairs down.
  ctx.fillStyle = '#3a2a1a';
  for (let i = 0; i < 4; i += 1) ctx.fillRect(1120 + i * 14, 520 + i * 12, 60 - i * 12, 12);
}
