import React from 'react';
import {interpolate} from 'remotion';
import metrics from '../antonMetrics.json';
import {ANTON, clamp, ease, pop, useScene} from './common';

// ---- Tune the caption look here (matches the reference screenshots) ----
export const CAP = {
  left: 95,
  top: 236,
  l1Size: 92, // line 1 (white)
  l2Max: 116, // line 2 max size, auto-shrinks to fit maxW
  maxW: 900,
  letterSpacing: 2,
};

export const PALETTE = {
  coral: {top: '#FFD2D4', bottom: '#FF4650', glow: 'rgba(255,90,95,0.75)'},
  cyan: {top: '#C9FFFF', bottom: '#2FD3DC', glow: 'rgba(92,225,230,0.75)'},
  gold: {top: '#FFF3B0', bottom: '#FFB020', glow: 'rgba(255,209,102,0.75)'},
  mint: {top: '#D2FFEC', bottom: '#35DDA4', glow: 'rgba(76,224,179,0.75)'},
};
export type CapColor = keyof typeof PALETTE;

const M = metrics as Record<string, number>;
const fit = (t: string, max: number, maxW: number) => {
  const base = [...t].reduce((a, c) => a + (M[c] ?? 0.45), 0);
  return Math.floor(Math.min(max, (maxW - t.length * CAP.letterSpacing) / base));
};

const CaptionBase: React.FC<{
  l1: string;
  l2?: string;
  color?: CapColor;
  t1?: number;
  t2?: number;
  top?: number;
  fadeOutAt?: number;
}> = ({l1, l2, color = 'coral', t1 = 4, t2 = 20, top = CAP.top, fadeOutAt}) => {
  const {f} = useScene();
  const p = PALETTE[color];
  const s1 = pop(f, t1, 14, 170);
  const o1 = interpolate(f, [t1, t1 + 5], [0, 1], clamp);
  const s2 = pop(f, t2, 8, 190);
  const o2 = interpolate(f, [t2, t2 + 4], [0, 1], clamp);
  const flash = interpolate(f, [t2, t2 + 4, t2 + 14], [0, 1, 0], clamp);
  const size2 = l2 ? fit(l2, CAP.l2Max, CAP.maxW) : 0;
  const size1 = Math.min(CAP.l1Size, fit(l1, CAP.l1Size, CAP.maxW));
  const slide = interpolate(f, [t1, t1 + 10], [28, 0], {...clamp, easing: ease});
  const fo = fadeOutAt === undefined ? 1 : interpolate(f, [fadeOutAt - 4, fadeOutAt], [1, 0], clamp);
  return (
    <div style={{position: 'absolute', left: CAP.left, top, fontFamily: ANTON, textTransform: 'uppercase', lineHeight: 1.04, opacity: fo}}>
      <div
        style={{
          fontSize: size1,
          letterSpacing: CAP.letterSpacing,
          color: '#fff',
          opacity: o1,
          transform: `translateY(${slide}px) scale(${0.85 + 0.15 * s1})`,
          transformOrigin: 'left center',
          textShadow: '0 0 24px rgba(255,255,255,0.55), 0 5px 8px rgba(0,0,0,0.45)',
          whiteSpace: 'nowrap',
        }}
      >
        {l1}
      </div>
      {l2 ? (
        <div
          style={{
            fontSize: size2,
            letterSpacing: CAP.letterSpacing,
            opacity: o2,
            transform: `scale(${0.6 + 0.4 * s2 + 0.08 * flash})`,
            transformOrigin: 'left center',
            whiteSpace: 'nowrap',
            backgroundImage: `linear-gradient(180deg, ${p.top} 0%, ${p.bottom} 85%)`,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            WebkitTextFillColor: 'transparent',
            filter: `drop-shadow(0 0 ${14 + 14 * flash}px ${p.glow}) drop-shadow(0 5px 3px rgba(0,0,0,0.35))`,
          }}
        >
          {l2}
        </div>
      ) : null}
    </div>
  );
};

export type Beat = {at: number; l1: string; l2?: string; color?: CapColor};

/** Caption with optional `beats`: [{at: <scene-local frame>, l1, l2, color}] switches the 2-line caption every 2.5-3.5 s. */
export const Caption: React.FC<{
  l1?: string;
  l2?: string;
  color?: CapColor;
  t1?: number;
  t2?: number;
  top?: number;
  beats?: Beat[];
}> = ({beats, l1 = '', ...rest}) => {
  const {f} = useScene();
  if (!beats || beats.length === 0) return <CaptionBase l1={l1} {...rest} />;
  let i = 0;
  for (let k = 0; k < beats.length; k++) if (f >= beats[k].at) i = k;
  const b = beats[i];
  const next = beats[i + 1]?.at;
  return <CaptionBase key={i} l1={b.l1} l2={b.l2} color={b.color ?? rest.color} t1={b.at + 4} t2={b.at + 19} top={rest.top} fadeOutAt={next} />;
};
