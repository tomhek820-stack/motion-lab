import React from 'react';
import {Composition} from 'remotion';
import {AIRealVideo} from './AIRealVideo';
import {KitTest} from './KitTest';
import {EngineScene} from './EngineScene';
import {Smoke} from './Smoke';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="AIRealVideo" component={AIRealVideo} durationInFrames={900} fps={30} width={1080} height={1920} />
    <Composition id="KitTest" component={KitTest} durationInFrames={600} fps={30} width={1080} height={1920} />
    <Composition id="Engine" component={EngineScene} durationInFrames={150} fps={30} width={1080} height={1920} />
    <Composition id="Smoke" component={Smoke} durationInFrames={90} fps={30} width={1080} height={1920} />
  </>
);
