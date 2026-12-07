// Every word in the game: the story, the dialogue and the puzzle's answers. Keeping the
// words apart from the rules means a line can change without touching the logic.
import { ITEMS } from './config.js';

export const INTRO = [
  { who: 'Mira', text: 'The lamp is dark, the storm is coming in, and the Meridian is out there in the black. If I don\u2019t relight it, she\u2019ll hit the rocks.' },
  { who: 'Mira', text: 'Grandad kept lamp oil and a flint striker in the cottage. And the lamp-room key\u2026 he always said the old gull keeps an eye on it.' },
];

export const LINES = {
  lookGull: [
    { who: 'Mira', text: 'That\u2019s Captain Beak, the oldest gull on Gull Rock. He\u2019s watched this lighthouse longer than I have.' },
  ],
  gullHungry: [
    { who: 'Captain Beak', text: 'CAW! A keeper with no light! A disgrace, CAW!' },
    { who: 'Mira', text: 'Easy, old bird. Where\u2019s the lamp-room key?' },
    { who: 'Captain Beak', text: 'Key? KEY? My belly is emptier than your lamp, CAW! Bring me a fat fish and we\u2019ll talk keys.' },
  ],
  gullFed: [
    { who: 'Captain Beak', text: 'CAW! A FISH! A fat one! You\u2019re a keeper after all!' },
    { who: 'Mira', text: 'So\u2026 the key?' },
    { who: 'Captain Beak', text: 'Under my post, where I always sit. Take it, and mind the lamp this time, CAW!' },
  ],
  gullAfter: [
    { who: 'Captain Beak', text: 'CAW! The key is yours, the fish is mine. Fair trade, keeper.' },
  ],
  gullLit: [
    { who: 'Captain Beak', text: 'CAW! THERE she burns! The Meridian turns away! You did it, keeper!' },
  ],
  lookPool: [
    { who: 'Mira', text: 'A rock pool, full of rain and seawater. Something silver flashes in it\u2026' },
  ],
  takeFish: [
    { who: 'Mira', text: 'Got it! A fat fish, still wriggling. Captain Beak is going to love this.' },
  ],
  poolEmpty: [
    { who: 'Mira', text: 'Just water and weed now. The pool has given up its fish.' },
  ],
  lookBoat: [
    { who: 'Mira', text: 'Grandad\u2019s rowboat, hauled up above the tide. No sailing tonight \u2014 not in this sea.' },
  ],
  lookShip: [
    { who: 'Mira', text: 'The Meridian, running before the storm with no light to steer by. I have to hurry.' },
  ],
  lookShipLit: [
    { who: 'Mira', text: 'The Meridian sees the light \u2014 she\u2019s turning away from the rocks!' },
  ],
  doorLocked: [
    { who: 'Mira', text: 'Locked. The brass key opens it, and the key is\u2026 somewhere with that greedy gull.' },
  ],
  doorUnlocked: [
    { who: 'Mira', text: 'The key turns! Up the stairs, to the lamp!' },
  ],
  cupboardClosed: [
    { who: 'Mira', text: 'Grandad\u2019s oil, right where he left it. One can should fill the lamp.' },
  ],
  cupboardEmpty: [
    { who: 'Mira', text: 'Empty cupboard. The oil is already in my pack.' },
  ],
  drawerClosed: [
    { who: 'Mira', text: 'The flint striker. Steel and flint \u2014 one good spark and the lamp will catch.' },
  ],
  drawerEmpty: [
    { who: 'Mira', text: 'Nothing left in the drawer but dust and old wicks.' },
  ],
  portrait: [
    { who: 'Mira', text: 'Grandad, keeper before me. His note is pinned underneath: \u201cThe gull loves a fat fish. The lamp loves oil, then fire.\u201d' },
  ],
  stove: [
    { who: 'Mira', text: 'The stove is cold. No time for tea \u2014 the lamp comes first.' },
  ],
  lookLampDry: [
    { who: 'Mira', text: 'The great lamp, dark and dry as a bone. It needs oil first, then a spark.' },
  ],
  lookLampOiled: [
    { who: 'Mira', text: 'The lamp is full of oil now, wick trimmed. One spark and she\u2019ll burn.' },
  ],
  oilLamp: [
    { who: 'Mira', text: 'Oil in, wick soaked. Careful now\u2026' },
  ],
  flintLamp: [
    { who: 'Mira', text: 'Strike\u2026 strike\u2026 THERE! She catches!' },
  ],
  flintDry: [
    { who: 'Mira', text: 'Sparks, but nothing to catch. The lamp needs oil first.' },
  ],
  logbook: [
    { who: 'Logbook', text: '\u201cOctober 12th: lamp dark, storm rising. The key is the gull\u2019s \u2014 he takes his fee in fish. Oil, then fire, and the light is back.\u201d \u2014 Grandad\u2019s handwriting.' },
  ],
  windowStorm: [
    { who: 'Mira', text: 'Rain lashes the glass. Somewhere out there the Meridian is running blind.' },
  ],
  windowLit: [
    { who: 'Mira', text: 'From up here the beam sweeps the sea like a hand reaching out. She\u2019s safe.' },
  ],
  wrongUse: [
    { who: 'Mira', text: 'That won\u2019t work here.' },
  ],
  needFishFirst: [
    { who: 'Mira', text: 'He won\u2019t listen while his belly is empty. A fat fish first.' },
  ],
  takeKey: [
    { who: 'Mira', text: 'The brass key, right under the gull\u2019s post. Heavy and green with salt \u2014 this is it!' },
  ],
  win: [
    { who: 'Mira', text: 'The light is back! Gull Rock burns bright again \u2014 and the Meridian is safe!' },
  ],
};

/** Every wrong combination answers in the story's own logic, so trying things
 * teaches the puzzle instead of just saying no. Key: "<item>:<hotspot>". */
const WRONG_USE = {
  'oil:gull': [
    { who: 'Captain Beak', text: 'CAW! I\u2019m a gull, not a lantern! Keep your oil away from my feathers!' },
    { who: 'Mira', text: 'Fair point. The oil is for the lamp.' },
  ],
  'flint:gull': [
    { who: 'Mira', text: 'Sparks near a gull\u2019s feathers? No. The flint is for the lamp.' },
  ],
  'fish:boat': [
    { who: 'Mira', text: 'The rowboat doesn\u2019t need a fish. The gull does.' },
  ],
  'fish:ship': [
    { who: 'Mira', text: 'The Meridian is miles out \u2014 the fish won\u2019t reach her. The gull is right here.' },
  ],
  'fish:lightDoor': [
    { who: 'Mira', text: 'The door isn\u2019t hungry. The gull is.' },
  ],
  'fish:pool': [
    { who: 'Mira', text: 'He\u2019s already caught. Throwing him back won\u2019t help the gull \u2014 or the Meridian.' },
  ],
  'fish:cupboard': [
    { who: 'Mira', text: 'Fish in the cupboard? Grandad would haunt me. The fish belongs with the gull.' },
  ],
  'fish:drawer': [
    { who: 'Mira', text: 'A fish in the drawer would stink for a month. The gull is waiting.' },
  ],
  'oil:lightDoor': [
    { who: 'Mira', text: 'Oil won\u2019t open a locked door. The brass key will.' },
  ],
  'flint:lightDoor': [
    { who: 'Mira', text: 'I can\u2019t pick a lock with a flint. The brass key opens this door.' },
  ],
  'oil:pool': [
    { who: 'Mira', text: 'Oil in the rock pool would poison it. The fish is what matters here.' },
  ],
  'flint:pool': [
    { who: 'Mira', text: 'Nothing in the pool needs a spark. The fish is what matters here.' },
  ],
  'key:gull': [
    { who: 'Mira', text: 'He already gave me the key. No need to hand it back, CAW.' },
  ],
  'key:pool': [
    { who: 'Mira', text: 'Drop the key in the pool? Never. The gull worked hard enough for that fish.' },
  ],
  'oil:window': [
    { who: 'Mira', text: 'Oil on the window would only smear the glass. The lamp needs it.' },
  ],
  'flint:window': [
    { who: 'Mira', text: 'Sparks against the glass won\u2019t help. The lamp needs the spark.' },
  ],
  'oil:logbook': [
    { who: 'Mira', text: 'The logbook is paper, not a wick. The lamp needs the oil.' },
  ],
  'flint:logbook': [
    { who: 'Mira', text: 'Grandad\u2019s logbook is not kindling. The lamp needs the spark.' },
  ],
};

/** The story's answer to using `item` on `hotspot`, or the plain refusal. */
export function wrongUseFor(item, hotspot) {
  return WRONG_USE[`${item}:${hotspot}`] ?? LINES.wrongUse;
}

/** The current objective line, worked out from what Mira has already done. */
export function objectiveFor(flags) {
  if (flags.lampLit) return 'The light is lit \u2014 Gull Rock is safe!';
  if (flags.doorUnlocked) return 'Climb to the lamp room: oil the lamp, then strike the flint.';
  if (flags.gullFed) return 'Take the brass key from under the gull\u2019s post.';
  if (flags.oil && flags.flint) return 'The gull wants a fat fish. Check the rock pool.';
  if (flags.oil) return 'The flint striker is still in the cottage.';
  if (flags.flint) return 'The lamp oil is still in the cottage.';
  return 'Find the lamp oil and the flint striker in the cottage.';
}

export function itemName(id) {
  return ITEMS[id] ? ITEMS[id].name : id;
}
