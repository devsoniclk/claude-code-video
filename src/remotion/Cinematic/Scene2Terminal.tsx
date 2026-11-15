import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

export const Scene2Terminal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Intro spring for the window
  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.9, stiffness: 85 },
  });

  const opacity = interpolate(frame, [0, 12, 78, 90], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 3D Perspective tilt
  const rotateX = interpolate(cardSpring, [0, 1], [15, 4]);
  const rotateY = Math.sin((frame / fps) * 1.5) * 4;
  const translateY = interpolate(cardSpring, [0, 1], [60, 0]);
  const scale = interpolate(cardSpring, [0, 1], [0.92, 1]);

  // Code lines to render
  const codeLines = [
    { type: "comment", text: "// 1. Claude orchestrates frame-accurate React components" },
    { type: "code", parts: [
      { text: "import ", color: "#f43f5e" },
      { text: "{ spring, interpolate, Sequence } ", color: "#38bdf8" },
      { text: "from ", color: "#f43f5e" },
      { text: '"remotion";', color: "#a3e635" },
    ]},
    { type: "code", parts: [
      { text: "export const ", color: "#c084fc" },
      { text: "CinematicMasterpiece ", color: "#fbbf24" },
      { text: "= () => {", color: "#f8fafc" },
    ]},
    { type: "code", parts: [
      { text: "  const ", color: "#f43f5e" },
      { text: "frame ", color: "#f8fafc" },
      { text: "= ", color: "#38bdf8" },
      { text: "useCurrentFrame();", color: "#38bdf8" },
    ]},
    { type: "code", parts: [
      { text: "  const ", color: "#f43f5e" },
      { text: "motion ", color: "#f8fafc" },
      { text: "= ", color: "#38bdf8" },
      { text: "spring({ frame, config: { damping: 12, stiffness: 100 } });", color: "#38bdf8" },
    ]},
    { type: "code", parts: [
      { text: "  return ", color: "#f43f5e" },
      { text: "<Camera3D scale={interpolate(motion, [0, 1], [1, 1.2])} />;", color: "#e2e8f0" },
    ]},
    { type: "code", parts: [
      { text: "};", color: "#f8fafc" },
    ]},
  ];

  // How many lines are visible based on frame
  const visibleLinesCount = Math.min(codeLines.length, Math.floor(frame / 6) + 1);

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        perspective: 1200,
        fontFamily: "'JetBrains Mono', 'Fira Code', Menlo, monospace",
      }}
    >
      {/* Upper floating banner */}
      <div
        style={{
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontSize: 18,
          color: "#38bdf8",
          letterSpacing: 6,
          fontWeight: 700,
          textTransform: "uppercase",
          marginBottom: 24,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span style={{ color: "#a855f7" }}>[ STEP 02 ]</span>
        <span>THE CODE COMPOSITION ENGINE</span>
      </div>

      {/* 3D Holographic IDE Window */}
      <div
        style={{
          width: 980,
          borderRadius: 20,
          background: "rgba(10, 12, 22, 0.85)",
          border: "1px solid rgba(56, 189, 248, 0.3)",
          boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 45px rgba(56, 189, 248, 0.2)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          overflow: "hidden",
          transform: `translateY(${translateY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
        }}
      >
        {/* Window Chrome Titlebar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 22px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            backgroundColor: "rgba(15, 23, 42, 0.6)",
          }}
        >
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ef4444" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#f59e0b" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#10b981" }} />
          </div>

          <div
            style={{
              fontSize: 13,
              color: "#94a3b8",
              letterSpacing: 1.5,
              fontWeight: 500,
            }}
          >
            claude-agent-director.tsx — 1920×1080 @ 60 FPS
          </div>

          <div
            style={{
              fontSize: 11,
              padding: "4px 10px",
              borderRadius: 6,
              backgroundColor: "rgba(16, 185, 129, 0.15)",
              color: "#34d399",
              border: "1px solid rgba(16, 185, 129, 0.3)",
            }}
          >
            ● LIVE COMPILER
          </div>
        </div>

        {/* Code Content */}
        <div style={{ padding: "28px 36px", fontSize: 18, lineHeight: 1.8 }}>
          {codeLines.slice(0, visibleLinesCount).map((line, idx) => (
            <div key={idx} style={{ display: "flex", gap: 20 }}>
              <span style={{ color: "#475569", width: 24, textAlign: "right", userSelect: "none" }}>
                {idx + 1}
              </span>
              <div>
                {line.type === "comment" ? (
                  <span style={{ color: "#64748b", fontStyle: "italic" }}>{line.text}</span>
                ) : (
                  line.parts?.map((part, pIdx) => (
                    <span key={pIdx} style={{ color: part.color }}>
                      {part.text}
                    </span>
                  ))
                )}
              </div>
            </div>
          ))}

          {/* Pulsing Neon Cursor */}
          <span
            style={{
              display: "inline-block",
              width: 10,
              height: 20,
              marginLeft: 45,
              marginTop: 6,
              backgroundColor: "#38bdf8",
              boxShadow: "0 0 10px #38bdf8",
              opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0.2,
            }}
          />
        </div>

        {/* Live Compilation Status Bar */}
        <div
          style={{
            padding: "12px 28px",
            background: "rgba(15, 23, 42, 0.9)",
            borderTop: "1px solid rgba(255, 255, 255, 0.06)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 13,
            color: "#64748b",
          }}
        >
          <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
            <span style={{ color: "#38bdf8" }}>⚡ Chromium Frame Pipeline</span>
            <span>•</span>
            <span style={{ color: "#a855f7" }}>Determinism: 100%</span>
          </div>
          <div style={{ color: "#10b981", fontWeight: 600 }}>
            Frame {frame} / 300 compiled
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
