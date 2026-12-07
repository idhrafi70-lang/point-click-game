// Mira's walk: she turns, steps toward a target x on the ground line, and bobs as she
// goes. The caller sets a target; update() moves her and says when she arrives.
import { FIELD, MIRA } from './config.js';

export function startWalk(state, x) {
  const ground = FIELD.groundY;
  state.mira.targetX = Math.max(60, Math.min(FIELD.width - 60, x));
  state.mira.dir = state.mira.targetX >= state.mira.x ? 1 : -1;
  state.mira.walking = true;
  state.mira.y = ground;
}

/** Move Mira one frame. Returns true the frame she reaches her target. */
export function updateWalk(state, dt) {
  const m = state.mira;
  if (!m.walking || m.targetX === null) return false;
  const dx = m.targetX - m.x;
  const step = MIRA.speed * dt;
  if (Math.abs(dx) <= step) {
    m.x = m.targetX;
    m.targetX = null;
    m.walking = false;
    m.step = 0;
    return true;
  }
  m.x += Math.sign(dx) * step;
  m.step += dt * 11;
  return false;
}

/** How high her feet lift this frame, and how far her legs swing. */
export function walkPose(state) {
  const m = state.mira;
  if (!m.walking) return { bob: 0, swing: 0 };
  return { bob: Math.abs(Math.sin(m.step)) * 4, swing: Math.sin(m.step) * 14 };
}
