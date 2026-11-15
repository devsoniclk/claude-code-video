import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const introSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 90 },
  });

  // Fade out towards transition
  const opacity = interpolate(frame, [0, 15, 65, 80], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Scale punch
  const scale = interpolate(introSpring, [0, 1], [0.88, 1]);

  // Tag glitch / typewriter
  const tagText = "PROTOCOL // 001 : NEURAL_RENDER_PIPELINE";

  const titleWords = ["CODE", "AS", "PURE", "CINEMA"];

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        transform: `scale(${scale})`,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Top Tag badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "8px 20px",
          borderRadius: 9999,
          background: "rgba(6, 182, 212, 0.1)",
          border: "1px solid rgba(6, 182, 212, 0.35)",
          marginBottom: 32,
          boxShadow: "0 0 25px rgba(6, 182, 212, 0.2)",
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: "#22d3ee",
            boxShadow: "0 0 10px #22d3ee",
            display: "inline-block",
          }}
        />
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 16,
            letterSpacing: 4,
            color: "#67e8f9",
            textTransform: "uppercase",
            fontWeight: 700,
          }}
        >
          {tagText}
        </span>
      </div>

      {/* Main Massive Cinematic Title */}
      <div
        style={{
          display: "flex",
          gap: 24,
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {titleWords.map((word, index) => {
          const wordSpring = spring({
            frame: frame - index * 6,
            fps,
            config: { damping: 12, mass: 0.6, stiffness: 110 },
          });

          const wordY = interpolate(wordSpring, [0, 1], [50, 0]);
          const wordOpacity = interpolate(wordSpring, [0, 1], [0, 1]);

          const isAccent = word === "CINEMA" || word === "CODE";

          return (
            <span
              key={index}
              style={{
                fontSize: 108,
                fontWeight: 900,
                letterSpacing: "-2px",
                lineHeight: 1,
                opacity: wordOpacity,
                transform: `translateY(${wordY}px)`,
                background: isAccent
                  ? "linear-gradient(135deg, #ffffff 10%, #67e8f9 50%, #c084fc 100%)"
                  : "linear-gradient(180deg, #ffffff 40%, #94a3b8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: isAccent ? "drop-shadow(0 0 35px rgba(103, 232, 249, 0.45))" : "none",
              }}
            >
              {word}
            </span>
          );
        })}
      </div>

      {/* Cinematic subtitle */}
      <div
        style={{
          marginTop: 28,
          fontSize: 26,
          fontWeight: 400,
          color: "#94a3b8",
          letterSpacing: 3,
          textTransform: "uppercase",
          opacity: interpolate(frame, [25, 45], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Zero Keyframes • Deterministic Video • Powered By Code
      </div>

      {/* Anamorphic Blue Flare Line */}
      <div
        style={{
          position: "absolute",
          width: interpolate(frame, [10, 50], [0, 1100], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          height: 1.5,
          background: "linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.8) 50%, transparent)",
          boxShadow: "0 0 20px rgba(56, 189, 248, 0.9)",
          bottom: "28%",
        }}
      />
    </AbsoluteFill>
  );
};
