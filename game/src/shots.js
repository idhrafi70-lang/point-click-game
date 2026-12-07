// The screenshot scenes behind ?shot=cover|interior|lamp|win. Each one sets a fixed,
// hand-picked state — the same state a player reaches by playing — so the frame is
// what the real game looks like at that moment, and the same shot always gives the
// same frame. No randomness, no autopilot: the states are written out in full.
import { LINES } from './story.js';
import { say } from './state.js';

function base(state) {
  state.screen = 'play';
  state.startedAt = 1000;
  state.clicks = 7;
  state.mira.walking = false;
  state.mira.targetX = null;
  state.mira.dir = 1;
}

export function stageShot(name, state) {
  base(state);
  if (name === 'interior') {
    state.scene = 'cottage';
    state.mira.x = 430;
    state.inv = ['oil'];
    state.flags.cupboardOpen = true;
    state.flags.oil = true;
    say(state, LINES.cupboardClosed);
    return;
  }
  if (name === 'lamp') {
    state.scene = 'lamp';
    state.mira.x = 640;
    state.inv = ['flint'];
    state.flags.cupboardOpen = true;
    state.flags.drawerOpen = true;
    state.flags.fishCaught = true;
    state.flags.gullFed = true;
    state.flags.keyTaken = true;
    state.flags.doorUnlocked = true;
    state.flags.lampOiled = true;
    say(state, LINES.lookLampOiled);
    return;
  }
  if (name === 'win') {
    state.scene = 'lamp';
    state.screen = 'win';
    state.mira.x = 640;
    state.flags.cupboardOpen = true;
    state.flags.drawerOpen = true;
    state.flags.fishCaught = true;
    state.flags.gullFed = true;
    state.flags.keyTaken = true;
    state.flags.doorUnlocked = true;
    state.flags.lampOiled = true;
    state.flags.lampLit = true;
    state.startedAt = 1000;
    state.wonAt = 1000 + 96400;
    state.clicks = 23;
    return;
  }
  // cover: the cliff at dusk, Mira mid-scene, the gull talking, oil and flint in the pack.
  state.scene = 'cliff';
  state.mira.x = 430;
  state.mira.dir = -1;
  state.inv = ['oil', 'flint'];
  state.flags.cupboardOpen = true;
  state.flags.drawerOpen = true;
  state.flags.oil = true;
  state.flags.flint = true;
  state.flags.metGull = true;
  say(state, LINES.gullHungry);
}
