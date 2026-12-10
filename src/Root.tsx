import React from 'react';
import {Composition} from 'remotion';
import {LiquidTest} from './LiquidTest';
import {AIRealVideo} from './AIRealVideo';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="LiquidTest" component={LiquidTest} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="AIRealVideo" component={AIRealVideo} durationInFrames={900} fps={30} width={1080} height={1920} />
  </>
);
