/** The home page's scroll timeline. Pure numbers, so it can be tested. */

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Smoothstep of `v` from `a` to `b`. */
const ease = (v: number, a: number, b: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export type StackPose = {
  /** The block separates into layers. */
  open: number;
  /** The product layer turns to face the visitor. */
  turn: number;
  /** The other layers leave. */
  leave: number;
  labels: number;
  /** The headline leaves. */
  heroOut: number;
  /** The project text arrives. */
  workIn: number;
};

export const stackPose = (p: number): StackPose => ({
  open: ease(p, 0.06, 0.42),
  turn: ease(p, 0.62, 0.92),
  leave: ease(p, 0.6, 0.84),
  labels: ease(p, 0.3, 0.44) * (1 - ease(p, 0.58, 0.66)),
  heroOut: ease(p, 0.56, 0.68),
  workIn: ease(p, 0.66, 0.8),
});

/** How far a tall stage has scrolled through the viewport, 0 to 1. */
export const scrollProgress = (
  top: number,
  height: number,
  viewport: number,
) => (height > viewport ? clamp(-top / (height - viewport)) : 0);
