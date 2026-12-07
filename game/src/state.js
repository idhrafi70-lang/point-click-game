// The whole game state: where Mira is, what she carries, what she has done, and what
// is being said. Nothing here draws or listens; it only holds the facts.
import { objectiveFor } from './story.js';

export function createState() {
  return {
    screen: 'title', // title | play | win
    scene: 'cliff',
    mira: { x: 640, y: 0, targetX: null, dir: 1, walking: false, step: 0 },
    inv: [],
    selected: null,
    flags: {
      cupboardOpen: false,
      drawerOpen: false,
      oil: false,
      flint: false,
      fishCaught: false,
      gullFed: false,
      keyTaken: false,
      doorUnlocked: false,
      lampOiled: false,
      lampLit: false,
      metGull: false,
      readPortrait: false,
      readLogbook: false,
    },
    dialogue: { queue: [], who: '', text: '', visible: false },
    hover: null, // hotspot id under the cursor, or 'inv:<item>'
    clicks: 0,
    startedAt: 0,
    wonAt: 0,
    time: 0,
  };
}

/** The objective line the game shows, from the state. */
export function objective(state) {
  return objectiveFor(state.flags);
}

export function hasItem(state, id) {
  return state.inv.includes(id);
}

export function giveItem(state, id) {
  if (!state.inv.includes(id)) state.inv.push(id);
}

export function takeItem(state, id) {
  state.inv = state.inv.filter((i) => i !== id);
  if (state.selected === id) state.selected = null;
}

/** Queue lines of dialogue; the first shows at once. */
export function say(state, lines) {
  state.dialogue.queue = lines.slice();
  advanceDialogue(state);
}

export function advanceDialogue(state) {
  const next = state.dialogue.queue.shift();
  if (next) {
    state.dialogue.who = next.who;
    state.dialogue.text = next.text;
    state.dialogue.visible = true;
  } else {
    state.dialogue.who = '';
    state.dialogue.text = '';
    state.dialogue.visible = false;
  }
}

export function dialogueShowing(state) {
  return state.dialogue.visible;
}
