import React from 'react';
import {Easing, interpolate} from 'remotion';
import {ANTON, HAND, clamp, ease, iv, pop, useScene} from './common';

/* ---------- Paper card ---------- */
export const PaperCard: React.FC<{
  style?: React.CSSProperties;
  rot?: number;
  children?: React.ReactNode;
  dark?: boolean;
}> = ({style, rot = 0, children, dark}) => (
  <div
    style={{
      position: 'absolute',
      background: dark
        ? 'linear-gradient(180deg,#3A2A1E,#2A1D14)'
        : 'linear-gradient(180deg,#FFF8E6,#F2E7C9)',
      borderRadius: 16,
      boxShadow: '0 26px 44px rgba(0,0,0,0.5), inset 0 0 0 2px rgba(120,90,40,0.18)',
      transform: `rotate(${rot}deg)`,
      ...style,
    }}
  >
    {children}
  </div>
);

/* ---------- Rubber stamp that slams down ---------- */
export const Stamp: React.FC<{
  text: string;
  sub?: string;
  at: number;
  rot?: number;
  color?: string;
  size?: number;
  style?: React.CSSProperties;
  out?: number; // frame at which it is pushed away
}> = ({text, sub, at, rot = -8, color = '#D3202C', size = 96, style, out}) => {
  const {f} = useScene();
  const t = f - at;
  if (t < 0) return null;
  const sc = t < 5 ? interpolate(t, [0, 5], [3.6, 0.93], clamp) : interpolate(t, [5, 10], [0.93, 1], clamp);
  const op = interpolate(t, [0, 2], [0, 0.94], clamp);
  const push = out !== undefined ? iv(f, [out, out + 22], [0, 1100], Easing.in(Easing.cubic)) : 0;
  return (
    <div
      style={{
        position: 'absolute',
        transform: `translateX(${push}px) rotate(${rot + push * 0.012}deg) scale(${sc})`,
        opacity: op,
        padding: '10px 34px 14px',
        border: `10px solid ${color}`,
        borderRadius: 14,
        color,
        fontFamily: ANTON,
        fontSize: size,
        letterSpacing: 4,
        textAlign: 'center',
        lineHeight: 1.02,
        textTransform: 'uppercase',
        outline: `3px solid ${color}`,
        outlineOffset: 6,
        mixBlendMode: 'multiply',
        textShadow: '0 0 1px rgba(0,0,0,0.3)',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {text}
      {sub ? <div style={{fontSize: size * 0.42, letterSpacing: 6}}>{sub}</div> : null}
    </div>
  );
};

/* ---------- Mechanical flip counter ---------- */
const Digit: React.FC<{value: number; w: number; h: number}> = ({value, w, h}) => {
  const d = Math.floor(value) % 10;
  const frac = value - Math.floor(value);
  const n = (d + 1) % 10;
  const cell: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: ANTON,
    fontSize: h * 0.78,
    color: '#111',
  };
  return (
    <div
      style={{
        position: 'relative',
        width: w,
        height: h,
        overflow: 'hidden',
        borderRadius: 8,
        background: 'linear-gradient(180deg,#FFFDF3 0%,#EDE4C8 49%,#CFC4A2 51%,#F4ECD2 100%)',
        boxShadow: 'inset 0 0 0 2px rgba(0,0,0,0.25)',
      }}
    >
      <div style={{...cell, transform: `translateY(${-frac * h}px)`}}>{d}</div>
      <div style={{...cell, transform: `translateY(${(1 - frac) * h}px)`}}>{n}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: h / 2 - 1.5, height: 3, background: 'rgba(0,0,0,0.5)'}} />
    </div>
  );
};

export const FlipCounter: React.FC<{
  value: number;
  from: number;
  to: number;
  commas?: boolean;
  start?: number;
  digitW?: number;
  digitH?: number;
  style?: React.CSSProperties;
  blue?: boolean;
}> = ({value, from, to, commas = true, start = 0, digitW = 92, digitH = 128, style, blue = true}) => {
  const {f} = useScene();
  const p = interpolate(f, [from, to], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const cur = start + (value - start) * p;
  const n = String(value).length;
  const cells: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const pos = n - 1 - i;
    const p10 = Math.pow(10, pos);
    const v = Math.floor(cur / p10) + (pos === 0 ? cur - Math.floor(cur) : Math.max(0, (cur % p10) - (p10 - 1)));
    cells.push(<Digit key={i} value={v} w={digitW} h={digitH} />);
    if (commas && pos > 0 && pos % 3 === 0)
      cells.push(
        <div key={`c${i}`} style={{fontFamily: ANTON, fontSize: digitH * 0.6, color: '#fff', alignSelf: 'flex-end', margin: '0 -2px'}}>
          ,
        </div>,
      );
  }
  return (
    <div
      style={{
        position: 'absolute',
        display: 'flex',
        gap: 8,
        padding: 18,
        borderRadius: 26,
        background: blue
          ? 'linear-gradient(135deg,#8FC0FF 0%,#2A62C4 35%,#0D2F72 70%,#5A93E6 100%)'
          : 'linear-gradient(135deg,#F4F4F4,#9A9A9A 50%,#E0E0E0)',
        boxShadow: '0 26px 40px rgba(0,0,0,0.55), inset 0 0 0 3px rgba(255,255,255,0.35), inset 0 0 0 9px rgba(0,0,30,0.35)',
        ...style,
      }}
    >
      {cells}
    </div>
  );
};

/* ---------- Ten person silhouettes ---------- */
export const Person: React.FC<{fill: string; stroke?: string; w: number}> = ({fill, stroke, w}) => (
  <svg width={w} height={w * 2.3} viewBox="0 0 100 230" style={{overflow: 'visible'}}>
    <g fill={fill} stroke={stroke} strokeWidth={stroke ? 6 : 0} strokeLinejoin="round">
      <circle cx="50" cy="32" r="28" />
      <path d="M10 215 V110 Q10 70 50 70 Q90 70 90 110 V215 Z" />
    </g>
  </svg>
);

/* ---------- Water droplet ---------- */
export const Drop: React.FC<{x: number; y: number; s?: number; o?: number; color?: 'blue' | 'green'}> = ({x, y, s = 1, o = 1, color = 'blue'}) => (
  <div
    style={{
      position: 'absolute',
      left: x - 14 * s,
      top: y - 14 * s,
      width: 28 * s,
      height: 28 * s,
      borderRadius: '50%',
      opacity: o,
      background:
        color === 'blue'
          ? 'radial-gradient(circle at 35% 30%, #F2FBFF 0%, #6CC8FF 38%, #1F78E8 100%)'
          : 'radial-gradient(circle at 35% 30%, #F2FFE0 0%, #9BFF4A 38%, #2FBF1C 100%)',
      boxShadow: color === 'blue' ? '0 0 18px 4px rgba(70,170,255,0.65)' : '0 0 20px 5px rgba(120,255,60,0.7)',
    }}
  />
);

/* ---------- Red cross mark ---------- */
export const BigX: React.FC<{at: number; size?: number; style?: React.CSSProperties}> = ({at, size = 600, style}) => {
  const {f} = useScene();
  const t = f - at;
  if (t < 0) return null;
  const sc = t < 5 ? interpolate(t, [0, 5], [3, 0.95], clamp) : interpolate(t, [5, 9], [0.95, 1], clamp);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={{position: 'absolute', transform: `scale(${sc})`, opacity: interpolate(t, [0, 2], [0, 1], clamp), filter: 'drop-shadow(0 12px 18px rgba(0,0,0,0.5))', ...style}}
    >
      <path d="M12 12 L88 88 M88 12 L12 88" stroke="#E5172A" strokeWidth="16" strokeLinecap="round" />
    </svg>
  );
};

export const Tick: React.FC<{at: number; size?: number; style?: React.CSSProperties}> = ({at, size = 220, style}) => {
  const {f} = useScene();
  const t = f - at;
  if (t < 0) return null;
  const sc = t < 5 ? interpolate(t, [0, 5], [2.6, 0.95], clamp) : interpolate(t, [5, 9], [0.95, 1], clamp);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{position: 'absolute', transform: `scale(${sc})`, filter: 'drop-shadow(0 10px 16px rgba(0,0,0,0.45))', ...style}}>
      <circle cx="50" cy="50" r="46" fill="#1FB86B" stroke="#fff" strokeWidth="5" />
      <path d="M26 52 L44 69 L75 33" stroke="#fff" strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/* ---------- Hand-written label with masking tape (centred on screen) ---------- */
export const HandLabel: React.FC<{text: string; at: number; top: number; dx?: number; rot?: number; size?: number}> = ({text, at, top, dx = 0, rot = -4, size = 90}) => {
  const {f} = useScene();
  const s = pop(f, at, 10, 150);
  if (f < at) return null;
  return (
    <div style={{position: 'absolute', left: 0, top, width: 1080, display: 'flex', justifyContent: 'center', transform: `translateX(${dx}px)`}}>
      <PaperCard
        rot={rot}
        style={{position: 'relative', padding: '18px 44px 26px', transform: `rotate(${rot}deg) scale(${0.4 + 0.6 * s})`, opacity: iv(f, [at, at + 4], [0, 1])}}
      >
        <div style={{fontFamily: HAND, fontSize: size, color: '#2B2B6B', whiteSpace: 'nowrap', lineHeight: 1}}>{text}</div>
        <div
          style={{
            position: 'absolute',
            top: -26,
            left: '50%',
            width: 190,
            height: 56,
            marginLeft: -95,
            background: 'rgba(240,226,180,0.88)',
            transform: 'rotate(-3deg)',
            boxShadow: '0 4px 8px rgba(0,0,0,0.25)',
            clipPath: 'polygon(2% 0, 98% 6%, 100% 55%, 97% 100%, 3% 94%, 0 45%)',
          }}
        />
      </PaperCard>
    </div>
  );
};

/* ---------- Clock ---------- */
export const Clock: React.FC<{size?: number; speed?: number; style?: React.CSSProperties}> = ({size = 240, speed = 14, style}) => {
  const {f} = useScene();
  return (
    <div style={{position: 'absolute', width: size, height: size, ...style}}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="47" fill="#F8F2E0" stroke="#fff" strokeWidth="4" />
        <circle cx="50" cy="50" r="42" fill="none" stroke="#222" strokeWidth="1.5" />
        {Array.from({length: 12}).map((_, i) => (
          <line key={i} x1="50" y1="10" x2="50" y2={i % 3 === 0 ? 20 : 16} stroke="#222" strokeWidth={i % 3 === 0 ? 3 : 1.6} transform={`rotate(${i * 30} 50 50)`} />
        ))}
        <line x1="50" y1="50" x2="50" y2="22" stroke="#C4121F" strokeWidth="3" strokeLinecap="round" transform={`rotate(${f * speed} 50 50)`} />
        <line x1="50" y1="50" x2="50" y2="32" stroke="#111" strokeWidth="4" strokeLinecap="round" transform={`rotate(${f * speed / 12} 50 50)`} />
        <circle cx="50" cy="50" r="3.5" fill="#111" />
      </svg>
    </div>
  );
};

/* ---------- Balance scale ---------- */
export const Balance: React.FC<{at: number; style?: React.CSSProperties}> = ({at, style}) => {
  const {f} = useScene();
  const t = Math.max(0, f - at);
  const tilt = 24 * (1 - Math.exp(-t / 7) * Math.cos(t * 0.55));
  return (
    <div style={{position: 'absolute', width: 760, height: 520, opacity: iv(f, [at - 6, at], [0, 1]), ...style}}>
      <svg width="760" height="520" viewBox="0 0 760 520">
        <path d="M380 150 L380 450 M280 470 H480" stroke="#E9E2D0" strokeWidth="18" strokeLinecap="round" />
        <circle cx="380" cy="140" r="22" fill="#E9E2D0" />
        <g transform={`rotate(${tilt} 380 140)`}>
          <rect x="60" y="130" width="640" height="20" rx="10" fill="#F4EEDD" />
          {/* left pan */}
          <g transform={`rotate(${-tilt} 80 140)`}>
            <path d="M80 150 L20 290 M80 150 L140 290" stroke="#E9E2D0" strokeWidth="5" />
            <path d="M0 290 H160 Q150 340 80 340 Q10 340 0 290Z" fill="#CFCFCF" />
            <path d="M25 290 Q80 215 135 290Z" fill="#fff" />
          </g>
          {/* right pan */}
          <g transform={`rotate(${-tilt} 680 140)`}>
            <path d="M680 150 L620 290 M680 150 L740 290" stroke="#E9E2D0" strokeWidth="5" />
            <path d="M600 290 H760 Q750 340 680 340 Q610 340 600 290Z" fill="#CFCFCF" />
            <rect x="650" y="235" width="60" height="55" rx="6" fill="rgba(160,215,255,0.8)" />
          </g>
        </g>
      </svg>
    </div>
  );
};
