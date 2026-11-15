import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle camera drift
  const cameraScale = interpolate(frame, [0, 300], [1, 1.08], {
    extrapolateRight: "clamp",
  });

  // Animated grid forward motion
  const gridOffsetY = (frame * 1.8) % 60;

  // Pulsing ambient nebula positions
  const orb1X = 25 + Math.sin((frame / fps) * 0.8) * 8;
  const orb1Y = 30 + Math.cos((frame / fps) * 0.7) * 6;
  const orb2X = 75 + Math.cos((frame / fps) * 0.9) * 10;
  const orb2Y = 65 + Math.sin((frame / fps) * 0.6) * 8;

  // Stardust particles
  const particles = Array.from({ length: 30 }, (_, i) => {
    const seed = i * 137.5;
    const initialX = (seed % 100);
    const speed = 0.4 + ((i * 37) % 50) / 100;
    const y = ((100 - ((frame * speed + (i * 20)) % 120)) + 120) % 120 - 10;
    const opacity = 0.2 + (Math.sin(frame * 0.05 + i) + 1) * 0.25;
    const size = 1.5 + (i % 3);
    return { x: initialX, y, opacity, size };
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#06070d",
        overflow: "hidden",
        transform: `scale(${cameraScale})`,
      }}
    >
      {/* Deep radial ambient glows */}
      <div
        style={{
          position: "absolute",
          left: `${orb1X}%`,
          top: `${orb1Y}%`,
          width: 700,
          height: 700,
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(139, 92, 246, 0.22) 0%, rgba(139, 92, 246, 0) 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: `${orb2X}%`,
          top: `${orb2Y}%`,
          width: 800,
          height: 800,
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.18) 0%, rgba(6, 182, 212, 0) 70%)",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 600,
          height: 600,
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(236, 72, 153, 0.10) 0%, rgba(236, 72, 153, 0) 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      {/* 3D Perspective Grid Floor */}
      <div
        style={{
          position: "absolute",
          left: "-20%",
          width: "140%",
          bottom: "-20%",
          height: "60%",
          perspective: "600px",
          pointerEvents: "none",
          opacity: 0.35,
          maskImage: "linear-gradient(to top, rgba(0,0,0,1) 10%, rgba(0,0,0,0) 90%)",
          WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,1) 10%, rgba(0,0,0,0) 90%)",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            transform: "rotateX(72deg)",
            transformOrigin: "bottom center",
            backgroundImage: `
              linear-gradient(to right, rgba(139, 92, 246, 0.25) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(6, 182, 212, 0.25) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            backgroundPosition: `0px ${gridOffsetY}px`,
          }}
        />
      </div>

      {/* Floating stardust bokeh */}
      {particles.map((p, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: idx % 2 === 0 ? "#38bdf8" : "#c084fc",
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 3}px ${idx % 2 === 0 ? "#38bdf8" : "#c084fc"}`,
            pointerEvents: "none",
          }}
        />
      ))}

      {/* Subtle scanline overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 1px, transparent 1px, transparent 2px)",
          backgroundSize: "100% 2px",
          opacity: 0.4,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
