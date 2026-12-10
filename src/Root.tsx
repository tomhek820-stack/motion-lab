import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';
import {Blueprint} from './Blueprint';
import {Workshop} from './Workshop';
import {Notebook} from './Notebook';
import {AITools} from './AITools';
import {Showcase} from './Showcase';
import {KitShowcase} from './KitShowcase';
import {KitTest} from './KitTest';
import {EngineScene} from './EngineScene';
import {Smoke} from './Smoke';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Main" component={Film} durationInFrames={750} fps={30} width={1080} height={1920} />
    <Composition id="KitTest" component={KitTest} durationInFrames={600} fps={30} width={1080} height={1920} />
    <Composition id="KitShowcase" component={KitShowcase} durationInFrames={900} fps={30} width={1080} height={1920} />
    <Composition id="Blueprint" component={Blueprint} durationInFrames={750} fps={30} width={1080} height={1920} />
    <Composition id="Workshop" component={Workshop} durationInFrames={750} fps={30} width={1080} height={1920} />
    <Composition id="Notebook" component={Notebook} durationInFrames={750} fps={30} width={1080} height={1920} />
    <Composition id="AITools" component={AITools} durationInFrames={900} fps={30} width={1080} height={1920} />
    <Composition id="Showcase" component={Showcase} durationInFrames={900} fps={30} width={1080} height={1920} />
    <Composition id="Engine" component={EngineScene} durationInFrames={150} fps={30} width={1080} height={1920} />
    <Composition id="Smoke" component={Smoke} durationInFrames={90} fps={30} width={1080} height={1920} />
  </>
);
