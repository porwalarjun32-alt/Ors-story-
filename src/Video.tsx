import React, {useContext} from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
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

/** Fast 7-frame whip-zoom / motion-blur in + out between scenes (8-frame dive into the gut). */
const Shell: React.FC<{dive?: boolean; first?: boolean; last?: boolean; children: React.ReactNode}> = ({dive, first, last, children}) => {
  const f = useCurrentFrame();
  const {dur} = useContext(SceneCtx);
  const inLen = dive ? 8 : 7;
  const outLen = 6;
  const tin = first ? 1 : interpolate(f, [0, inLen], [0, 1], {...clamp, easing: ease});
  const tout = last ? 0 : interpolate(f, [dur - outLen, dur], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const scale = (dive ? 3.4 - 2.4 * tin : 1.18 - 0.18 * tin) * (1 + 0.14 * tout);
  const blur = (1 - tin) * (dive ? 44 : 24) + tout * 18;
  const dx = dive ? -tout * 40 : (1 - tin) * 90 - tout * 70;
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
            <Shell dive={dive} first={i === 0} last={i === SCENES.length - 1}>
              <C />
            </Shell>
          </SceneCtx.Provider>
        </Sequence>
      );
    })}
    <Frame />
  </AbsoluteFill>
);
