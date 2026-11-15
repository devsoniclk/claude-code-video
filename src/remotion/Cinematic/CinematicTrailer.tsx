import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Background } from "./Background";
import { Scene1Hook } from "./Scene1Hook";
import { Scene2Terminal } from "./Scene2Terminal";
import { Scene3Metrics } from "./Scene3Metrics";
import { Scene4Finale } from "./Scene4Finale";

export const CinematicTrailer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#06070d", overflow: "hidden" }}>
      {/* Dynamic 3D Grid & Particle Backdrop */}
      <Background />

      {/* Scene 1: The Hook (Frames 0 - 80) */}
      <Sequence from={0} durationInFrames={80}>
        <Scene1Hook />
      </Sequence>

      {/* Scene 2: 3D Code Terminal (Frames 75 - 165) */}
      <Sequence from={75} durationInFrames={90}>
        <Scene2Terminal />
      </Sequence>

      {/* Scene 3: Telemetry & Kinetics (Frames 160 - 240) */}
      <Sequence from={160} durationInFrames={80}>
        <Scene3Metrics />
      </Sequence>

      {/* Scene 4: Climax & Finale (Frames 235 - 300) */}
      <Sequence from={235} durationInFrames={65}>
        <Scene4Finale />
      </Sequence>

      {/* 2.39:1 Anamorphic Widescreen Letterbox Matte */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 60,
          backgroundColor: "#000000",
          zIndex: 999,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 60,
          backgroundColor: "#000000",
          zIndex: 999,
        }}
      />
    </AbsoluteFill>
  );
};
