// The dialogue box: where it sits, and whether a click lands on it. The words
// themselves live in story.js; state.js holds the queue.
export const DIALOGUE_BOX = { x: 140, y: 64, w: 1000, h: 118 };

export function dialogueHit(x, y) {
  const b = DIALOGUE_BOX;
  return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
}
