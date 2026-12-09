import React from 'react';
import {Composition} from 'remotion';
import {EngineScene} from './EngineScene';
import {Smoke} from './Smoke';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Main" component={EngineScene} durationInFrames={150} fps={30} width={1080} height={1920} />
    <Composition id="Smoke" component={Smoke} durationInFrames={90} fps={30} width={1080} height={1920} />
  </>
);
