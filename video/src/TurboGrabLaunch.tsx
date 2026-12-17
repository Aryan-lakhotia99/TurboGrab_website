/* TurboGrabLaunch — the 62s launch film.
 * Nine beats stitched with TransitionSeries slide/fade transitions.
 */
import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { ColdOpen } from "./scenes/ColdOpen";
import { ShotScene } from "./scenes/ShotScene";
import { ThreadIntake } from "./scenes/ThreadIntake";
import { BadgeWall } from "./scenes/BadgeWall";
import { HashVerify } from "./scenes/HashVerify";
import { Loopback } from "./scenes/Loopback";
import { BoneBreak } from "./scenes/BoneBreak";
import { EndCard } from "./scenes/EndCard";
import { SHOTS } from "./theme";

const D = (seconds: number) => seconds * 60; // fps 60

const transition = linearTiming({ durationInFrames: 20 });

export const TurboGrabLaunch: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={D(6)}>
        <ColdOpen />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={transition}
      />
      <TransitionSeries.Sequence durationInFrames={D(8)}>
        <ShotScene
          src={SHOTS.hero}
          kicker="The intake console"
          headline={
            <>
              Sixteen threads.
              <br />
              One intake.
            </>
          }
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />
      <TransitionSeries.Sequence durationInFrames={D(8)}>
        <ThreadIntake />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-left" })}
        timing={transition}
      />
      <TransitionSeries.Sequence durationInFrames={D(7)}>
        <ShotScene
          src={SHOTS.engine}
          kicker="Thread pool, live"
          headline={<>Heat you can read.</>}
          align="bottom"
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />
      <TransitionSeries.Sequence durationInFrames={D(6)}>
        <BadgeWall />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={transition}
      />
      <TransitionSeries.Sequence durationInFrames={D(7)}>
        <HashVerify />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />
      <TransitionSeries.Sequence durationInFrames={D(7)}>
        <Loopback />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-left" })}
        timing={transition}
      />
      <TransitionSeries.Sequence durationInFrames={D(6)}>
        <ShotScene
          src={SHOTS.archive}
          kicker="Archive sync"
          headline={
            <>
              Your channel.
              <br />
              Your disk.
            </>
          }
          align="bottom"
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />
      <TransitionSeries.Sequence durationInFrames={D(5)}>
        <BoneBreak />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />
      <TransitionSeries.Sequence durationInFrames={D(6)}>
        <EndCard />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};

export const TURBOGRAB_LAUNCH_DURATION = D(6 + 8 + 8 + 7 + 6 + 7 + 7 + 6 + 5 + 6) - 9 * 20;
