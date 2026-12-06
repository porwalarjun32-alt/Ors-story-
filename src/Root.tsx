import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import {DURATION_FRAMES, FPS, HEIGHT, WIDTH} from './timing';

export const RemotionRoot: React.FC = () => (
  <Composition id="OrsStory" component={Video} durationInFrames={DURATION_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
);
