import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

export const Scene3Metrics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 15, 75, 88], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 95 },
  });

  const scale = interpolate(enterSpring, [0, 1], [0.94, 1]);

  // Metric 1: FPS Counter
  const countFps = Math.min(60, Math.floor(interpolate(frame, [0, 30], [0, 60])));

  // Metric 2: Live rendered frames count-up
  const countFrames = Math.floor(interpolate(frame, [0, 45], [0, 1420500]));

  // Sparkline chart path points
  const points = [
    { x: 0, y: 120 },
    { x: 60, y: 100 },
    { x: 120, y: 110 },
    { x: 180, y: 70 },
    { x: 240, y: 85 },
    { x: 300, y: 40 },
    { x: 360, y: 55 },
    { x: 420, y: 25 },
    { x: 480, y: 35 },
    { x: 540, y: 10 },
  ];

  const pathD = points.reduce((acc, p, i) => `${acc} ${i === 0 ? "M" : "L"} ${p.x} ${p.y}`, "");

  const pathLength = 650;
  const strokeDashoffset = interpolate(frame, [5, 45], [pathLength, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Soundwave visualizer bars (16 bars)
  const bars = Array.from({ length: 18 }, (_, i) => {
    const barHeight = 25 + Math.abs(Math.sin((frame * 0.2) + i * 0.45) * 65);
    return barHeight;
  });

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
      {/* Header Tag */}
      <div
        style={{
          fontFamily: "monospace",
          fontSize: 16,
          color: "#34d399",
          letterSpacing: 4,
          fontWeight: 700,
          marginBottom: 20,
          background: "rgba(16, 185, 129, 0.12)",
          padding: "6px 18px",
          borderRadius: 9999,
          border: "1px solid rgba(16, 185, 129, 0.3)",
          boxShadow: "0 0 20px rgba(16, 185, 129, 0.2)",
        }}
      >
        TELEMETRY & SPEED BENCHMARK // 03
      </div>

      <h2
        style={{
          fontSize: 54,
          fontWeight: 900,
          color: "#ffffff",
          letterSpacing: -1,
          marginBottom: 40,
          textShadow: "0 0 30px rgba(255, 255, 255, 0.3)",
        }}
      >
        HIGH-FREQUENCY MOTION KINETICS
      </h2>

      {/* 3 Metric Cards Grid */}
      <div style={{ display: "flex", gap: 28, width: 1100, marginBottom: 35 }}>
        {/* Card 1 */}
        <div
          style={{
            flex: 1,
            padding: "28px 24px",
            borderRadius: 20,
            background: "rgba(15, 23, 42, 0.75)",
            border: "1px solid rgba(56, 189, 248, 0.25)",
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 2, textTransform: "uppercase" }}>
            Frame Accuracy
          </div>
          <div style={{ fontSize: 62, fontWeight: 900, color: "#38bdf8", marginTop: 8, letterSpacing: -1 }}>
            {countFps} <span style={{ fontSize: 24, color: "#94a3b8" }}>FPS</span>
          </div>
          <div style={{ fontSize: 13, color: "#38bdf8", marginTop: 6, fontWeight: 600 }}>
            Sub-millisecond synchronization
          </div>
        </div>

        {/* Card 2 */}
        <div
          style={{
            flex: 1,
            padding: "28px 24px",
            borderRadius: 20,
            background: "rgba(15, 23, 42, 0.75)",
            border: "1px solid rgba(192, 132, 252, 0.25)",
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 2, textTransform: "uppercase" }}>
            Throughput Volume
          </div>
          <div style={{ fontSize: 52, fontWeight: 900, color: "#c084fc", marginTop: 8, letterSpacing: -1 }}>
            {countFrames.toLocaleString()}
          </div>
          <div style={{ fontSize: 13, color: "#c084fc", marginTop: 6, fontWeight: 600 }}>
            Programmatic pixel passes
          </div>
        </div>

        {/* Card 3 */}
        <div
          style={{
            flex: 1,
            padding: "28px 24px",
            borderRadius: 20,
            background: "rgba(15, 23, 42, 0.75)",
            border: "1px solid rgba(52, 211, 153, 0.25)",
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 2, textTransform: "uppercase" }}>
            Audio Synchronization
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 6,
              height: 70,
              marginTop: 15,
            }}
          >
            {bars.map((h, bIdx) => (
              <div
                key={bIdx}
                style={{
                  flex: 1,
                  height: `${h}%`,
                  borderRadius: 3,
                  background: "linear-gradient(180deg, #34d399 0%, #059669 100%)",
                  boxShadow: "0 0 8px rgba(52, 211, 153, 0.4)",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Real-time SVG Growth Chart */}
      <div
        style={{
          width: 1100,
          height: 160,
          borderRadius: 20,
          background: "rgba(15, 23, 42, 0.65)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          padding: "20px 30px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
        }}
      >
        <div>
          <div style={{ fontSize: 14, color: "#94a3b8", letterSpacing: 2, textTransform: "uppercase" }}>
            Exponential Velocity Curve
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, color: "#ffffff", marginTop: 4 }}>
            +94.8% Generative Speedup
          </div>
          <div style={{ fontSize: 13, color: "#38bdf8", marginTop: 4 }}>
            Zero manual timeline dragging
          </div>
        </div>

        <svg width="550" height="130" viewBox="0 0 550 130" style={{ overflow: "visible" }}>
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>
          <path
            d={pathD}
            fill="none"
            stroke="url(#chartGradient)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={pathLength}
            strokeDashoffset={strokeDashoffset}
            filter="drop-shadow(0 0 10px rgba(56, 189, 248, 0.6))"
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
