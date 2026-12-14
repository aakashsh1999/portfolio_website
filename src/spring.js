/**
 * Tiny spring solver for pointer-driven motion.
 *
 * The page uses real spring physics instead of CSS easing so a pointer
 * element follows the hand with weight and settles without a wobble.
 * Steps run at a fixed 120 Hz inside the frame, so the feel is the same on
 * a 60 Hz and a 120 Hz screen. It is plain math, no library, no layout read
 * beyond the one box each frame.
 *
 * Presets come from the D3 Motion system:
 *  - follow (900 / 50): pointer tracking, no overshoot, no lag
 *  - settle (280 / 22): release, lands with one small overshoot
 *  - soft   (260 / 24): large panels
 *  - pop    (520 / 16): badge or icon pop
 */

const PRESETS = {
  follow: { stiffness: 900, damping: 50 },
  settle: { stiffness: 280, damping: 22 },
  soft: { stiffness: 260, damping: 24 },
  pop: { stiffness: 520, damping: 16 },
};

const FIXED = 1 / 120;
const MAX_DT = 1 / 30;

export const createSpring = (value = 0, preset = "follow") => {
  const { stiffness, damping } = PRESETS[preset] || PRESETS.follow;
  return { value, target: value, velocity: 0, stiffness, damping };
};

/** Advance one spring by `dt` seconds. Returns the new value. */
export const stepSpring = (spring, dt) => {
  const clamped = Math.min(Math.max(dt, 0), MAX_DT);
  const steps = Math.max(1, Math.ceil(clamped / FIXED));
  const h = clamped / steps;

  for (let i = 0; i < steps; i += 1) {
    const accel =
      -spring.stiffness * (spring.value - spring.target) -
      spring.damping * spring.velocity;
    spring.velocity += accel * h;
    spring.value += spring.velocity * h;
  }

  return spring.value;
};

/** True while a spring is still on its way to the target. */
export const isSettled = (spring, epsilon = 0.01) =>
  Math.abs(spring.value - spring.target) < epsilon &&
  Math.abs(spring.velocity) < epsilon;

export const snapSpring = (spring, value) => {
  spring.value = value;
  spring.target = value;
  spring.velocity = 0;
};
