import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ANTON, clamp} from './common';

// Notebook holes: y positions (px) measured from the reference screenshots
const HOLES = [300, 520, 740, 960, 1180, 1400, 1620];
const FOLD_X = 0.63; // 63% of width

/** Persistent scrapbook / notebook frame drawn over every scene. */
export const Frame: React.FC = () => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const wm = interpolate(f, [20, 50], [0, 0.55], clamp) * interpolate(f, [3440, 3450], [1, 0], clamp);
  const fadeOut = interpolate(f, [durationInFrames - 20, durationInFrames - 1], [0, 1], clamp);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {/* paper grain */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${staticFile('img/grain.jpg')})`,
          backgroundSize: '1080px 1920px',
          mixBlendMode: 'multiply',
          opacity: 0.1,
        }}
      />
      {/* subtle light difference either side of the fold */}
      <div
        style={{
          position: 'absolute',
          left: `${FOLD_X * 100}%`,
          top: 0,
          width: `${(1 - FOLD_X) * 100}%`,
          height: '100%',
          background: 'linear-gradient(90deg, rgba(255,255,255,0.05), rgba(255,255,255,0.0) 40%)',
        }}
      />
      {/* paper crease */}
      <div
        style={{
          position: 'absolute',
          left: `${FOLD_X * 100}%`,
          top: 0,
          width: 1,
          height: '100%',
          background: 'rgba(255,255,255,0.28)',
          boxShadow: '-2px 0 3px rgba(0,0,0,0.22), 2px 0 2px rgba(255,255,255,0.08)',
        }}
      />
      {/* punched holes */}
      {HOLES.map((y) => (
        <div
          key={y}
          style={{
            position: 'absolute',
            left: 30,
            top: y - 10,
            width: 26,
            height: 20,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at 40% 35%, rgba(10,6,4,0.78), rgba(10,6,4,0.55))',
            boxShadow: 'inset 0 2px 3px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.12)',
          }}
        />
      ))}
      {/* vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.38) 100%)',
        }}
      />
      {/* watermark (top-right, hidden during the final badge: 1:55 onwards) */}
      <div
        style={{
          position: 'absolute',
          top: 46,
          right: 44,
          fontFamily: ANTON,
          fontSize: 32,
          letterSpacing: 3,
          color: '#fff',
          opacity: wm,
          textShadow: '0 2px 6px rgba(0,0,0,0.7)',
        }}
      >
        @UntoldNazara
      </div>
      <div style={{position: 'absolute', inset: 0, background: '#050505', opacity: fadeOut}} />
    </AbsoluteFill>
  );
};
