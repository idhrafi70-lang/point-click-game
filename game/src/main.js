// Boot and the one loop: input is read every frame, Mira walks, and the renderer paints
// what is there. The game moves between three screens (title, play, win) and three
// scenes (cliff, cottage, lamp room). Clicking a hotspot walks Mira there first, then
// the action runs — so walking and using always answer at once.
//
// ?shot=cover|interior|lamp|win stages a fixed scene for a screenshot instead of
// running the loop, paints it twice and sets window.__shotReady.
import { FIELD } from './config.js';
import { INTRO, LINES, wrongUseFor } from './story.js';
import { advanceDialogue, createState, dialogueShowing, giveItem, hasItem, say, takeItem } from './state.js';
import { startWalk, updateWalk } from './walk.js';
import { classifyClick, toLogical, updateHover } from './input.js';
import { render } from './render.js';
import { stageShot } from './shots.js';
import { clickSound, pickupSound, sparkSound, toggleMute, unlockSound, winSound } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const state = createState();
state.mira.y = FIELD.groundY;
state.mira.x = 640;
window.__game = state; // read-only hook for play-testing and screenshots

/** A walk that ends in an action: Mira walks, then `run()` fires. */
let pending = null;

function walkThen(x, run) {
  if (pending) return;
  pending = run;
  startWalk(state, x);
}

function travelTo(scene, x) {
  state.scene = scene;
  state.mira.x = x;
  state.mira.targetX = null;
  state.mira.walking = false;
  state.hover = null;
}

/** What happens when Mira reaches a hotspot she clicked. */
function useHotspot(hs) {
  const f = state.flags;
  const id = hs.id;
  const useItem = state.selected;

  // Using a carried item on a hotspot.
  if (useItem) {
    if (id === 'gull' && useItem === 'fish') return feedGull();
    if (id === 'lamp' && useItem === 'oil') return oilLamp();
    if (id === 'lamp' && useItem === 'flint') return strikeLamp();
    if (id === 'lightDoor' && useItem === 'key') return unlockDoor();
    say(state, wrongUseFor(useItem, id));
    return;
  }

  switch (id) {
    case 'gull': return talkGull();
    case 'pool': return usePool();
    case 'cottageDoor': return travelTo('cottage', 1080);
    case 'cottageExit': return travelTo('cliff', 210);
    case 'lightDoor': return useLightDoor();
    case 'stairs': return travelTo('cliff', 990);
    case 'cupboard': return useCupboard();
    case 'drawer': return useDrawer();
    case 'portrait':
      f.readPortrait = true;
      return say(state, LINES.portrait);
    case 'stove': return say(state, LINES.stove);
    case 'boat': return say(state, LINES.lookBoat);
    case 'ship': return say(state, f.lampLit ? LINES.lookShipLit : LINES.lookShip);
    case 'lamp': return say(state, f.lampLit ? LINES.win : f.lampOiled ? LINES.lookLampOiled : LINES.lookLampDry);
    case 'window': return say(state, f.lampLit ? LINES.windowLit : LINES.windowStorm);
    case 'logbook':
      f.readLogbook = true;
      return say(state, LINES.logbook);
    default: return say(state, LINES.wrongUse);
  }
}

function talkGull() {
  const f = state.flags;
  const metBefore = f.metGull;
  f.metGull = true;
  if (f.lampLit) return say(state, LINES.gullLit);
  if (f.gullFed && !f.keyTaken) {
    f.keyTaken = true;
    giveItem(state, 'key');
    pickupSound();
    return say(state, [...LINES.gullAfter, ...LINES.takeKey]);
  }
  if (f.gullFed) return say(state, LINES.gullAfter);
  if (hasItem(state, 'fish')) return feedGull();
  return say(state, metBefore ? LINES.gullHungry : LINES.lookGull);
}

function feedGull() {
  const f = state.flags;
  takeItem(state, 'fish');
  f.gullFed = true;
  pickupSound();
  say(state, LINES.gullFed);
}

function usePool() {
  const f = state.flags;
  if (f.fishCaught) return say(state, LINES.poolEmpty);
  f.fishCaught = true;
  giveItem(state, 'fish');
  pickupSound();
  say(state, LINES.takeFish);
}

function useLightDoor() {
  const f = state.flags;
  if (f.doorUnlocked) {
    travelTo('lamp', 1100);
    return;
  }
  if (hasItem(state, 'key')) return unlockDoor();
  say(state, LINES.doorLocked);
}

function unlockDoor() {
  const f = state.flags;
  f.doorUnlocked = true;
  takeItem(state, 'key');
  unlockSound();
  say(state, LINES.doorUnlocked);
  setTimeout(() => travelTo('lamp', 1100), 900);
}

function useCupboard() {
  const f = state.flags;
  if (f.cupboardOpen) return say(state, LINES.cupboardEmpty);
  f.cupboardOpen = true;
  f.oil = true;
  giveItem(state, 'oil');
  pickupSound();
  say(state, LINES.cupboardClosed);
}

function useDrawer() {
  const f = state.flags;
  if (f.drawerOpen) return say(state, LINES.drawerEmpty);
  f.drawerOpen = true;
  f.flint = true;
  giveItem(state, 'flint');
  pickupSound();
  say(state, LINES.drawerClosed);
}

function oilLamp() {
  const f = state.flags;
  if (f.lampLit) return say(state, LINES.win);
  if (f.lampOiled) return say(state, LINES.lookLampOiled);
  f.lampOiled = true;
  f.oil = false;
  takeItem(state, 'oil');
  pickupSound();
  say(state, LINES.oilLamp);
}

function strikeLamp() {
  const f = state.flags;
  if (f.lampLit) return say(state, LINES.win);
  if (!f.lampOiled) return say(state, LINES.flintDry);
  f.lampLit = true;
  f.flint = false;
  takeItem(state, 'flint');
  sparkSound();
  say(state, LINES.flintLamp);
  setTimeout(() => {
    state.screen = 'win';
    state.wonAt = performance.now();
    winSound();
    statusEl.textContent = 'The light is lit. The Meridian is safe.';
  }, 1400);
}

function onClick(clientX, clientY) {
  state.clicks += 1;
  const { x, y } = toLogical(canvas, clientX, clientY);
  if (state.screen === 'title') {
    state.screen = 'play';
    state.startedAt = performance.now();
    say(state, INTRO);
    clickSound();
    return;
  }
  if (state.screen === 'win') {
    restart();
    return;
  }
  // While someone is talking, any click advances the talk.
  if (dialogueShowing(state)) {
    advanceDialogue(state);
    clickSound();
    return;
  }
  const c = classifyClick(state, x, y);
  if (c.kind === 'mute') {
    toggleMute();
    return;
  }
  if (c.kind === 'inventory') {
    if (c.item) {
      state.selected = state.selected === c.item ? null : c.item;
      clickSound();
    } else {
      state.selected = null;
    }
    return;
  }
  if (c.kind === 'hotspot') {
    clickSound();
    walkThen(c.hotspot.walkX, () => useHotspot(c.hotspot));
    return;
  }
  if (c.kind === 'walk') {
    startWalk(state, c.x);
  }
}

function restart() {
  const fresh = createState();
  Object.assign(state, fresh);
  state.mira.y = FIELD.groundY;
  state.mira.x = 640;
  state.screen = 'title';
  pending = null;
}

canvas.addEventListener('pointerdown', (e) => onClick(e.clientX, e.clientY));
canvas.addEventListener('pointermove', (e) => {
  const { x, y } = toLogical(canvas, e.clientX, e.clientY);
  const label = updateHover(state, x, y);
  canvas.style.cursor = label ? 'pointer' : 'default';
  canvas.title = label;
});
canvas.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  state.selected = null;
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') state.selected = null;
  if (e.key === ' ' || e.key === 'Enter') {
    if (dialogueShowing(state)) advanceDialogue(state);
    else if (state.screen === 'title') onClick(window.innerWidth / 2, window.innerHeight / 2);
  }
  if (e.key === 'm' || e.key === 'M') toggleMute();
});

// ---- loop ----
let last = performance.now();
let t = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  t += dt;
  state.time = t;
  if (updateWalk(state, dt) && pending) {
    const run = pending;
    pending = null;
    run();
  }
  render(ctx, canvas, state, t);
  requestAnimationFrame(frame);
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) {
  // Screenshot staging: a fixed state, painted twice, then signalled ready.
  stageShot(shot, state);
  render(ctx, canvas, state, 2.4);
  render(ctx, canvas, state, 2.4);
  window.__shotReady = true;
} else {
  requestAnimationFrame(frame);
}
