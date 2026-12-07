// One frame of the game: the painted scene, Mira, the hotspot markers, and the whole
// interface (objective line, dialogue box, inventory strip, title and win screens).
import { FIELD, FONT, ITEMS, PALETTE as P, SCENES } from './config.js';
import { objective } from './state.js';
import { walkPose } from './walk.js';
import { DIALOGUE_BOX } from './dialogue.js';
import { paintCliff, paintCottage, paintLampRoom } from './scenes.js';
import { isMuted } from './audio.js';

const PAINTERS = { cliff: paintCliff, cottage: paintCottage, lamp: paintLampRoom };

/** Fit the 1280x720 field into the window, letterboxed. */
export function viewTransform(canvas) {
  const scale = Math.min(canvas.width / FIELD.width, canvas.height / FIELD.height);
  const ox = (canvas.width - FIELD.width * scale) / 2;
  const oy = (canvas.height - FIELD.height * scale) / 2;
  return { scale, ox, oy };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** The little vector pictures in the inventory strip. */
export function drawItemIcon(ctx, id, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  const u = s / 48;
  ctx.lineWidth = 2.5 * u;
  if (id === 'oil') {
    ctx.fillStyle = '#c23b2e';
    ctx.fillRect(-14 * u, -10 * u, 28 * u, 24 * u);
    ctx.fillStyle = '#8a2a20';
    ctx.fillRect(-14 * u, -16 * u, 14 * u, 8 * u);
    ctx.strokeStyle = '#8a2a20';
    ctx.beginPath();
    ctx.moveTo(12 * u, -12 * u);
    ctx.lineTo(22 * u, -22 * u);
    ctx.stroke();
    ctx.fillStyle = '#f4eedd';
    ctx.font = `bold ${13 * u}px ${FONT}`;
    ctx.fillText('OIL', -11 * u, 6 * u);
  } else if (id === 'flint') {
    ctx.fillStyle = '#8a8f9a';
    ctx.beginPath();
    ctx.moveTo(-18 * u, 8 * u);
    ctx.lineTo(-6 * u, -14 * u);
    ctx.lineTo(10 * u, -10 * u);
    ctx.lineTo(18 * u, 10 * u);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#d8b25a';
    ctx.beginPath();
    ctx.moveTo(-14 * u, 14 * u);
    ctx.lineTo(16 * u, -6 * u);
    ctx.stroke();
    ctx.fillStyle = '#ffd76a';
    ctx.beginPath();
    ctx.moveTo(4 * u, -18 * u);
    ctx.lineTo(7 * u, -24 * u);
    ctx.lineTo(10 * u, -18 * u);
    ctx.closePath();
    ctx.fill();
  } else if (id === 'fish') {
    ctx.fillStyle = '#7fb3d5';
    ctx.beginPath();
    ctx.ellipse(0, 0, 18 * u, 9 * u, 0, 0, Math.PI * 2);
    ctx.moveTo(-16 * u, 0);
    ctx.lineTo(-26 * u, -9 * u);
    ctx.lineTo(-26 * u, 9 * u);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#1a1a1a';
    ctx.beginPath();
    ctx.arc(10 * u, -2 * u, 2 * u, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'key') {
    ctx.strokeStyle = '#d8b25a';
    ctx.lineWidth = 5 * u;
    ctx.beginPath();
    ctx.arc(-10 * u, -6 * u, 8 * u, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-3 * u, 0);
    ctx.lineTo(16 * u, 16 * u);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(10 * u, 10 * u);
    ctx.lineTo(16 * u, 4 * u);
    ctx.moveTo(15 * u, 15 * u);
    ctx.lineTo(21 * u, 9 * u);
    ctx.stroke();
  }
  ctx.restore();
}

/** Mira: yellow raincoat, red scarf, dark hair — a silhouette that reads at a glance. */
function drawMira(ctx, state) {
  const m = state.mira;
  const pose = walkPose(state);
  const ground = state.scene === 'cliff' ? 610 : 620;
  const x = m.x;
  const y = ground - pose.bob;
  const dir = m.dir;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);
  // Legs.
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -42);
  ctx.lineTo(-pose.swing * 0.7, 0);
  ctx.moveTo(0, -42);
  ctx.lineTo(pose.swing * 0.7, 0);
  ctx.stroke();
  // Raincoat.
  ctx.fillStyle = P.miraCoat;
  ctx.beginPath();
  ctx.moveTo(-16, -88);
  ctx.quadraticCurveTo(0, -96, 16, -88);
  ctx.lineTo(20, -40);
  ctx.lineTo(-20, -40);
  ctx.closePath();
  ctx.fill();
  // Hood and hair.
  ctx.fillStyle = P.miraHair;
  ctx.beginPath();
  ctx.arc(2, -94, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = P.miraSkin;
  ctx.beginPath();
  ctx.arc(6, -92, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = P.miraHair;
  ctx.beginPath();
  ctx.arc(4, -98, 10, Math.PI, 0);
  ctx.fill();
  // Scarf, fluttering.
  ctx.fillStyle = P.miraScarf;
  ctx.fillRect(-8, -84, 16, 6);
  ctx.beginPath();
  ctx.moveTo(-8, -82);
  ctx.lineTo(-22 - Math.sin(pose.swing) * 3, -76);
  ctx.lineTo(-20, -70);
  ctx.lineTo(-6, -76);
  ctx.closePath();
  ctx.fill();
  // Arm, swinging as she walks.
  ctx.strokeStyle = P.miraCoat;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(8, -80);
  ctx.lineTo(14 + pose.swing * 0.5, -58);
  ctx.stroke();
  ctx.restore();
}

/** The pulsing rings that mark what can be used, brighter under the cursor. */
function drawHotspotMarkers(ctx, state, t) {
  const scene = SCENES[state.scene];
  for (const hs of scene.hotspots) {
    if (!hotspotAvailable(state, hs)) continue;
    const hovered = state.hover === hs.id;
    const pulse = 0.5 + Math.sin(t * 3 + hs.x) * 0.25;
    ctx.save();
    ctx.globalAlpha = hovered ? 0.95 : 0.45 + pulse * 0.3;
    ctx.strokeStyle = hovered ? '#ffffff' : P.accent;
    ctx.lineWidth = hovered ? 3.5 : 2;
    ctx.beginPath();
    ctx.arc(hs.x, hs.y, (hovered ? 26 : 20) + pulse * 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = hovered ? '#ffffff' : P.accent;
    ctx.beginPath();
    ctx.arc(hs.x, hs.y, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (hovered) {
      ctx.save();
      ctx.font = `bold 17px ${FONT}`;
      const label = `${hs.verb} ${hs.name}`;
      const w = ctx.measureText(label).width + 24;
      const lx = Math.max(8, Math.min(FIELD.width - w - 8, hs.x - w / 2));
      const ly = hs.y - 58;
      ctx.fillStyle = 'rgba(20,24,36,0.92)';
      roundRect(ctx, lx, ly, w, 30, 8);
      ctx.fill();
      ctx.strokeStyle = P.panelEdge;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = P.text;
      ctx.fillText(label, lx + 12, ly + 20);
      ctx.restore();
    }
  }
}

/** Whether a hotspot is still live in this state (taken things stop glowing). */
export function hotspotAvailable(state, hs) {
  const f = state.flags;
  if (hs.id === 'pool' && f.fishCaught) return true; // still lookable, just empty
  if (hs.id === 'cupboard' && f.cupboardOpen) return true;
  if (hs.id === 'drawer' && f.drawerOpen) return true;
  if (hs.id === 'gull' && f.keyTaken) return true;
  return true;
}

function drawObjective(ctx, state) {
  ctx.save();
  ctx.font = `bold 18px ${FONT}`;
  const text = objective(state);
  const w = ctx.measureText(text).width + 28;
  ctx.fillStyle = 'rgba(20,24,36,0.85)';
  roundRect(ctx, 16, 14, w, 36, 10);
  ctx.fill();
  ctx.strokeStyle = P.panelEdge;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = P.accent;
  ctx.fillText('\u2605', 30, 38);
  ctx.fillStyle = P.text;
  ctx.fillText(text, 52, 38);
  // Scene name + mute, top right.
  ctx.font = `16px ${FONT}`;
  const scene = SCENES[state.scene].name;
  const sw = ctx.measureText(scene).width + 24;
  ctx.fillStyle = 'rgba(20,24,36,0.85)';
  roundRect(ctx, FIELD.width - sw - 64, 14, sw, 36, 10);
  ctx.fill();
  ctx.fillStyle = P.muted;
  ctx.fillText(scene, FIELD.width - sw - 52, 38);
  ctx.fillStyle = isMuted() ? '#c23b2e' : 'rgba(20,24,36,0.85)';
  roundRect(ctx, FIELD.width - 52, 14, 36, 36, 10);
  ctx.fill();
  ctx.fillStyle = P.text;
  ctx.font = `16px ${FONT}`;
  ctx.fillText(isMuted() ? '\u2715' : '\u266A', FIELD.width - 41, 38);
  ctx.restore();
}

function drawDialogue(ctx, state) {
  const d = state.dialogue;
  if (!d.visible) return;
  const b = DIALOGUE_BOX;
  ctx.save();
  ctx.fillStyle = 'rgba(20,24,36,0.94)';
  roundRect(ctx, b.x, b.y, b.w, b.h, 12);
  ctx.fill();
  ctx.strokeStyle = P.panelEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = P.accent;
  ctx.font = `bold 17px ${FONT}`;
  ctx.fillText(d.who, b.x + 22, b.y + 30);
  ctx.fillStyle = P.text;
  ctx.font = `19px ${FONT}`;
  wrapText(ctx, d.text, b.x + 22, b.y + 58, b.w - 44, 26);
  ctx.fillStyle = P.muted;
  ctx.font = `14px ${FONT}`;
  ctx.fillText('click to continue \u25B8', b.x + b.w - 150, b.y + b.h - 12);
  ctx.restore();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, yy);
}

function drawInventory(ctx, state) {
  const bar = { x: 340, y: 606, w: 600, h: 96 };
  ctx.save();
  ctx.fillStyle = 'rgba(20,24,36,0.9)';
  roundRect(ctx, bar.x, bar.y, bar.w, bar.h, 12);
  ctx.fill();
  ctx.strokeStyle = P.panelEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = P.muted;
  ctx.font = `13px ${FONT}`;
  ctx.fillText('PACK', bar.x + 16, bar.y + 22);
  const slots = 4;
  const slotW = 64;
  const gap = 14;
  const totalW = slots * slotW + (slots - 1) * gap;
  const startX = bar.x + (bar.w - totalW) / 2;
  const ids = Object.keys(ITEMS);
  for (let i = 0; i < slots; i += 1) {
    const sx = startX + i * (slotW + gap);
    const sy = bar.y + 28;
    const id = state.inv[i] ?? null;
    const selected = id && state.selected === id;
    ctx.fillStyle = selected ? 'rgba(255,215,106,0.25)' : 'rgba(255,255,255,0.06)';
    roundRect(ctx, sx, sy, slotW, slotW, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? P.accent : 'rgba(255,255,255,0.18)';
    ctx.lineWidth = selected ? 2.5 : 1;
    ctx.stroke();
    if (id) {
      drawItemIcon(ctx, id, sx + slotW / 2, sy + slotW / 2, 44);
      ctx.fillStyle = P.text;
      ctx.font = `11px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText(ITEMS[id].name, sx + slotW / 2, sy + slotW - 4);
      ctx.textAlign = 'left';
    }
  }
  // Selected-item hint.
  if (state.selected) {
    ctx.fillStyle = P.accent;
    ctx.font = `italic 14px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(`Using ${ITEMS[state.selected].name} \u2014 click something to use it on`, 640, bar.y + 92);
    ctx.textAlign = 'left';
  }
  ctx.restore();
  void ids;
}

function drawTitle(ctx, state, t) {
  ctx.save();
  ctx.fillStyle = 'rgba(12,14,24,0.72)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.textAlign = 'center';
  ctx.fillStyle = P.accent;
  ctx.font = `bold 64px ${FONT}`;
  ctx.fillText('The Last Light', 640, 240);
  ctx.fillStyle = P.text;
  ctx.font = `bold 64px ${FONT}`;
  ctx.fillText('of Gull Rock', 640, 312);
  ctx.fillStyle = P.muted;
  ctx.font = `21px ${FONT}`;
  ctx.fillText('A point-and-click tale of one keeper, one gull, and a lamp that must burn.', 640, 360);
  ctx.fillStyle = P.text;
  ctx.font = `19px ${FONT}`;
  ctx.fillText('Click a glowing ring to walk there and use it. Click an item in your pack,', 640, 410);
  ctx.fillText('then click something to use it on. Talk to everyone \u2014 they remember.', 640, 438);
  const pulse = 0.75 + Math.sin(t * 3) * 0.25;
  ctx.globalAlpha = pulse;
  ctx.fillStyle = P.accent;
  ctx.font = `bold 26px ${FONT}`;
  ctx.fillText('Click to begin', 640, 520);
  ctx.restore();
  void state;
}

function drawWin(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(12,14,24,0.78)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.textAlign = 'center';
  ctx.fillStyle = P.accent;
  ctx.font = `bold 56px ${FONT}`;
  ctx.fillText('The Light is Lit!', 640, 260);
  ctx.fillStyle = P.text;
  ctx.font = `23px ${FONT}`;
  ctx.fillText('The beam sweeps the sea and the Meridian turns away from the rocks.', 640, 320);
  ctx.fillText('Gull Rock burns bright again \u2014 because one keeper would not give up.', 640, 354);
  ctx.fillStyle = P.muted;
  ctx.font = `19px ${FONT}`;
  const secs = Math.max(1, Math.round((state.wonAt - state.startedAt) / 1000));
  ctx.fillText(`Finished in ${secs} seconds, ${state.clicks} clicks.`, 640, 410);
  ctx.fillStyle = P.accent;
  ctx.font = `bold 24px ${FONT}`;
  ctx.fillText('Click to play again', 640, 480);
  ctx.restore();
}

/** Paint one whole frame. */
export function render(ctx, canvas, state, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0c0e18';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const { scale, ox, oy } = viewTransform(canvas);
  ctx.setTransform(scale, 0, 0, scale, ox, oy);
  const paint = PAINTERS[state.scene];
  paint(ctx, state, t);
  drawHotspotMarkers(ctx, state, t);
  drawMira(ctx, state);
  if (state.screen === 'play' || state.screen === 'win') {
    drawObjective(ctx, state);
    drawInventory(ctx, state);
    drawDialogue(ctx, state);
  }
  if (state.screen === 'title') drawTitle(ctx, state, t);
  if (state.screen === 'win') drawWin(ctx, state);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

/** Inventory slot hit test, in logical coordinates. Returns the item id or null. */
export function inventoryHit(state, x, y) {
  const bar = { x: 340, y: 606, w: 600, h: 96 };
  if (x < bar.x || x > bar.x + bar.w || y < bar.y || y > bar.y + bar.h) return null;
  const slots = 4;
  const slotW = 64;
  const gap = 14;
  const totalW = slots * slotW + (slots - 1) * gap;
  const startX = bar.x + (bar.w - totalW) / 2;
  for (let i = 0; i < slots; i += 1) {
    const sx = startX + i * (slotW + gap);
    const sy = bar.y + 28;
    if (x >= sx && x <= sx + slotW && y >= sy && y <= sy + slotW) return state.inv[i] ?? null;
  }
  return null;
}

/** The mute button's box, in logical coordinates. */
export function muteHit(x, y) {
  return x >= FIELD.width - 52 && x <= FIELD.width - 16 && y >= 14 && y <= 50;
}
