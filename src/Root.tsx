import React from 'react';
import {Composition} from 'remotion';
import {HarfTest} from './HarfTest';
import {AIRealVideo} from './AIRealVideo';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="HarfTest" component={HarfTest} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="AIRealVideo" component={AIRealVideo} durationInFrames={900} fps={30} width={1080} height={1920} />
  </>
);
