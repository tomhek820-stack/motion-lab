import React from 'react';
import {Composition} from 'remotion';
import {Smoke} from './Smoke';

export const RemotionRoot: React.FC = () => (
  <Composition id="Main" component={Smoke} durationInFrames={90} fps={30} width={1080} height={1920} />
);
