// Pointer input: hover (what the cursor says) and clicks (what Mira does). All
// coordinates are converted from the window into the 1280x720 logical field.
import { FIELD, SCENES } from './config.js';
import { viewTransform, inventoryHit, muteHit } from './render.js';
import { dialogueHit } from './dialogue.js';

export function toLogical(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const { scale, ox, oy } = viewTransform(canvas);
  return {
    x: (clientX - rect.left - ox) / scale,
    y: (clientY - rect.top - oy) / scale,
  };
}

/** The hotspot under a logical point, or null. */
export function hotspotAt(state, x, y) {
  const scene = SCENES[state.scene];
  let best = null;
  let bestD = Infinity;
  for (const hs of scene.hotspots) {
    const dx = x - hs.x;
    const dy = y - hs.y;
    const d = Math.hypot(dx, dy);
    if (d <= hs.r && d < bestD) {
      best = hs;
      bestD = d;
    }
  }
  return best;
}

/**
 * What a click at logical (x, y) means: 'dialogue' (advance the talk), 'mute',
 * 'inventory' (an item id, or 'empty-slot'), 'hotspot' (a hotspot) or 'walk'
 * (just walk to that ground point).
 */
export function classifyClick(state, x, y) {
  if (state.screen !== 'play') return { kind: 'screen' };
  if (state.dialogue.visible && dialogueHit(x, y)) return { kind: 'dialogue' };
  if (muteHit(x, y)) return { kind: 'mute' };
  const item = inventoryHit(state, x, y);
  if (item) return { kind: 'inventory', item };
  if (y >= 606 && y <= 702 && x >= 340 && x <= 940) return { kind: 'inventory', item: null };
  const hs = hotspotAt(state, x, y);
  if (hs) return { kind: 'hotspot', hotspot: hs };
  return { kind: 'walk', x: Math.max(60, Math.min(FIELD.width - 60, x)) };
}

/** Update state.hover from the pointer position; returns the cursor label or ''. */
export function updateHover(state, x, y) {
  if (state.screen !== 'play') {
    state.hover = null;
    return '';
  }
  const item = inventoryHit(state, x, y);
  if (item) {
    state.hover = `inv:${item}`;
    return `Use ${item}`;
  }
  const hs = hotspotAt(state, x, y);
  if (hs) {
    state.hover = hs.id;
    return state.selected ? `Use ${state.selected} on ${hs.name}` : `${hs.verb} ${hs.name}`;
  }
  state.hover = null;
  return '';
}
