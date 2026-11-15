import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

export const Scene4Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.8, stiffness: 80 },
  });

  const scale = interpolate(entrance, [0, 1], [0.82, 1]);
  const opacity = interpolate(frame, [0, 12, 60, 75], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated emblem rotation
  const emblemRotate = interpolate(frame, [0, 75], [0, 45]);
  const emblemGlow = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.4, 0.9]);

  // Flare sweep across the screen
  const flareX = interpolate(frame, [5, 45], [-200, 2100]);

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Central Radiant Emblem */}
      <div
        style={{
          width: 110,
          height: 110,
          borderRadius: 28,
          background: "linear-gradient(135deg, #06b6d4 0%, #8b5cf6 50%, #ec4899 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 35,
          transform: `scale(${scale}) rotate(${emblemRotate}deg)`,
          boxShadow: `0 0 50px rgba(139, 92, 246, ${emblemGlow})`,
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 20,
            background: "#080b16",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2L2 7L12 12L22 7L12 2Z"
              stroke="#38bdf8"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2 17L12 22L22 17"
              stroke="#c084fc"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2 12L12 17L22 12"
              stroke="#f472b6"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Main Title */}
      <h1
        style={{
          fontSize: 94,
          fontWeight: 900,
          letterSpacing: -2,
          margin: 0,
          background: "linear-gradient(135deg, #ffffff 20%, #67e8f9 55%, #c084fc 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          transform: `scale(${scale})`,
          textShadow: "0 0 45px rgba(103, 232, 249, 0.4)",
        }}
      >
        FORGE × CLAUDE
      </h1>

      <div
        style={{
          fontSize: 28,
          fontWeight: 600,
          color: "#94a3b8",
          letterSpacing: 8,
          textTransform: "uppercase",
          marginTop: 18,
          transform: `scale(${scale})`,
        }}
      >
        Autonomous Video Engine
      </div>

      {/* Badges / Credits */}
      <div
        style={{
          display: "flex",
          gap: 16,
          marginTop: 40,
        }}
      >
        <div
          style={{
            padding: "8px 22px",
            borderRadius: 9999,
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            color: "#e2e8f0",
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: 2,
          }}
        >
          REMOTION 4.0
        </div>
        <div
          style={{
            padding: "8px 22px",
            borderRadius: 9999,
            background: "rgba(6, 182, 212, 0.1)",
            border: "1px solid rgba(6, 182, 212, 0.3)",
            color: "#38bdf8",
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: 2,
          }}
        >
          TYPESCRIPT
        </div>
        <div
          style={{
            padding: "8px 22px",
            borderRadius: 9999,
            background: "rgba(168, 85, 247, 0.1)",
            border: "1px solid rgba(168, 85, 247, 0.3)",
            color: "#c084fc",
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: 2,
          }}
        >
          GITHUB @devsoniclk
        </div>
      </div>

      {/* Horizontal Anamorphic Lens Flare Light Streak */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: flareX,
          width: 350,
          height: 3,
          background: "linear-gradient(90deg, transparent, #ffffff, #38bdf8, transparent)",
          boxShadow: "0 0 45px 12px rgba(56, 189, 248, 0.9)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
