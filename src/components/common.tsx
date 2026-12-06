import React, {createContext, useContext} from 'react';
import {Easing, Img, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {loadFont as loadCaveat} from '@remotion/google-fonts/Caveat';
import meta from '../assetMeta.json';
import {FPS} from '../timing';

// Anton ships inside /public/fonts (no network needed). Caveat (hand-written labels) comes from Google Fonts.
const antonHandle = delayRender('Loading Anton');
new FontFace('AntonLocal', `url(${staticFile('fonts/Anton-Regular.ttf')})`)
  .load()
  .then((ff) => {
    (document.fonts as unknown as {add: (f: FontFace) => void}).add(ff);
    continueRender(antonHandle);
  })
  .catch(() => continueRender(antonHandle));

export const ANTON = `AntonLocal, Anton, Impact, 'Arial Narrow', sans-serif`;
export const HAND =
  process.env.REMOTION_OFFLINE === '1'
    ? `'Comic Sans MS', cursive`
    : `${loadCaveat('normal', {weights: ['700'], subsets: ['latin']}).fontFamily}, 'Comic Sans MS', cursive`;

export const SceneCtx = createContext<{dur: number}>({dur: 100});
export const useScene = () => {
  const f = useCurrentFrame();
  const {dur} = useContext(SceneCtx);
  return {f, dur};
};

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const iv = (
  f: number,
  inp: [number, number],
  out: [number, number],
  easing: (t: number) => number = ease,
) => interpolate(f, inp, out, {...clamp, easing});

// NOTE: pop() is a plain function (NOT a hook) so it is safe to call inside .map() or conditionally.
export const pop = (f: number, delay = 0, damping = 12, stiffness = 140) =>
  spring({frame: f - delay, fps: FPS, config: {damping, stiffness, mass: 0.8}});

const M = meta as Record<string, number[]>;
export const dims = (id: string) => M[id];

/** Full-bleed photo / paper backdrop with slow camera push-in. */
export const Bg: React.FC<{
  id: string;
  from?: number;
  to?: number;
  px?: number;
  py?: number;
  dur?: number;
  filter?: string;
  opacity?: number;
  style?: React.CSSProperties;
}> = ({id, from = 1, to = 1.08, px = 0, py = 0, dur, filter, opacity = 1, style}) => {
  const f = useCurrentFrame();
  const sc = useContext(SceneCtx);
  const d = dur ?? sc.dur;
  const s = interpolate(f, [0, d], [from, to], clamp);
  const x = interpolate(f, [0, d], [0, px], clamp);
  const y = interpolate(f, [0, d], [0, py], clamp);
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', opacity, ...style}}>
      <Img
        src={staticFile(`img/${id}.jpg`)}
        style={{
          position: 'absolute',
          left: -27,
          top: -48,
          width: 1134,
          height: 2016,
          transform: `translate(${x}px, ${y}px) scale(${s})`,
          filter,
        }}
      />
    </div>
  );
};

/** Transparent PNG cutout (white background already keyed out). */
export const Cut: React.FC<{
  id: string;
  w?: number;
  h?: number;
  style?: React.CSSProperties;
  shadow?: boolean;
  outline?: boolean;
}> = ({id, w, h, style, shadow = true, outline = false}) => {
  const [mw, mh] = M[id];
  const W = w ?? (h! * mw) / mh;
  const H = h ?? (w! * mh) / mw;
  const parts: string[] = [];
  if (outline)
    parts.push(
      'drop-shadow(4px 0 0 #fff)',
      'drop-shadow(-4px 0 0 #fff)',
      'drop-shadow(0 4px 0 #fff)',
      'drop-shadow(0 -4px 0 #fff)',
    );
  if (shadow) parts.push('drop-shadow(0 18px 28px rgba(0,0,0,0.45))');
  return (
    <Img
      src={staticFile(`img/${id}.png`)}
      style={{position: 'absolute', width: W, height: H, filter: parts.join(' ') || undefined, ...style}}
    />
  );
};

/** Dark gradient behind the top-left caption so it always reads. */
export const TopShade: React.FC<{strength?: number}> = ({strength = 0.55}) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      top: 0,
      width: '100%',
      height: 760,
      background: `linear-gradient(180deg, rgba(0,0,0,${strength}) 0%, rgba(0,0,0,${strength * 0.5}) 55%, rgba(0,0,0,0) 100%)`,
    }}
  />
);

export const shakeOffset = (f: number, at: number, len = 6, amp = 16) => {
  const t = f - at;
  if (t < 0 || t >= len) return {x: 0, y: 0};
  const k = 1 - t / len;
  return {x: Math.sin(t * 7.3) * amp * k, y: Math.cos(t * 9.1) * amp * k};
};

/** Wrap content so it shakes for a few frames at each slam frame. */
export const Shaker: React.FC<{ats: number[]; amp?: number; children: React.ReactNode}> = ({ats, amp = 16, children}) => {
  const {f} = useScene();
  let x = 0;
  let y = 0;
  for (const at of ats) {
    const o = shakeOffset(f, at, 6, amp);
    x += o.x;
    y += o.y;
  }
  return <div style={{position: 'absolute', inset: 0, transform: `translate(${x}px, ${y}px)`}}>{children}</div>;
};

/** Floating idle motion for cutouts */
export const bob = (f: number, amp = 8, speed = 0.06, phase = 0) => Math.sin(f * speed + phase) * amp;

/** Continuous gentle camera push-in over the whole scene (foreground group). */
export const Cam: React.FC<{to?: number; pan?: number; children: React.ReactNode}> = ({to = 1.08, pan = 0, children}) => {
  const {f, dur} = useScene();
  const s = interpolate(f, [0, dur], [1, to], clamp);
  const x = interpolate(f, [0, dur], [-pan, pan], clamp);
  return <div style={{position: 'absolute', inset: 0, transform: `translateX(${x}px) scale(${s})`, transformOrigin: '50% 62%'}}>{children}</div>;
};

/** Subtle floating / breathing motion so cutouts never sit frozen. */
export const Breathe: React.FC<{phase?: number; amp?: number; children: React.ReactNode}> = ({phase = 0, amp = 4, children}) => {
  const {f} = useScene();
  return (
    <div style={{position: 'absolute', inset: 0, transform: `translateY(${Math.sin(f / 18 + phase) * amp}px) rotate(${Math.sin(f / 27 + phase) * 0.35}deg)`}}>
      {children}
    </div>
  );
};
