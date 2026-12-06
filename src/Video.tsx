import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {SceneCtx, clamp, ease} from './components/common';
import {Frame} from './components/Frame';
import {AUDIO_FILE, sceneRange} from './timing';
import {S01, S02, S03, S04, S05} from './scenes/part1';
import {S06, S07, S08, S09, S10} from './scenes/part2';
import {S11, S12, S13, S14, S15} from './scenes/part3';

const SCENES: {C: React.FC; dive?: boolean}[] = [
  {C: S01},
  {C: S02},
  {C: S03},
  {C: S04},
  {C: S05},
  {C: S06},
  {C: S07, dive: true}, // whip-zoom into the body
  {C: S08},
  {C: S09},
  {C: S10},
  {C: S11},
  {C: S12},
  {C: S13},
  {C: S14},
  {C: S15},
];

/** Whip-zoom / motion-blur entrance shared by every scene. */
const Shell: React.FC<{dive?: boolean; children: React.ReactNode}> = ({dive, children}) => {
  const f = useCurrentFrame();
  const len = dive ? 20 : 9;
  const t = interpolate(f, [0, len], [0, 1], {...clamp, easing: ease});
  const scale = dive ? 2.6 - 1.6 * t : 1.1 - 0.1 * t;
  const blur = (1 - t) * (dive ? 34 : 14);
  const dx = dive ? 0 : (1 - t) * 50;
  return (
    <AbsoluteFill style={{transform: `translateX(${dx}px) scale(${scale})`, filter: blur > 0.3 ? `blur(${blur}px)` : undefined}}>
      {children}
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => (
  <AbsoluteFill style={{background: '#0a0a0a'}}>
    <Audio src={staticFile(AUDIO_FILE)} />
    {SCENES.map(({C, dive}, i) => {
      const {from, duration} = sceneRange(i);
      return (
        <Sequence key={i} from={from} durationInFrames={duration} name={`S${String(i + 1).padStart(2, '0')}`}>
          <SceneCtx.Provider value={{dur: duration}}>
            <Shell dive={dive}>
              <C />
            </Shell>
          </SceneCtx.Provider>
        </Sequence>
      );
    })}
    <Frame />
  </AbsoluteFill>
);
