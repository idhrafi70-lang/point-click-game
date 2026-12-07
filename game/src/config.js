// Every tuning number, colour and piece of static data in one place. The playfield is a
// fixed 1280x720 logical area; the renderer scales it to the window, so no rule below
// depends on the screen size.
export const FIELD = { width: 1280, height: 720, groundY: 610 };

export const MIRA = { speed: 260, height: 96 };

export const PALETTE = {
  skyTop: '#1c2340',
  skyMid: '#4a3a63',
  skyLow: '#c96f3f',
  sea: '#1d3a52',
  seaDark: '#12283a',
  rock: '#3a3f4a',
  rockDark: '#2b2f38',
  grass: '#3d5a3a',
  lighthouseWhite: '#f2ead8',
  lighthouseRed: '#b3402f',
  cottageWood: '#6b4a2f',
  cottageWall: '#8a6a45',
  floorWood: '#5d4128',
  lampGlow: '#ffd76a',
  panel: '#141824',
  panelEdge: '#3d4a6b',
  text: '#f4eedd',
  muted: '#b9b3a4',
  accent: '#ffd76a',
  miraCoat: '#f2c230',
  miraScarf: '#c23b2e',
  miraSkin: '#f0c8a0',
  miraHair: '#2e2118',
};

export const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';

/** The four things Mira can carry, in the order their icons sit in the strip. */
export const ITEMS = {
  oil: { name: 'Oil Can', blurb: 'Lamp oil, sloshing and full.' },
  flint: { name: 'Flint Striker', blurb: 'Steel and flint. One good spark.' },
  fish: { name: 'Fat Fish', blurb: 'Still wriggling. A gull would kill for this.' },
  key: { name: 'Brass Key', blurb: 'Heavy, green with salt. Opens the lamp room.' },
};

/**
 * Every hotspot in the game, by scene. x/y is the centre of the thing, r its click
 * radius, walkX where Mira stops to use it. `verb` is the cursor's default word.
 */
export const SCENES = {
  cliff: {
    name: 'Gull Rock Cliff',
    groundY: 610,
    hotspots: [
      { id: 'gull', name: 'Old Gull', verb: 'Talk to', x: 305, y: 400, r: 70, walkX: 430 },
      { id: 'pool', name: 'Rock Pool', verb: 'Look in', x: 565, y: 582, r: 55, walkX: 565 },
      { id: 'cottageDoor', name: 'Cottage Door', verb: 'Enter', x: 130, y: 480, r: 75, walkX: 210 },
      { id: 'lightDoor', name: 'Lighthouse Door', verb: 'Open', x: 1085, y: 520, r: 80, walkX: 990 },
      { id: 'boat', name: 'Rowboat', verb: 'Look at', x: 830, y: 588, r: 60, walkX: 830 },
      { id: 'ship', name: 'The Meridian', verb: 'Look at', x: 640, y: 400, r: 60, walkX: 640 },
    ],
  },
  cottage: {
    name: "Keeper's Cottage",
    groundY: 620,
    hotspots: [
      { id: 'cupboard', name: 'Cupboard', verb: 'Open', x: 300, y: 400, r: 85, walkX: 360 },
      { id: 'drawer', name: 'Chest of Drawers', verb: 'Open', x: 700, y: 490, r: 80, walkX: 700 },
      { id: 'portrait', name: "Grandad's Portrait", verb: 'Look at', x: 960, y: 300, r: 60, walkX: 960 },
      { id: 'stove', name: 'Stove', verb: 'Look at', x: 520, y: 500, r: 70, walkX: 520 },
      { id: 'cottageExit', name: 'Door to the Cliff', verb: 'Go out', x: 1160, y: 470, r: 75, walkX: 1080 },
    ],
  },
  lamp: {
    name: 'The Lamp Room',
    groundY: 620,
    hotspots: [
      { id: 'lamp', name: 'The Great Lamp', verb: 'Look at', x: 640, y: 330, r: 110, walkX: 640 },
      { id: 'window', name: 'Storm Window', verb: 'Look out', x: 205, y: 300, r: 65, walkX: 300 },
      { id: 'logbook', name: 'Logbook', verb: 'Read', x: 1010, y: 520, r: 70, walkX: 1010 },
      { id: 'stairs', name: 'Stairs Down', verb: 'Go down', x: 1160, y: 560, r: 70, walkX: 1100 },
    ],
  },
};
