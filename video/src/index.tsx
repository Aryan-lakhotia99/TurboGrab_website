import React from "react";
import { registerRoot, Composition } from "remotion";
import { TurboGrabLaunch, TURBOGRAB_LAUNCH_DURATION } from "./TurboGrabLaunch";
import { FPS, WIDTH, HEIGHT } from "./theme";

/* Fonts are self-hosted by the renderer via Google Fonts CDN at render
 * time; Remotion waits for document.fonts.ready before capturing. */

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="TurboGrabLaunch"
      component={TurboGrabLaunch}
      durationInFrames={TURBOGRAB_LAUNCH_DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};

registerRoot(RemotionRoot);
